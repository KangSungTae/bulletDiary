import { Feather } from '@expo/vector-icons';
import { useCallback, useEffect, useState, type ComponentProps } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import LastBackupLine from '@/components/LastBackupLine';
import StatsCard from '@/components/StatsCard';
import { colors } from '@/constants/colors';
import {
  exportBackupFile,
  fetchBackupFromDrive,
  pickBackupFile,
  restoreBackup,
  summarizeBackup,
  uploadBackupToDrive,
  type JournalBackup,
} from '@/storage/backup-storage';
import { getLastBackupAt } from '@/storage/backup-status';
import { DriveCancelledError, getSignedInEmail, signOutGoogle } from '@/storage/google-drive';

interface BackupCardProps {
  /** 복원 후 화면 데이터를 다시 읽도록 알린다. */
  onRestored: () => void;
}

type IconName = ComponentProps<typeof Feather>['name'];

export default function BackupCard({ onRestored }: BackupCardProps) {
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState<string | null>(getSignedInEmail);
  const [lastAt, setLastAt] = useState<number | null>(null);

  const refreshLastAt = useCallback(() => {
    getLastBackupAt().then(setLastAt);
  }, []);

  useEffect(refreshLastAt, [refreshLastAt]);

  const run = async (task: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    try {
      await task();
    } catch (error) {
      if (!(error instanceof DriveCancelledError)) {
        Alert.alert('백업 오류', error instanceof Error ? error.message : String(error));
      }
    } finally {
      setEmail(getSignedInEmail());
      refreshLastAt();
      setBusy(false);
    }
  };

  // 복원은 현재 기록을 덮어쓰므로 백업 내용을 보여 주고 한 번 더 확인받는다.
  const confirmRestore = (backup: JournalBackup | null, emptyMessage: string) => {
    if (!backup) {
      if (emptyMessage) Alert.alert('불러오기', emptyMessage);
      return;
    }
    Alert.alert(
      '백업으로 복원할까요?',
      `${summarizeBackup(backup)}\n\n현재 기기의 불릿·습관·기분 기록이 백업 내용으로 교체됩니다.`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '복원',
          style: 'destructive',
          onPress: () =>
            run(async () => {
              await restoreBackup(backup);
              onRestored();
              Alert.alert('복원 완료', '백업 데이터를 불러왔습니다.');
            }),
        },
      ],
    );
  };

  return (
    <StatsCard title="데이터 백업" caption={busy ? '처리 중…' : undefined}>
      <LastBackupLine lastAt={lastAt} />
      <Text style={styles.section}>로컬 파일</Text>
      <View style={styles.row}>
        <ActionButton icon="upload" label="파일로 내보내기" disabled={busy} onPress={() => run(exportBackupFile)} />
        <ActionButton
          icon="download"
          label="파일 불러오기"
          disabled={busy}
          onPress={() => run(async () => confirmRestore(await pickBackupFile(), ''))}
        />
      </View>

      <Text style={styles.section}>Google Drive (앱 전용 폴더)</Text>
      <View style={styles.row}>
        <ActionButton
          icon="upload-cloud"
          label="Drive에 백업"
          disabled={busy}
          onPress={() =>
            run(async () => {
              const backup = await uploadBackupToDrive();
              Alert.alert('백업 완료', summarizeBackup(backup));
            })
          }
        />
        <ActionButton
          icon="download-cloud"
          label="Drive에서 복원"
          disabled={busy}
          onPress={() =>
            run(async () =>
              confirmRestore(await fetchBackupFromDrive(), 'Drive에 저장된 백업이 없습니다.'),
            )
          }
        />
      </View>
      {busy ? <ActivityIndicator color={colors.primary} /> : null}
      {email ? (
        <View style={styles.account}>
          <Text style={styles.email} numberOfLines={1}>
            {email}
          </Text>
          <Pressable disabled={busy} onPress={() => run(signOutGoogle)} hitSlop={8}>
            <Text style={styles.signOut}>로그아웃</Text>
          </Pressable>
        </View>
      ) : null}
    </StatsCard>
  );
}

interface ActionButtonProps {
  icon: IconName;
  label: string;
  disabled: boolean;
  onPress: () => void;
}

function ActionButton({ icon, label, disabled, onPress }: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || disabled) && styles.dimmed]}
    >
      <Feather name={icon} size={16} color={colors.primary} />
      <Text style={styles.buttonLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  section: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: -6,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.primarySoft,
  },
  dimmed: {
    opacity: 0.6,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  account: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  email: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
  signOut: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.coralText,
  },
});

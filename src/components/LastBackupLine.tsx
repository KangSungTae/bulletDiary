import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { BACKUP_STALE_DAYS, daysSince } from '@/storage/backup-status';

function formatBackupDate(timestamp: number): string {
  const d = new Date(timestamp);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
}

export default function LastBackupLine({ lastAt }: { lastAt: number | null }) {
  const days = lastAt === null ? null : daysSince(lastAt);
  const stale = days === null || days >= BACKUP_STALE_DAYS;
  let text = '아직 백업이 없어요. 폰을 바꾸거나 잃어버려도 기록을 지킬 수 있게 백업해 두세요.';
  if (lastAt !== null && days !== null) {
    const ago = days === 0 ? '오늘' : `${days}일 전`;
    text = `마지막 백업: ${formatBackupDate(lastAt)} (${ago})`;
  }
  return (
    <View style={styles.lastRow}>
      <Feather
        name={stale ? 'alert-circle' : 'check-circle'}
        size={14}
        color={stale ? colors.coralText : colors.sageText}
      />
      <Text style={[styles.lastText, stale && styles.lastStale]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lastRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  lastText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  lastStale: {
    color: colors.coralText,
  },
});

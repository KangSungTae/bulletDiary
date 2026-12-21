import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import StatsCard from '@/components/StatsCard';
import { colors } from '@/constants/colors';
import {
  getReminderSettings,
  saveReminderSettings,
  type ReminderSettings,
} from '@/storage/reminder-settings';
import {
  getReminderPermission,
  requestReminderPermission,
  syncReminders,
  type ReminderPermission,
} from '@/utils/reminder-scheduler';

const MINUTE_STEP = 10;
const pad = (n: number) => String(n).padStart(2, '0');
const wrap = (value: number, size: number) => (value + size) % size;

export default function ReminderCard() {
  const [settings, setSettings] = useState<ReminderSettings | null>(null);
  const [permission, setPermission] = useState<ReminderPermission>('granted');
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    Promise.all([getReminderSettings(), getReminderPermission()])
      .then(([loaded, perm]) => {
        setSettings(loaded);
        setPermission(perm);
      })
      .catch(() => undefined);
  }, []);

  if (!settings) return null;

  const apply = async (next: ReminderSettings) => {
    setSettings(next);
    await saveReminderSettings(next);
    await syncReminders();
  };

  const toggle = async (on: boolean) => {
    if (!on) {
      await apply({ ...settings, enabled: false });
      return;
    }
    const result = await requestReminderPermission();
    setPermission(result);
    setAsked(true);
    if (result === 'granted') await apply({ ...settings, enabled: true });
  };

  const shiftHour = (delta: number) =>
    apply({ ...settings, hour: wrap(settings.hour + delta, 24) });
  const shiftMinute = (delta: number) =>
    apply({ ...settings, minute: wrap(settings.minute + delta * MINUTE_STEP, 60) });

  const time = `${pad(settings.hour)}:${pad(settings.minute)}`;
  const blockedWhileOn = permission !== 'granted';
  const showWarn = permission === 'blocked' || (permission === 'denied' && asked);

  return (
    <StatsCard title="매일 기록 알림">
      <View style={styles.row}>
        <Text style={styles.label}>
          {settings.enabled ? `매일 ${time}에 알려 드려요` : '알림 꺼짐'}
        </Text>
        <Switch
          accessibilityLabel="매일 기록 알림"
          value={settings.enabled && !blockedWhileOn}
          onValueChange={(on) => toggle(on).catch(() => undefined)}
          trackColor={{ false: colors.border, true: colors.sageText }}
          thumbColor={colors.surface}
        />
      </View>

      {settings.enabled && !blockedWhileOn ? (
        <>
          <View style={styles.timeRow}>
            <Stepper label="시" value={pad(settings.hour)} onShift={shiftHour} />
            <Text style={styles.colon}>:</Text>
            <Stepper label="분" value={pad(settings.minute)} onShift={shiftMinute} />
          </View>
          <Text style={styles.hint}>오늘 이미 기록했다면 오늘 알림은 건너뛰어요.</Text>
        </>
      ) : null}

      {showWarn ? (
        <View style={styles.warn}>
          <Feather name="bell-off" size={14} color={colors.coralText} />
          <Text style={styles.warnText}>
            {permission === 'blocked'
              ? '알림 권한이 꺼져 있어요. 기기 설정에서 허용하면 알림을 받을 수 있어요.'
              : '알림 권한을 허용하지 않아 알림을 켤 수 없어요.'}
          </Text>
          {permission === 'blocked' ? (
            <Pressable accessibilityRole="button" hitSlop={8} onPress={() => Linking.openSettings()}>
              <Text style={styles.link}>설정 열기</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </StatsCard>
  );
}

interface StepperProps {
  label: string;
  value: string;
  onShift: (delta: number) => void;
}

function Stepper({ label, value, onShift }: StepperProps) {
  return (
    <View style={styles.stepper}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label} 줄이기`}
        hitSlop={6}
        onPress={() => onShift(-1)}
        style={styles.stepButton}
      >
        <Feather name="minus" size={16} color={colors.primary} />
      </Pressable>
      <Text style={styles.stepValue} accessibilityLabel={`${Number(value)}${label}`}>
        {value}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label} 늘리기`}
        hitSlop={6}
        onPress={() => onShift(1)}
        style={styles.stepButton}
      >
        <Feather name="plus" size={16} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  label: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  colon: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  stepValue: {
    minWidth: 36,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  hint: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  warn: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  warnText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.coralText,
  },
  link: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
});

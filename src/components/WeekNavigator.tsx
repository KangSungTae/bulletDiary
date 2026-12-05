import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface, PILL_RADIUS } from '@/constants/layout';
import { addDays, formatWeekLabel, formatWeekRange } from '@/storage/date-key';
import type { DateKey } from '@/types/journal';

interface WeekNavigatorProps {
  /** 선택한 주의 월요일 */
  weekStart: DateKey;
  /** 이번 주의 월요일 */
  currentWeekStart: DateKey;
  onChange: (weekStart: DateKey) => void;
}

export default function WeekNavigator({ weekStart, currentWeekStart, onChange }: WeekNavigatorProps) {
  // 아직 오지 않은 주는 기록할 수 없으므로 이번 주 이후로는 이동을 막는다.
  const isCurrent = weekStart >= currentWeekStart;

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel="이전 주"
        hitSlop={10}
        onPress={() => onChange(addDays(weekStart, -7))}
        style={styles.arrow}
      >
        <Feather name="chevron-left" size={22} color={colors.textSecondary} />
      </Pressable>

      <View style={styles.center}>
        <Text style={styles.label}>{formatWeekLabel(weekStart)}</Text>
        <Text style={styles.range}>{formatWeekRange(weekStart)}</Text>
      </View>

      {!isCurrent && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="이번 주로 돌아가기"
          hitSlop={6}
          onPress={() => onChange(currentWeekStart)}
          style={({ pressed }) => [styles.pill, pressed && styles.pressed]}
        >
          <Feather name="rotate-ccw" size={12} color={colors.primary} />
          <Text style={styles.pillText}>이번 주</Text>
        </Pressable>
      )}

      <Pressable
        accessibilityLabel="다음 주"
        accessibilityState={{ disabled: isCurrent }}
        disabled={isCurrent}
        hitSlop={10}
        onPress={() => onChange(addDays(weekStart, 7))}
        style={[styles.arrow, isCurrent && styles.disabled]}
      >
        <Feather name="chevron-right" size={22} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...cardSurface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  arrow: {
    padding: 4,
  },
  disabled: {
    opacity: 0.25,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  range: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: PILL_RADIUS,
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.8,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
});

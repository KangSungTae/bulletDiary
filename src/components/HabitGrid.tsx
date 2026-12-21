import { Feather } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { addDays, formatDateLabel, fromDateKey, todayKey } from '@/storage/date-key';
import type { DateKey, Habit } from '@/types/journal';
import { countStreak } from '@/utils/streak';

const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface HabitGridProps {
  habit: Habit;
  checkedDates: DateKey[];
  /** 선택한 주의 월요일: 이 주의 월~일 7일을 한 줄로 보여 준다. */
  weekStart: DateKey;
  onToggle: (habitId: string, dateKey: DateKey) => void;
  onDelete: (habitId: string) => void;
}

export default function HabitGrid({
  habit,
  checkedDates,
  weekStart,
  onToggle,
  onDelete,
}: HabitGridProps) {
  const today = todayKey();
  const accent = habit.color ?? colors.sage;

  const week = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  );

  const checked = useMemo(() => new Set(checkedDates), [checkedDates]);
  const pastDays = week.filter((d) => d <= today);
  const doneCount = pastDays.filter((d) => checked.has(d)).length;
  const streak = useMemo(() => countStreak((d) => checked.has(d), today), [checked, today]);

  const confirmDelete = () =>
    Alert.alert('습관 삭제', `'${habit.name}' 습관과 기록을 삭제할까요?`, [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => onDelete(habit.id) },
    ]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {habit.name}
        </Text>
        {streak > 0 && (
          <View style={styles.streakBadge}>
            <Feather name="zap" size={12} color={colors.sageText} />
            <Text style={styles.streakText}>{streak}일 연속</Text>
          </View>
        )}
        <Text style={styles.count}>
          {doneCount}/{pastDays.length}일
        </Text>
        <Pressable accessibilityLabel="습관 삭제" hitSlop={8} onPress={confirmDelete}>
          <Feather name="trash-2" size={16} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View style={styles.grid}>
        <View style={styles.row}>
          {WEEKDAY_LETTERS.map((letter, i) => (
            <Text key={i} style={styles.weekday}>
              {letter}
            </Text>
          ))}
        </View>
        <View style={styles.row}>
          {week.map((dateKey) => {
            const isChecked = checked.has(dateKey);
            const isToday = dateKey === today;
            const isFuture = dateKey > today;
            return (
              <Pressable
                key={dateKey}
                accessibilityRole="checkbox"
                accessibilityLabel={`${habit.name} ${formatDateLabel(dateKey)}`}
                accessibilityState={{ checked: isChecked, disabled: isFuture }}
                disabled={isFuture}
                onPress={() => onToggle(habit.id, dateKey)}
                style={[
                  styles.cell,
                  isChecked && { backgroundColor: accent, borderColor: accent },
                  isToday && styles.today,
                  isFuture && styles.future,
                ]}
              >
                <Text style={[styles.day, isChecked && styles.dayChecked]}>
                  {fromDateKey(dateKey).getDate()}
                </Text>
                {/* 색만으로 달성 여부를 구분하지 않도록 체크 표시를 함께 보여 준다. */}
                {isChecked && <Feather name="check" size={10} color={colors.textPrimary} />}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardSurface,
    padding: 16,
    gap: 12,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: colors.sageSoft,
  },
  streakText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.sageText,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  count: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  grid: {
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 4,
  },
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  today: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  future: {
    opacity: 0.35,
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: 10,
    color: colors.textSecondary,
    opacity: 0.7,
  },
  day: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  dayChecked: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
});

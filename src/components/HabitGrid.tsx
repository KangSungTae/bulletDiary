import { Feather } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { addDays, fromDateKey, getWeekKeys, todayKey } from '@/storage/date-key';
import type { DateKey, Habit } from '@/types/journal';
import { countStreak } from '@/utils/streak';

const WEEKS = 4;
const DAYS = WEEKS * 7;
const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface HabitGridProps {
  habit: Habit;
  checkedDates: DateKey[];
  onToggle: (habitId: string, dateKey: DateKey) => void;
  onDelete: (habitId: string) => void;
}

export default function HabitGrid({ habit, checkedDates, onToggle, onDelete }: HabitGridProps) {
  const today = todayKey();
  const accent = habit.color ?? colors.sage;

  // 요일 헤더와 열이 맞도록 이번 주를 마지막 줄로 하는 월요일 시작 4주를 나열한다.
  const weeks = useMemo(() => {
    const start = addDays(getWeekKeys(today)[0], -(WEEKS - 1) * 7);
    const days = Array.from({ length: DAYS }, (_, i) => addDays(start, i));
    return Array.from({ length: WEEKS }, (_, w) => days.slice(w * 7, w * 7 + 7));
  }, [today]);

  const checked = useMemo(() => new Set(checkedDates), [checkedDates]);
  const pastDays = weeks.flat().filter((d) => d <= today);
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
            <Feather name="zap" size={12} color={colors.sage} />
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
        {weeks.map((week) => (
          <View key={week[0]} style={styles.row}>
            {week.map((dateKey) => {
              const isChecked = checked.has(dateKey);
              const isToday = dateKey === today;
              const isFuture = dateKey > today;
              return (
                <Pressable
                  key={dateKey}
                  accessibilityLabel={`${dateKey} ${isChecked ? '달성' : '미달성'}`}
                  accessibilityState={{ disabled: isFuture }}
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
                </Pressable>
              );
            })}
          </View>
        ))}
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
    color: colors.sage,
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
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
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
    color: colors.onPrimary,
    fontWeight: '600',
  },
});

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, type TextInputInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BulletInput from '@/components/BulletInput';
import EmptyState from '@/components/EmptyState';
import HabitGrid from '@/components/HabitGrid';
import StreakCard from '@/components/StreakCard';
import { colors } from '@/constants/colors';
import { SPACING } from '@/constants/layout';
import { todayKey } from '@/storage/date-key';
import {
  addHabit,
  deleteHabit,
  getHabitChecks,
  getHabits,
  toggleHabitCheck,
} from '@/storage/habit-storage';
import type { DateKey, Habit, HabitChecks } from '@/types/journal';
import { getHabitProgress } from '@/utils/streak';

const HABIT_LIST_BOTTOM = 80;

export default function HabitScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [checks, setChecks] = useState<HabitChecks>({});
  const inputRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    Promise.all([getHabits(), getHabitChecks()]).then(([h, c]) => {
      setHabits(h);
      setChecks(c);
    });
  }, []);

  // 습관을 하나라도 지킨 날을 '달성한 날'로 보고 전체 연속 기록을 센다.
  const progress = useMemo(() => {
    const activeIds = new Set(habits.map((h) => h.id));
    const dates = Object.entries(checks)
      .filter(([id]) => activeIds.has(id))
      .flatMap(([, keys]) => keys);
    return getHabitProgress(dates, todayKey());
  }, [habits, checks]);

  const handleAdd = useCallback(async (name: string) => setHabits(await addHabit(name)), []);
  const handleDelete = useCallback(async (id: string) => {
    setHabits(await deleteHabit(id));
    setChecks(await getHabitChecks());
  }, []);
  const handleToggle = useCallback(
    async (id: string, dateKey: DateKey) => setChecks(await toggleHabitCheck(id, dateKey)),
    [],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>해빗 트래커</Text>
        <Text style={styles.subtitle}>최근 4주 · 칸을 탭해 달성을 기록해요</Text>
      </View>

      <BulletInput
        onSubmit={handleAdd}
        inputRef={inputRef}
        placeholder="새 습관 (예: 물 2L 마시기, 독서 30분)"
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      >
        {habits.length > 0 && progress.streak > 0 && (
          <StreakCard
            streak={progress.streak}
            week={progress.week}
            title={'잘하고 있어요!\n습관이 이어지고 있어요.'}
            caption={'하루에 습관을 하나 이상\n지킨 날을 세어요.'}
          />
        )}
        {habits.length === 0 ? (
          <EmptyState
            icon="sun"
            title="아직 습관이 없어요"
            message={'매일 지키고 싶은 작은 습관을 추가해 보세요.\n예: 물 2L 마시기, 독서 30분'}
            actionLabel="습관 추가하기"
            onAction={() => inputRef.current?.focus()}
          />
        ) : (
          habits.map((habit) => (
            <HabitGrid
              key={habit.id}
              habit={habit}
              checkedDates={checks[habit.id] ?? []}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING,
    paddingTop: 16,
    paddingBottom: 14,
    gap: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  list: {
    paddingHorizontal: SPACING,
    paddingTop: 16,
    // 하단 탭 바 위로 AdMob 배너가 들어갈 공간을 남긴다.
    paddingBottom: HABIT_LIST_BOTTOM,
    gap: 14,
  },
});

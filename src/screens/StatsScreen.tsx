import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackupCard from '@/components/BackupCard';
import BulletSummaryCard from '@/components/BulletSummaryCard';
import HabitStatsCard from '@/components/HabitStatsCard';
import MonthHeader from '@/components/MonthHeader';
import MoodStatsCard from '@/components/MoodStatsCard';
import ReminderCard from '@/components/ReminderCard';
import { colors } from '@/constants/colors';
import { AD_BANNER_SPACE, SPACING } from '@/constants/layout';
import {
  currentMonthKey,
  loadMonthlyStats,
  type MonthKey,
  type MonthlyStats,
} from '@/utils/stats-calculator';

export default function StatsScreen() {
  const [monthKey, setMonthKey] = useState<MonthKey>(currentMonthKey);
  const [stats, setStats] = useState<MonthlyStats | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  // 다른 탭에서 기록을 바꾸고 돌아왔을 때도 최신 통계가 보이도록 포커스마다 다시 읽는다.
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      loadMonthlyStats(monthKey).then((loaded) => {
        if (!cancelled) setStats(loaded);
      });
      return () => {
        cancelled = true;
      };
    }, [monthKey, reloadKey]),
  );

  // 월을 넘기는 동안 이전 달 통계가 잠깐 보이지 않도록 일치하는 결과만 그린다.
  const current = stats?.monthKey === monthKey ? stats : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <MonthHeader monthKey={monthKey} onChange={setMonthKey} />

      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
        {current === null ? null : current.isEmpty ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📖</Text>
            <Text style={styles.emptyText}>아직 기록된 다이어리가 없습니다</Text>
            <Text style={styles.emptyHint}>오늘의 한 줄부터 천천히 채워 보세요.</Text>
          </View>
        ) : (
          <>
            <BulletSummaryCard summary={current.bullets} />
            <HabitStatsCard stats={current.habits} />
            <MoodStatsCard distribution={current.moods} />
          </>
        )}
        <ReminderCard />
        <BackupCard onRestored={() => setReloadKey((k) => k + 1)} />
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
  content: {
    paddingHorizontal: SPACING,
    paddingTop: SPACING,
    paddingBottom: AD_BANNER_SPACE + 20,
    gap: 16,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 10,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  emptyHint: {
    fontSize: 13,
    color: colors.textSecondary,
    opacity: 0.7,
  },
});

import { StyleSheet, Text, View } from 'react-native';

import StatsCard, { ProgressBar } from '@/components/StatsCard';
import { colors } from '@/constants/colors';
import type { HabitStat } from '@/utils/stats-calculator';

interface HabitStatsCardProps {
  stats: HabitStat[];
}

export default function HabitStatsCard({ stats }: HabitStatsCardProps) {
  return (
    <StatsCard title="습관별 달성률">
      {stats.length === 0 ? (
        <Text style={styles.empty}>이 달에 추적한 습관이 없어요.</Text>
      ) : (
        stats.map(({ habit, achievedDays, trackableDays, rate }) => (
          <View key={habit.id} style={styles.item}>
            <View style={styles.row}>
              <Text style={styles.name} numberOfLines={1}>
                {habit.name}
              </Text>
              <Text style={styles.meta}>
                {achievedDays}/{trackableDays}일 · {rate}%
              </Text>
            </View>
            <ProgressBar value={rate} color={habit.color ?? colors.sage} />
          </View>
        ))
      )}
    </StatsCard>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  name: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  empty: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});

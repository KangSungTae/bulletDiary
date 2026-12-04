import { StyleSheet, Text, View } from 'react-native';

import StatsCard, { ProgressBar } from '@/components/StatsCard';
import { colors } from '@/constants/colors';
import type { BulletSummary } from '@/utils/stats-calculator';

const WARM_TAUPE = '#A8927F';

interface BulletSummaryCardProps {
  summary: BulletSummary;
}

export default function BulletSummaryCard({ summary }: BulletSummaryCardProps) {
  const items = [
    { label: '전체 불릿', value: summary.total, mark: '•', markColor: colors.textPrimary },
    { label: '완료', value: summary.done, mark: 'X', markColor: colors.sage },
    { label: '미루기', value: summary.migrated, mark: '>', markColor: WARM_TAUPE },
  ];

  return (
    <StatsCard title="불릿 달성 요약" caption="완료율은 메모(-) 제외">
      <View style={styles.row}>
        {items.map((item) => (
          <View key={item.label} style={styles.cell}>
            <Text style={styles.value}>{item.value}</Text>
            <Text style={styles.label}>
              <Text style={[styles.mark, { color: item.markColor }]}>{item.mark}</Text>{' '}
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.rateRow}>
        <Text style={styles.rateLabel}>완료율</Text>
        <Text style={styles.rateValue}>{summary.completionRate}%</Text>
      </View>
      <ProgressBar value={summary.completionRate} color={colors.primary} />
    </StatsCard>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  mark: {
    fontWeight: '700',
  },
  rateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: -8,
  },
  rateLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  rateValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});

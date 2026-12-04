import { Image, StyleSheet, Text, View } from 'react-native';

import StatsCard, { ProgressBar } from '@/components/StatsCard';
import { colors } from '@/constants/colors';
import { MOOD_OPTIONS } from '@/constants/mood';
import type { MoodDistribution } from '@/utils/stats-calculator';

interface MoodStatsCardProps {
  distribution: MoodDistribution;
}

export default function MoodStatsCard({ distribution }: MoodStatsCardProps) {
  const { counts, totalDays, topLevel } = distribution;
  const top = MOOD_OPTIONS.find((o) => o.level === topLevel);
  // 막대 길이는 가장 많은 날 수를 100%로 잡아 분포 차이가 잘 보이게 한다.
  const maxCount = Math.max(...MOOD_OPTIONS.map((o) => counts[o.level]), 1);

  return (
    <StatsCard title="무드 분포" caption={`${totalDays}일 기록`}>
      {top ? (
        <View style={styles.summary}>
          <Image source={top.sticker} style={styles.topSticker} resizeMode="contain" />
          <Text style={styles.summaryText}>
            이 달은 <Text style={styles.summaryStrong}>‘{top.label}’</Text>인 날이 가장 많았어요
          </Text>
        </View>
      ) : (
        <Text style={styles.empty}>이 달에 기록한 기분이 없어요.</Text>
      )}

      {totalDays > 0 &&
        [...MOOD_OPTIONS].reverse().map((option) => (
          <View key={option.level} style={styles.row}>
            <Image source={option.sticker} style={styles.sticker} resizeMode="contain" />
            <View style={styles.bar}>
              <ProgressBar value={(counts[option.level] / maxCount) * 100} color={option.color} />
            </View>
            <Text style={styles.count}>{counts[option.level]}일</Text>
          </View>
        ))}
    </StatsCard>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 4,
  },
  topSticker: {
    width: 48,
    height: 48,
  },
  summaryText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  summaryStrong: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sticker: {
    width: 28,
    height: 28,
  },
  bar: {
    flex: 1,
  },
  count: {
    width: 32,
    fontSize: 12,
    textAlign: 'right',
    color: colors.textSecondary,
  },
  empty: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});

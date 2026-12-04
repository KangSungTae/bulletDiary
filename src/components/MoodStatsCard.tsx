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

      {/* 기록이 없어도 다섯 스티커를 흐리게 보여 줘 카드가 비어 보이지 않게 한다. */}
      <View style={styles.row}>
        {MOOD_OPTIONS.map((option) => {
          const count = counts[option.level];
          return (
            <View
              key={option.level}
              accessibilityLabel={`${option.label} ${count}일`}
              style={[styles.column, count === 0 && styles.faded]}
            >
              <Image source={option.sticker} style={styles.sticker} resizeMode="contain" />
              <Text style={[styles.count, count > 0 && styles.countActive]}>{count}일</Text>
              <View style={styles.bar}>
                <ProgressBar value={(count / maxCount) * 100} color={option.color} />
              </View>
            </View>
          );
        })}
      </View>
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
    justifyContent: 'space-between',
    gap: 8,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  faded: {
    opacity: 0.4,
  },
  sticker: {
    width: 40,
    height: 40,
  },
  bar: {
    alignSelf: 'stretch',
  },
  count: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  countActive: {
    fontWeight: '600',
    color: colors.textPrimary,
  },
  empty: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});

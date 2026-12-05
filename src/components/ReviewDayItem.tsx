import { Feather } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { BULLET_SYMBOL } from '@/constants/bullet';
import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { MOOD_OPTIONS } from '@/constants/mood';
import { formatDateLabel, fromDateKey } from '@/storage/date-key';
import type { ReviewDay } from '@/storage/review-days';
import type { DateKey } from '@/types/journal';

interface ReviewDayItemProps {
  day: ReviewDay;
  query: string;
  onPress: (dateKey: DateKey) => void;
}

export default function ReviewDayItem({ day, query, onPress }: ReviewDayItemProps) {
  const mood = day.mood ? MOOD_OPTIONS.find((o) => o.level === day.mood) : undefined;
  const q = query.trim().toLowerCase();
  // 검색 중이면 검색어가 들어간 항목을 먼저 보여 줘야 왜 결과에 나왔는지 알 수 있다.
  const preview =
    (q && day.entries.find((e) => e.text.toLowerCase().includes(q))) || day.entries[0];
  const rest = day.entries.length - (preview ? 1 : 0);
  const year = fromDateKey(day.date).getFullYear();
  const yearPrefix = year === new Date().getFullYear() ? '' : `${year}년 `;

  return (
    <Pressable
      accessibilityLabel={`${yearPrefix}${formatDateLabel(day.date)} 기록 열기`}
      onPress={() => onPress(day.date)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {day.photoUri ? (
        <Image source={{ uri: day.photoUri }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbEmpty, mood && { backgroundColor: `${mood.color}40` }]}>
          <Feather name="feather" size={18} color={colors.textSecondary} />
        </View>
      )}

      <View style={styles.body}>
        <Text style={styles.date}>
          {yearPrefix}
          {formatDateLabel(day.date)}
        </Text>
        <Text style={styles.preview} numberOfLines={1}>
          {preview ? `${BULLET_SYMBOL[preview.status]}  ${preview.text}` : '할 일·메모 없음'}
        </Text>
        {rest > 0 ? <Text style={styles.more}>외 {rest}개</Text> : null}
      </View>

      {mood ? <Image source={mood.sticker} style={styles.sticker} /> : null}
      <Feather name="chevron-right" size={18} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardSurface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 10,
  },
  thumbEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  preview: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  more: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  sticker: {
    width: 28,
    height: 28,
  },
});

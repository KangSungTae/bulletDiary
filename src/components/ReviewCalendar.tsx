import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { MOOD_OPTIONS } from '@/constants/mood';
import { fromDateKey, todayKey } from '@/storage/date-key';
import type { ReviewDay } from '@/storage/review-days';
import type { DateKey } from '@/types/journal';
import { getMonthDateKeys, type MonthKey } from '@/utils/stats-calculator';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];
const WEEKEND_START = 5;

interface ReviewCalendarProps {
  monthKey: MonthKey;
  days: Record<DateKey, ReviewDay>;
  /** 필터가 켜져 있을 때 조건에 맞는 날짜들. null이면 모든 날을 그대로 보여 준다. */
  matched: Set<DateKey> | null;
  onSelect: (dateKey: DateKey) => void;
}

export default function ReviewCalendar({ monthKey, days, matched, onSelect }: ReviewCalendarProps) {
  const today = todayKey();
  const dateKeys = getMonthDateKeys(monthKey);
  // 월요일 시작 달력이므로 1일 앞을 요일만큼 빈칸으로 채운다.
  const leading = (fromDateKey(dateKeys[0]).getDay() + 6) % 7;
  const cells: (DateKey | null)[] = [...Array<null>(leading).fill(null), ...dateKeys];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        {WEEKDAYS.map((label, i) => (
          <Text key={label} style={[styles.weekday, i >= WEEKEND_START && styles.weekend]}>
            {label}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((key, i) => {
          if (!key) return <View key={`blank-${i}`} style={styles.cell} />;
          const day = days[key];
          const mood = day?.mood ? MOOD_OPTIONS.find((o) => o.level === day.mood) : undefined;
          const dimmed = matched !== null && !matched.has(key);
          return (
            <Pressable
              key={key}
              accessibilityLabel={[
                `${Number(key.slice(8))}일`,
                mood ? `기분 ${mood.label}` : null,
                day?.photoUri ? '사진 있음' : null,
                '기록 보기',
              ]
                .filter(Boolean)
                .join(', ')}
              onPress={() => onSelect(key)}
              style={[styles.cell, dimmed && styles.dimmed]}
            >
              <View
                style={[
                  styles.inner,
                  mood && !day?.photoUri && { backgroundColor: `${mood.color}40` },
                  key === today && styles.today,
                ]}
              >
                {day?.photoUri ? (
                  <Image source={{ uri: day.photoUri }} style={StyleSheet.absoluteFill} />
                ) : null}
                <Text style={[styles.dayNum, day?.photoUri ? styles.dayOnPhoto : null]}>
                  {Number(key.slice(8))}
                </Text>
                {mood ? <Image source={mood.sticker} style={styles.sticker} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardSurface,
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  weekday: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    color: colors.textSecondary,
  },
  weekend: {
    color: colors.weekendText,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    padding: 2,
  },
  dimmed: {
    opacity: 0.25,
  },
  inner: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.background,
    padding: 4,
  },
  today: {
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  dayNum: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  // 사진 위에서도 날짜가 읽히도록 흰 글자에 그림자를 준다.
  dayOnPhoto: {
    color: colors.onPrimary,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowRadius: 3,
  },
  sticker: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 18,
    height: 18,
  },
});

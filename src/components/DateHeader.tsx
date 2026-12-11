import { Feather } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { SPACING } from '@/constants/layout';
import {
  addDays,
  formatDateLabel,
  formatMonthLabel,
  fromDateKey,
  getWeekKeys,
  todayKey,
} from '@/storage/date-key';
import { getRecordedDays } from '@/storage/record-days';
import type { DateKey } from '@/types/journal';

const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKEND_START = 5;

const HEADER_BORDER = '#E8E4DC';
const PILL_BG = '#F2ECE4';
const DOT_ON_SELECTED = '#FFF6EA';

interface DateHeaderProps {
  dateKey: DateKey;
  onChange: (dateKey: DateKey) => void;
  /** 값이 바뀌면 이번 주 기록 여부를 다시 불러온다. */
  refreshToken?: unknown;
}

export default function DateHeader({ dateKey, onChange, refreshToken }: DateHeaderProps) {
  const today = todayKey();
  const isToday = dateKey === today;
  const week = useMemo(() => getWeekKeys(dateKey), [dateKey]);
  const weekId = week[0];
  const currentMonth = fromDateKey(dateKey).getMonth();
  const [recorded, setRecorded] = useState<Set<DateKey>>(new Set());

  useEffect(() => {
    let cancelled = false;
    getRecordedDays(getWeekKeys(weekId)).then((days) => {
      if (!cancelled) setRecorded(days);
    });
    return () => {
      cancelled = true;
    };
  }, [weekId, refreshToken]);

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Pressable
          accessibilityLabel="지난주"
          hitSlop={12}
          onPress={() => onChange(addDays(dateKey, -7))}
          style={styles.arrow}
        >
          <Feather name="chevron-left" size={22} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.titleBox}>
          <Text style={styles.title}>{formatMonthLabel(dateKey)}</Text>
          <Pressable
            accessibilityLabel="오늘로 이동"
            disabled={isToday}
            hitSlop={8}
            onPress={() => onChange(today)}
            style={[styles.todayButton, isToday && styles.todayButtonIdle]}
          >
            <Text style={styles.todayText}>오늘</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityLabel="다음 주"
          hitSlop={12}
          onPress={() => onChange(addDays(dateKey, 7))}
          style={styles.arrow}
        >
          <Feather name="chevron-right" size={22} color={colors.textPrimary} />
        </Pressable>
      </View>

      <View style={styles.strip}>
        {week.map((key, i) => {
          const date = fromDateKey(key);
          const selected = key === dateKey;
          const isTodayKey = key === today;
          const isWeekend = i >= WEEKEND_START;
          const outsideMonth = date.getMonth() !== currentMonth;
          const hasRecord = recorded.has(key);
          return (
            <Pressable
              key={key}
              accessibilityLabel={`${formatDateLabel(key)}${hasRecord ? ', 기록 있음' : ''}`}
              accessibilityState={{ selected }}
              onPress={() => onChange(key)}
              style={[
                styles.day,
                isTodayKey && styles.dayToday,
                selected && styles.daySelected,
              ]}
            >
              <Text
                style={[
                  styles.weekday,
                  isWeekend && styles.weekend,
                  selected && styles.textSelected,
                ]}
              >
                {WEEKDAY_LETTERS[i]}
              </Text>
              <Text
                style={[
                  styles.dayNumber,
                  outsideMonth && styles.outsideMonth,
                  selected && styles.textSelected,
                ]}
              >
                {date.getDate()}
              </Text>
              <View
                style={[
                  styles.dot,
                  hasRecord && (selected ? styles.dotOnSelected : styles.dotRecorded),
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 16,
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderBottomWidth: 1,
    borderColor: HEADER_BORDER,
    shadowColor: '#5B4636',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    // 그림자가 아래 리스트 위로 드리워지도록 형제 뷰보다 위에 쌓는다.
    zIndex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: {
    padding: 4,
  },
  titleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.3,
  },
  todayButton: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: PILL_BG,
  },
  todayButtonIdle: {
    opacity: 0.35,
  },
  todayText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  strip: {
    flexDirection: 'row',
    gap: 6,
  },
  day: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
    gap: 2,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  dayToday: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primarySoft,
  },
  daySelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    transform: [{ scale: 1.03 }],
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 5,
  },
  weekday: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  weekend: {
    color: colors.weekendText,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  outsideMonth: {
    opacity: 0.4,
  },
  textSelected: {
    color: colors.onPrimary,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
  dotRecorded: {
    backgroundColor: colors.sageText,
  },
  dotOnSelected: {
    backgroundColor: DOT_ON_SELECTED,
  },
});

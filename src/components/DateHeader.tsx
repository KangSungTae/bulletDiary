import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardShadow, SPACING } from '@/constants/layout';
import {
  addDays,
  formatMonthLabel,
  fromDateKey,
  getWeekKeys,
  todayKey,
} from '@/storage/date-key';
import type { DateKey } from '@/types/journal';

const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface DateHeaderProps {
  dateKey: DateKey;
  onChange: (dateKey: DateKey) => void;
}

export default function DateHeader({ dateKey, onChange }: DateHeaderProps) {
  const today = todayKey();
  const isToday = dateKey === today;
  const week = getWeekKeys(dateKey);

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
          {!isToday && (
            <Pressable onPress={() => onChange(today)} style={styles.todayButton}>
              <Text style={styles.todayText}>오늘</Text>
            </Pressable>
          )}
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
          const selected = key === dateKey;
          const isTodayKey = key === today;
          return (
            <Pressable
              key={key}
              accessibilityLabel={key}
              accessibilityState={{ selected }}
              onPress={() => onChange(key)}
              style={[
                styles.day,
                isTodayKey && styles.dayToday,
                selected && styles.daySelected,
              ]}
            >
              <Text style={[styles.weekday, selected && styles.textSelected]}>
                {WEEKDAY_LETTERS[i]}
              </Text>
              <Text style={[styles.dayNumber, selected && styles.textSelected]}>
                {fromDateKey(key).getDate()}
              </Text>
              <View style={[styles.dot, isTodayKey && !selected && styles.dotVisible]} />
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
    ...cardShadow,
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
    backgroundColor: colors.primarySoft,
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
  },
  weekday: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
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
  dotVisible: {
    backgroundColor: colors.primary,
  },
});

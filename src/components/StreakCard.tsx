import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardShadow, cardSurface } from '@/constants/layout';

const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface StreakCardProps {
  streak: number;
  title: string;
  caption: string;
  /** 월~일 7일의 달성 여부 */
  week: boolean[];
}

export default function StreakCard({ streak, title, caption, week }: StreakCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.circle}>
          <Text style={styles.number}>{streak}</Text>
          <Text style={styles.unit}>day streak</Text>
        </View>
        <View style={styles.texts}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.caption}>{caption}</Text>
        </View>
      </View>

      <View style={styles.week}>
        {WEEKDAY_LETTERS.map((letter, i) => (
          <View key={i} style={[styles.dayCircle, week[i] && styles.dayDone]}>
            {week[i] ? (
              <Feather name="check" size={14} color={colors.onPrimary} />
            ) : (
              <Text style={styles.dayLetter}>{letter}</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardSurface,
    padding: 20,
    gap: 18,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  circle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    ...cardShadow,
  },
  number: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '700',
    color: colors.primary,
  },
  unit: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  texts: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  caption: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  week: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  dayDone: {
    backgroundColor: colors.sage,
  },
  dayLetter: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});

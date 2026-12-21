import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardShadow, cardSurface } from '@/constants/layout';

const WEEKDAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKDAY_NAMES = ['월', '화', '수', '목', '금', '토', '일'];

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
          {/* 한글이 글자 단위로 끊기지 않고 어절 단위로 줄바꿈되도록 지정한다. */}
          <Text style={styles.title} lineBreakStrategyIOS="hangul-word" textBreakStrategy="simple">
            {title}
          </Text>
          <Text style={styles.caption} lineBreakStrategyIOS="hangul-word" textBreakStrategy="simple">
            {caption}
          </Text>
        </View>
      </View>

      <View style={styles.week}>
        {WEEKDAY_LETTERS.map((letter, i) => (
          <View
            key={i}
            accessible
            accessibilityLabel={`${WEEKDAY_NAMES[i]}요일 ${week[i] ? '달성' : '미달성'}`}
            style={[styles.dayCircle, week[i] && styles.dayDone]}
          >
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
    paddingVertical: 20,
    paddingHorizontal: 18,
    gap: 18,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    ...cardShadow,
  },
  number: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
    color: colors.primary,
  },
  unit: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  texts: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  caption: {
    fontSize: 12,
    lineHeight: 18,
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
    backgroundColor: colors.sageText,
  },
  dayLetter: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});

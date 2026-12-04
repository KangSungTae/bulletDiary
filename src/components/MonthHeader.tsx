import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { SPACING } from '@/constants/layout';
import { addMonths, currentMonthKey, formatMonthLabel, type MonthKey } from '@/utils/stats-calculator';

interface MonthHeaderProps {
  monthKey: MonthKey;
  onChange: (monthKey: MonthKey) => void;
}

export default function MonthHeader({ monthKey, onChange }: MonthHeaderProps) {
  // 아직 오지 않은 달은 기록이 있을 수 없으므로 이동을 막는다.
  const isCurrent = monthKey >= currentMonthKey();

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel="이전 달"
        hitSlop={12}
        onPress={() => onChange(addMonths(monthKey, -1))}
        style={styles.arrow}
      >
        <Feather name="chevron-left" size={24} color={colors.textSecondary} />
      </Pressable>

      <Text style={styles.label}>{formatMonthLabel(monthKey)}</Text>

      <Pressable
        accessibilityLabel="다음 달"
        accessibilityState={{ disabled: isCurrent }}
        disabled={isCurrent}
        hitSlop={12}
        onPress={() => onChange(addMonths(monthKey, 1))}
        style={[styles.arrow, isCurrent && styles.disabled]}
      >
        <Feather name="chevron-right" size={24} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING,
    paddingTop: 12,
    paddingBottom: 16,
    // DateHeader와 같은 흰 헤더 + 구분선으로 탭 간 상단 영역을 통일한다.
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E4DC',
    shadowColor: '#5B4636',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    zIndex: 1,
  },
  arrow: {
    padding: 4,
  },
  disabled: {
    opacity: 0.25,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
});

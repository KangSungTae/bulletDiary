import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/colors';
import { PILL_RADIUS } from '@/constants/layout';

interface PillButtonProps {
  label: string;
  onPress: () => void;
  icon?: ComponentProps<typeof Feather>['name'];
}

export default function PillButton({ label, onPress, icon }: PillButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
      {icon && <Feather name={icon} size={18} color={colors.onPrimary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'stretch',
    height: 56,
    paddingHorizontal: 28,
    borderRadius: PILL_RADIUS,
    backgroundColor: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onPrimary,
  },
});

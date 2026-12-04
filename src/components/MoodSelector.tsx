import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface, SPACING } from '@/constants/layout';
import { MOOD_OPTIONS } from '@/constants/mood';
import { getMood, setMood } from '@/storage/habit-storage';
import type { DateKey, MoodLevel } from '@/types/journal';

interface MoodSelectorProps {
  dateKey: DateKey;
  onChange?: (level: MoodLevel | null) => void;
}

export default function MoodSelector({ dateKey, onChange }: MoodSelectorProps) {
  const [level, setLevel] = useState<MoodLevel | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLevel(null);
    getMood(dateKey).then((loaded) => {
      if (!cancelled) setLevel(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [dateKey]);

  const select = async (next: MoodLevel) => {
    const value = next === level ? null : next;
    setLevel(value);
    await setMood(dateKey, value);
    onChange?.(value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>오늘의 기분</Text>
      <View style={styles.row}>
        {MOOD_OPTIONS.map((option) => {
          const selected = option.level === level;
          return (
            <Pressable
              key={option.level}
              accessibilityLabel={`기분 ${option.label}`}
              accessibilityState={{ selected }}
              onPress={() => select(option.level)}
              style={[
                styles.option,
                selected && { backgroundColor: option.color, borderColor: option.color },
                level !== null && !selected && styles.dimmed,
              ]}
            >
              <Image source={option.sticker} style={styles.sticker} resizeMode="contain" />
              <Text style={[styles.label, selected && styles.labelSelected]}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING,
    marginTop: 4,
    marginBottom: 8,
    padding: 14,
    ...cardSurface,
    gap: 10,
  },
  title: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 2,
  },
  dimmed: {
    opacity: 0.45,
  },
  sticker: {
    width: 40,
    height: 40,
  },
  label: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  labelSelected: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
});

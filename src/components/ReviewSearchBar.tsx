import { Feather } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PILL_RADIUS, SPACING, cardSurface } from '@/constants/layout';
import { MOOD_OPTIONS } from '@/constants/mood';
import type { ReviewFilter } from '@/utils/review-filter';

interface ReviewSearchBarProps {
  filter: ReviewFilter;
  onChange: (filter: ReviewFilter) => void;
}

export default function ReviewSearchBar({ filter, onChange }: ReviewSearchBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputBox}>
        <Feather name="search" size={18} color={colors.textSecondary} />
        <TextInput
          value={filter.query}
          onChangeText={(query) => onChange({ ...filter, query })}
          placeholder="할 일·메모 내용 검색"
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={styles.input}
        />
        {filter.query ? (
          <Pressable accessibilityLabel="검색어 지우기" hitSlop={10} onPress={() => onChange({ ...filter, query: '' })}>
            <Feather name="x-circle" size={18} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        // 화면 좌우 여백 밖까지 칩이 스크롤되도록 부모 여백을 상쇄한다.
        style={styles.chipScroll}
        contentContainerStyle={styles.chips}
      >
        <Pressable
          accessibilityState={{ selected: filter.photoOnly }}
          onPress={() => onChange({ ...filter, photoOnly: !filter.photoOnly })}
          style={[styles.chip, filter.photoOnly && styles.chipOn]}
        >
          <Feather name="image" size={14} color={filter.photoOnly ? colors.onPrimary : colors.textSecondary} />
          <Text style={[styles.chipText, filter.photoOnly && styles.chipTextOn]}>사진</Text>
        </Pressable>
        {MOOD_OPTIONS.map((o) => {
          const on = filter.mood === o.level;
          return (
            <Pressable
              key={o.level}
              accessibilityState={{ selected: on }}
              onPress={() => onChange({ ...filter, mood: on ? null : o.level })}
              style={[styles.chip, on && styles.chipOn]}
            >
              <Image source={o.sticker} style={styles.sticker} />
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  inputBox: {
    ...cardSurface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    borderRadius: PILL_RADIUS,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  chipScroll: {
    marginHorizontal: -SPACING,
  },
  chips: {
    paddingHorizontal: SPACING,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: PILL_RADIUS,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  chipTextOn: {
    color: colors.onPrimary,
    fontWeight: '600',
  },
  sticker: {
    width: 18,
    height: 18,
  },
});

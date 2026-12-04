import type { ImageSourcePropType } from 'react-native';

import type { MoodLevel } from '@/types/journal';

export interface MoodOption {
  level: MoodLevel;
  sticker: ImageSourcePropType;
  label: string;
  color: string;
}

export const MOOD_OPTIONS: readonly MoodOption[] = [
  { level: 1, sticker: require('../../assets/moods/mood_sad.png'), label: '힘듦', color: '#9AA5B1' },
  { level: 2, sticker: require('../../assets/moods/mood_gloomy.png'), label: '별로', color: '#B8B0A2' },
  { level: 3, sticker: require('../../assets/moods/mood_neutral.png'), label: '보통', color: '#E3C98F' },
  { level: 4, sticker: require('../../assets/moods/mood_happy.png'), label: '좋음', color: '#A9C4A0' },
  { level: 5, sticker: require('../../assets/moods/mood_excited.png'), label: '최고', color: '#6B8E78' },
];

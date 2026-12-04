import type { ViewStyle } from 'react-native';

import { colors } from '@/constants/colors';

export const SPACING = 20;

// 추후 AdMob 하단 배너(표준 320x50)가 들어갈 자리를 미리 비워 둔다.
export const AD_BANNER_SPACE = 60;

export const CARD_RADIUS = 16;
export const PILL_RADIUS = 28;

// 테두리 대신 은은한 그림자로 종이 위에 카드가 살짝 떠 있는 느낌을 준다 (Android는 elevation).
export const cardShadow: ViewStyle = {
  shadowColor: '#5B4636',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
  elevation: 2,
};

export const cardSurface: ViewStyle = {
  backgroundColor: colors.surface,
  borderRadius: CARD_RADIUS,
  ...cardShadow,
};

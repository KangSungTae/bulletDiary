export const colors = {
  background: '#F9F6F0',
  surface: '#FFFFFF',
  border: '#EDE7DD',
  textPrimary: '#2E2620',
  // 대비 값은 WCAG AA(본문 4.5:1) 기준: background·surface·primarySoft 위 모두 4.6:1 이상
  textSecondary: '#6F665E',
  primary: '#85583F',
  onPrimary: '#FFFFFF',
  primarySoft: '#F1E8DE',
  sage: '#84A57B',
  sageSoft: '#EAF1E7',
  coral: '#E07A7A',
  coralSoft: '#FBE9E9',
  // sage·coral 원색은 글씨로 쓰면 대비가 2~3:1이라 읽기 어려워, 글씨·아이콘에는 아래 진한 색을 쓴다.
  sageText: '#4E7548',
  coralText: '#B04A4A',
  taupeText: '#7A6351',
  weekendText: '#A35537',
} as const;

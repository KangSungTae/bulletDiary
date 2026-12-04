- [2026-12-04] 해빗·통계 탭 개선: 해빗 상단 고정 + 스크롤 리스트, 스트릭 카드 문구 줄바꿈, 월요일 시작 그리드 요일 헤더, 흰 월 헤더, 불릿 기호 색, 가로형 무드 분포
  (HabitScreen.tsx, HabitGrid.tsx, StreakCard.tsx, MonthHeader.tsx, BulletSummaryCard.tsx, MoodStatsCard.tsx)
- [2026-12-04] 주간 달력 업그레이드: '오늘' 복귀 알약 버튼, 선택 캡슐 그림자·scale 1.03, 주말 테라코타, 다른 달 날짜 흐림, 할 일/기분 기록 점, 하단 구분선·그림자
  (DateHeader.tsx, record-days.ts, MoodSelector.tsx, TodayScreen.tsx)
- [2026-12-04] sample.png 시안 기반 UI 리디자인: 크림·코코아 팔레트와 카드 그림자, 주간 날짜 스트립, 타임라인 카드형 불릿(스와이프/탭으로 수정·삭제), 빈 화면 캡슐 CTA, 연속 달성(day streak) 카드
  (colors.ts, layout.ts, date-key.ts, streak.ts, DateHeader.tsx, BulletItem.tsx, SwipeableRow.tsx, EmptyState.tsx, PillButton.tsx, StreakCard.tsx, BulletInput.tsx, HabitGrid.tsx, MoodSelector.tsx, StatsCard.tsx, BulletSummaryCard.tsx, _layout.tsx, TodayScreen.tsx, HabitScreen.tsx)
- [2026-12-04] 무드 트래커·무드 분포 카드의 이모지를 캐릭터 스티커 이미지로 교체 (5단계 데이터 구조는 유지)
  (mood.ts, MoodSelector.tsx, MoodStatsCard.tsx)
- [2026-12-04] between_Mood.png에서 무드 캐릭터 스티커 12종을 배경 투명 PNG로 추출
  (assets/moods/mood_*.png)
- [2026-12-04] 월간 통계 화면 구현: 월 이동 헤더, 불릿 요약·습관 달성률·무드 분포 카드, 빈 화면 안내
  (stats-calculator.ts, StatsScreen.tsx, MonthHeader.tsx, StatsCard.tsx, BulletSummaryCard.tsx, HabitStatsCard.tsx, MoodStatsCard.tsx)
- [2026-12-04] 해빗 트래커(최근 4주 히트맵 + 원터치 토글)와 무드 트래커(5단계, 오늘 화면 DateHeader 아래) 구현
  (habit-storage.ts, mood.ts, HabitGrid.tsx, MoodSelector.tsx, BulletInput.tsx, HabitScreen.tsx, TodayScreen.tsx)

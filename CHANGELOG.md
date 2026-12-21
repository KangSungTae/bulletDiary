- [2026-12-11] 매일 기록 리마인더: expo-notifications 추가, 통계 탭 알림 카드(켜기/끄기·시/분 설정·권한 거부 시 설정 열기), 14일치 날짜 알림 예약(문구 4종 순환, 오늘 기록 시 생략), 알림 탭 시 오늘 화면
  (reminder.ts, reminder-settings.ts, reminder-scheduler.ts, ReminderCard.tsx, ReminderSync.tsx, StatsScreen.tsx, _layout.tsx, app.json, package.json)
- [2026-12-11] 백업 강화: 백업 카드에 마지막 백업일·경과일 표시, 마지막 백업 14일 경과(또는 미백업+기록 7일) 시 앱 실행 때 안내(나중에=7일 유예), 복원 후 백업 시각 갱신
  (backup-status.ts, backup-storage.ts, BackupCard.tsx, LastBackupLine.tsx, BackupReminder.tsx, _layout.tsx)
- [2026-12-11] 접근성: 보조 텍스트 #8C8279→#6F665E(3.49→5.21:1), 글씨용 sageText·coralText·taupeText·weekendText 추가, 해빗 체크 아이콘 병행, 불릿·날짜·해빗·회고 셀 스크린리더 라벨. CLAUDE.md 디자인 시스템을 실제 팔레트로 갱신
  (colors.ts, BulletItem.tsx, HabitGrid.tsx, StreakCard.tsx, BulletSummaryCard.tsx, DateHeader.tsx, ReviewCalendar.tsx, BackupCard.tsx, PhotoAttachment.tsx, CLAUDE.md)
- [2026-12-11] 단기 개선 로드맵 TODO 정리·AdMob 보류
  (TODO.md)
- [2026-12-11] 역할별 서브에이전트 5종 등록: 기획·설계·개발·UI디자이너·QA테스터
  (.claude/agents/planner.md, architect.md, developer.md, ui-designer.md, qa-tester.md)
- [2026-12-06] 백업에 사진 포함(v2): 가로 최대 1080px·JPEG 0.7 압축 base64 저장, 복원 시 문서 폴더에 파일로 풀어 경로 갱신, 유실·용량 초과 사진은 건너뜀
  (backup-photos.ts, backup-storage.ts, daily-storage.ts, package.json)
- [2026-12-05] 데이터 백업: 불릿·사진경로·습관·기분을 JSON 백업으로 파일 내보내기/불러오기, Google 로그인 후 Drive appDataFolder에 백업 1개 덮어쓰기·복원 (통계 탭 하단 카드)
  (backup-storage.ts, google-drive.ts, BackupCard.tsx, StatsScreen.tsx, daily-storage.ts, habit-storage.ts, app.json, package.json)
- [2026-12-05] Android APK 빌드 설정: EAS preview(APK)/production(AAB) 프로필, 패키지명·앱 이름 '불렛 다이어리'·EAS 프로젝트 연결
  (eas.json, app.json)
- [2026-12-05] '회고' 탭 추가(오늘/해빗/회고/통계): 대표사진·기분 월간 캘린더, 전체 기간 검색·사진/기분 필터, 날짜 탭 시 오늘 화면 해당 날짜로 이동
  (_layout.tsx, review.tsx, ReviewScreen.tsx, ReviewCalendar.tsx, ReviewSearchBar.tsx, ReviewDayItem.tsx, review-days.ts, review-filter.ts, daily-storage.ts, date-key.ts, TodayScreen.tsx)
- [2026-12-05] 오늘 화면 날짜별 사진 1장 첨부: 기분 카드 아래 썸네일·추가/교체/삭제, 탭하면 전체 미리보기 (문서 폴더로 복사 저장)
  (PhotoAttachment.tsx, TodayScreen.tsx, daily-storage.ts, journal.ts, package.json)
- [2026-12-05] 해빗 스트릭 카드가 오늘 미체크 시 숨겨지던 버그 수정: 주차 달성·전체 기록이 있으면 표시
  (HabitScreen.tsx)
- [2026-12-05] 해빗 카드 그리드를 4주에서 선택 주차 1주(월~일) 한 줄로 축소, 부제 1주 기준 문구로 변경
  (HabitGrid.tsx, HabitScreen.tsx)
- [2026-12-05] 해빗 탭 주차별 이력: 주차 이동 바(이전/다음 주·N월 M주차 라벨·이번 주 복귀), 선택 주 기준 스트릭 요일 체크와 4주 그리드(선택 주 줄 강조) 연동
  (WeekNavigator.tsx, HabitGrid.tsx, HabitScreen.tsx, date-key.ts)
- [2026-12-05] 오늘 화면 키보드 가림 수정: KAV를 양 플랫폼 padding으로, 입력 포커스·키보드 표시 시 목록 끝으로 스크롤, 목록 드래그/버튼으로 키보드 내리기
  (BulletInput.tsx, TodayScreen.tsx)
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
- [2026-12-04] 웹 실행 오류 수정: react-native-web, react-dom, @expo/metro-runtime 설치로 `Unable to resolve "react-native-web"` 해결
  (package.json, pnpm-lock.yaml)
- [2026-12-04] 데일리 로그 UX 개선: 텍스트 탭 → 인라인 수정, 길게 누르기 → 삭제 확인, 미루기 복사본 추적(migratedCopyId, 되돌리면 미수정 복사본 삭제)
  (BulletItem.tsx, TodayScreen.tsx, journal.ts)
- [2026-12-04] 데일리 로그·하단 탭 네비게이션 구현: 불릿 기호 5단계 순환·내일로 미루기, 하단 할 일 입력창, Expo Router 하단 탭(오늘/해빗/통계), 해빗·통계 임시 화면, 진입점을 expo-router/entry로 변경
  (TodayScreen.tsx, DateHeader.tsx, BulletItem.tsx, BulletInput.tsx, daily-storage.ts, date-key.ts, bullet.ts, _layout.tsx, HabitScreen.tsx, StatsScreen.tsx, PlaceholderScreen.tsx)
- [2026-12-04] 초기 세팅: Expo(TypeScript) 프로젝트 구조(src/screens, components, types, storage, constants), 컬러 팔레트, 레이아웃 상수(여백, AdMob 배너 자리 60px)
  (colors.ts, layout.ts)

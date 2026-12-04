## [2026-12-04]
- **초기 세팅**: Expo(TypeScript) 프로젝트 구조(`src/screens`, `src/components`, `src/types`, `src/storage`, `src/constants`) 및 컬러 팔레트 생성
- **데일리 로그 구현**: `TodayScreen`, `DateHeader`, `BulletItem`, `daily-storage.ts` 생성 및 불릿 기호 5단계 순환·내일로 미루기 기능 구현
- **네비게이션**: Expo Router 하단 탭(오늘/해빗/통계) 구성 — `src/app/_layout.tsx`, 진입점을 `expo-router/entry`로 변경 (`index.ts`, `App.tsx`는 미사용)
- **임시 화면**: `HabitScreen`, `StatsScreen` (공통 `PlaceholderScreen` 사용)
- **컴포넌트 추가**: `BulletInput`(하단 할 일 입력창)
- **유틸/상수**: `storage/date-key.ts`(날짜 키·이동·표시), `constants/bullet.ts`(불릿 기호·순환), `constants/layout.ts`(여백, AdMob 배너 자리 60px)
- **타입**: `types/journal.ts`의 `BulletEntry`에 `migratedCopyId?` 추가 (미루기 복사본 추적, 되돌리면 미수정 복사본 삭제)
- **데일리 로그 UX**: 텍스트 탭 → 인라인 수정, 길게 누르기 → 삭제 확인
- **웹 실행 오류 수정**: `react-native-web`, `react-dom`, `@expo/metro-runtime` 설치 (`Unable to resolve "react-native-web"` 해결)

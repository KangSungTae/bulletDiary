## 프로젝트 개요

**이름**
- MY_BULLET_JOURNAL

**설명**
- 감성적인 종이 다이어리 컨셉의 오프라인 모바일 불릿저널 애플리케이션

**기술 스택**
- Framework: React Native (Expo SDK 최신 버전), TypeScript
- Navigation: Expo Router 또는 React Navigation (하단 탭: 오늘 / 해빗 / 통계)
- Local Storage: `@react-native-async-storage/async-storage` (별도 서버 없이 로컬 저장소만 사용)
- Icons: `@expo/vector-icons` (Lucide 또는 Feather 아이콘 위주)

**패키지 매니저**
- pnpm (npm/yarn 사용 금지)

## 디자인 시스템 (감성 종이 다이어리 컨셉)

실제 값은 `src/constants/colors.ts`가 기준이며, 색은 반드시 이 상수로만 사용한다(하드코딩 금지).

- 배경(Background): 따뜻한 크림 (`#F9F6F0`)
- 카드/입력창(Surface): 화이트 (`#FFFFFF`) + 얇은 테두리 (`#EDE7DD`)
- 기본 텍스트(Primary Text): 다크 코코아 (`#2E2620`)
- 보조 텍스트(Secondary Text): 웜 그레이 (`#6F665E`)
- 메인 포인트(Primary): 코코아 브라운 (`#85583F`), 연한 배경 `#F1E8DE`
- 보조 포인트: 세이지 (`#84A57B` / 연한 배경 `#EAF1E7`), 코랄 (`#E07A7A` / 연한 배경 `#FBE9E9`)
- 글씨·아이콘용 진한 포인트: `sageText #4E7548`, `coralText #B04A4A`, `taupeText #7A6351`, `weekendText #A35537`
- 여백과 타이포그래피: 넉넉한 여백(Padding 20px), 가독성 높은 줄간격, 미니멀한 아날로그 다이어리 감성

**접근성 규칙**
- 글씨는 배경 대비 4.5:1 이상(WCAG AA). 세이지·코랄 원색은 면/채우기에만 쓰고, 글씨·아이콘에는 `*Text` 색을 쓴다.
- 상태(완료·기분·습관 달성)는 색만으로 구분하지 않고 기호·아이콘·라벨을 함께 쓴다.
- 탭 가능한 요소에는 `accessibilityLabel`(필요 시 `accessibilityRole`·`accessibilityState`)을 단다.

## 핵심 기능 명세

- **데일리 로그 (Daily Log)**
  - 날짜별 할 일 및 메모 추가/수정/삭제
  - 불릿 기호 탭 순환 로직: `[할 일(•) -> 완료(X) -> 내일로 미루기(>) -> 중요(*) -> 메모(-)]` 순서로 탭할 때마다 상태 변경
  - '완료(X)' 상태일 때는 텍스트에 취소선(`strikethrough`)과 흐림 효과 적용
  - '내일로 미루기(>)' 선택 시 다음 날 날짜 데이터로 항목을 복사/이동하는 편의 기능 포함
- **해빗 트래커 (Habit Tracker)**
  - 사용자 커스텀 습관 추가/삭제 (예: 물 2L 마시기, 독서 30분)
  - 월간 캘린더 그리드 또는 GitHub 잔디(히트맵) 형태로 달성 여부 시각화 및 원터치 체크
- **무드 트래커 (Mood Tracker)**
  - 하루 1회 오늘의 기분을 5단계 감성 컬러/이모지로 기록하고 월간 흐름 확인

## 디렉터리 구조

```text
src/
  screens/     # 주요 화면 컴포넌트 (TodayScreen, HabitScreen, StatsScreen)
  components/  # 재사용 UI 컴포넌트 (BulletItem, DateHeader, HabitGrid, MoodSelector)
  types/       # TypeScript 인터페이스 및 타입 정의
  storage/     # AsyncStorage 데이터 CRUD 유틸리티 함수 분리
  constants/   # 색상 팔레트, 불릿 상태 상수 관리
```

- **유지보수 원칙**: 한 파일이 250줄을 넘지 않도록 컴포넌트를 작게 분리하고, 추후 Google AdMob 하단 배너 광고를 붙이기 쉽도록 모든 화면 하단에 충분한 여백(SafeArea 포함)을 확보할 것.

## 자주 쓰는 명령어

```bash
pnpm install          # 의존성 설치
pnpm start            # Expo 개발 서버 실행 (npx expo start)
pnpm android          # Android 에뮬레이터 실행
pnpm ios              # iOS 시뮬레이터 실행
pnpm lint             # ESLint 검사
pnpm typecheck        # TypeScript 타입 검사 (tsc --noEmit)
```

## 코드 스타일

- 들여쓰기 2칸, 세미콜론 사용, 작은따옴표 사용 (Prettier 설정 따름)
- 함수형 컴포넌트와 React Hooks만 사용 (클래스 컴포넌트 금지)
- `any` 타입 사용 금지 — 불가피하면 `unknown` 후 타입 좁히기
- import 경로는 별칭 사용: `@/...` (`tsconfig.json` paths 설정 준수)
- 파일명: 컴포넌트는 `PascalCase.tsx`, 그 외는 `kebab-case.ts`
- 주석은 "왜"를 설명할 때만 작성

## 작업 규칙

- 코드를 수정한 뒤에는 반드시 `pnpm typecheck`와 `pnpm lint`를 실행해 통과를 확인할 것
- 새 의존성(라이브러리) 설치 시 Expo 호환성을 위해 `npx expo install <패키지명>` 사용을 우선 고려하고 사용자에게 먼저 확인할 것
- 별도의 백엔드 서버나 외부 DB를 구축하지 않고 로컬 스토리지(`AsyncStorage`)만으로 모든 데이터가 유지되게 구현할 것
- 코드나 UI를 수정할 때마다 `TODO.md`의 완료 항목을 체크(`[x]`)하고, `CHANGELOG.md` 최상단에 `[날짜] 수정 요약 (변경 파일명)`을 1~2줄로 기록할 것.

## Git 규칙

- 브랜치명: `feature/<설명>`, `fix/<설명>`
- 커밋 메시지: Conventional Commits 형식 (`feat:`, `fix:`, `refactor:`, `docs:`, `test:`)
- 커밋 전 `pnpm typecheck` 통과 필수

## 주의 사항

- `.env` 파일은 절대 커밋하지 말 것
- Windows 환경에서는 스크립트 실행 시 PowerShell 대신 Git Bash 권장

## 클라우드 세션 (claude.ai/code · 모바일 앱)

- 세션 시작 시 `scripts/cloud-setup.sh`(SessionStart hook)가 `pnpm install`을 실행한다. 로컬에서는 `CLAUDE_CODE_REMOTE`가 없어 아무것도 하지 않는다.
- 클라우드에는 에뮬레이터·실기기가 없다. 검증은 `pnpm typecheck`로 하고, `expo start`·EAS 빌드·스토어 제출은 실행하지 않는다.
- 작업은 새 브랜치에서 하고 커밋·push 후 PR로 올린다. `main`·`dev`에 직접 push하지 않는다.

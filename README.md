<div align="center">

# 📓 불렛 다이어리 · bulletDiary

**한 사람을 위해 만든 불렛 저널 앱.**
할 일, 습관, 기분, 사진 한 장을 하루 한 페이지에 기록합니다.

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat-square&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-APK-3DDC84?style=flat-square&logo=android&logoColor=white)
![Built with Claude](https://img.shields.io/badge/Built%20with-Claude%20Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

</div>

---

## 왜 만들었나

시중 다이어리 앱은 기능이 많지만, 정작 쓰는 사람이 원하는 건 **"오늘 한 일을 빠르게 적고, 한 달 뒤에 다시 보는 것"** 이었습니다.
사용자가 딱 한 명이라 요구사항이 가장 선명했고, 그래서 기능을 고르는 기준도 단순했습니다. *그 사람이 매일 열어 볼까?*

## 기능

| 탭 | 무엇을 하나 |
| :--- | :--- |
| **오늘** | 불렛 기호(할 일·완료·미루기 등) 순환, 내일로 미루기, 인라인 수정, 기분 스티커 5단계, 사진 1장 첨부 |
| **해빗** | 주차별 습관 체크, 연속 달성(streak) 카드, 주차 이동 |
| **회고** | 대표 사진·기분 월간 캘린더, 전체 기간 검색, 사진/기분 필터 |
| **통계** | 월간 불렛 요약, 습관 달성률, 기분 분포 |

- **백업과 복원**: JSON 파일 내보내기/불러오기, Google Drive 앱 전용 폴더 백업 (사진은 압축해 함께 저장)
- **리마인더**: 매일 기록 알림, 오늘 이미 기록했으면 생략
- **접근성**: 보조 텍스트 대비 3.5:1 → 5.2:1 보정, 스크린리더 라벨
- **오프라인 우선**: 모든 데이터는 기기에 저장, 서버 없음

> 🎨 기분 스티커(`assets/moods/`)는 이 앱을 위해 직접 제작한 이미지입니다.

## AI 팀으로 만든 방법

이 앱은 Claude Code에 **역할별 서브에이전트 5명**을 두고 만들었습니다.

```
.claude/agents/
├─ planner.md      기획: 요구사항·우선순위
├─ architect.md    설계: 저장 구조·화면 흐름
├─ ui-designer.md  디자인: 팔레트·컴포넌트·접근성
├─ developer.md    개발: 구현
└─ qa-tester.md    검증: 엣지 케이스·회귀
```

- 시장 조사(국내외 경쟁 앱, 리텐션 UX, 수익화)는 [`research_notes/`](research_notes)와 [`reports/`](reports)에 남겼습니다.
- 변경마다 무엇을, 어느 파일에서 바꿨는지 [`CHANGELOG.md`](CHANGELOG.md)에 기록했습니다.

**만들면서 알게 된 것**
- 에이전트를 기획, 설계, 개발, 디자인, QA로 나눠 두니까 코드보다 "왜 이렇게 했는지"가 먼저 쌓였다. 다음 기능을 붙일 때 그 기록부터 읽게 된다.
- 만들다 보니 우선순위가 바뀌었다. 새 기능보다 기록이 날아가지 않게 하는 게(백업, 복원, 리마인더) 먼저였다.

## 실행

```bash
pnpm install
pnpm start          # Expo 개발 서버 (Expo Go 또는 에뮬레이터)
pnpm web            # 브라우저에서 실행
pnpm typecheck
eas build -p android --profile preview   # APK 빌드
```

## 구조

```
src/
├─ app/          Expo Router 탭 (오늘·해빗·회고·통계)
├─ screens/      화면 단위 로직
├─ components/   카드·입력·캘린더 등 UI 컴포넌트
├─ storage/      로컬 저장, 백업, Google Drive 연동
├─ utils/        날짜·통계 계산 등
└─ constants/    팔레트·레이아웃·불렛 기호
```

## 다음에 할 것

- [ ] 관대한 스트릭 (쉬는 날 인정, 성취 강조)
- [ ] 앱 잠금 (생체인증)
- [ ] 첫 실행 3단계 온보딩
- [ ] 수익화: 광고 대신 무료 + Pro 평생 구매 모델 검토

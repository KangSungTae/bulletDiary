/** 압박·비난 없이 다정하게. 날짜마다 순서대로 돌아가며 쓴다. */
export const REMINDER_MESSAGES: readonly { title: string; body: string }[] = [
  { title: '오늘 하루는 어땠나요?', body: '한 줄이면 충분해요. 오늘의 불릿을 남겨 볼까요?' },
  { title: '다이어리를 펼칠 시간', body: '오늘의 기분을 스티커 하나로 기록해 보세요.' },
  { title: '잠깐 쉬어 가요', body: '오늘 해낸 일 하나만 적어도 멋진 하루예요.' },
  { title: '내일의 나에게', body: '못다 한 일은 > 로 내일에 넘겨 두면 마음이 가벼워져요.' },
];

export const REMINDER_DEFAULT = { enabled: false, hour: 21, minute: 0 } as const;
/** 매번 앱을 열거나 닫을 때 다시 예약하므로, 오래 열지 않은 경우를 위해 넉넉히 잡는다. */
export const REMINDER_SCHEDULE_DAYS = 14;
export const REMINDER_CHANNEL_ID = 'daily-reminder';

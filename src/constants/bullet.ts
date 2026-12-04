import type { BulletStatus } from '@/types/journal';

export const BULLET_CYCLE: readonly BulletStatus[] = [
  'todo',
  'done',
  'migrated',
  'important',
  'note',
];

export const BULLET_SYMBOL: Record<BulletStatus, string> = {
  todo: '•',
  done: 'X',
  migrated: '>',
  important: '*',
  note: '-',
};

export const BULLET_LABEL: Record<BulletStatus, string> = {
  todo: '할 일',
  done: '완료',
  migrated: '내일로 미루기',
  important: '중요',
  note: '메모',
};

/** 카드에서 제목 아래 요약 줄에 보여 주는 안내 문구 */
export const BULLET_HINT: Record<BulletStatus, string> = {
  todo: '불릿을 탭해 상태를 바꿔요',
  done: '잘 해냈어요',
  migrated: '내일 할 일로 옮겼어요',
  important: '꼭 챙겨야 할 일',
  note: '메모',
};

export function getNextStatus(status: BulletStatus): BulletStatus {
  const index = BULLET_CYCLE.indexOf(status);
  return BULLET_CYCLE[(index + 1) % BULLET_CYCLE.length];
}

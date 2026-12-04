import { getEntries } from '@/storage/daily-storage';
import { addDays, getWeekKeys } from '@/storage/date-key';
import type { BulletEntry, DateKey } from '@/types/journal';

const MAX_STREAK_DAYS = 365;

export interface StreakProgress {
  streak: number;
  /** endKey가 속한 주(월~일)의 달성 여부 */
  week: boolean[];
}

/** 완료한 항목이 있고, 남은 할 일·중요 항목이 없으면 그날 목표를 끝낸 것으로 본다. */
export function isDayComplete(entries: BulletEntry[]): boolean {
  return (
    entries.some((e) => e.status === 'done') &&
    !entries.some((e) => e.status === 'todo' || e.status === 'important')
  );
}

export function countStreak(isDone: (key: DateKey) => boolean, endKey: DateKey): number {
  // 오늘 아직 체크하지 않았더라도 어제까지 이어진 기록은 끊긴 것으로 보지 않는다.
  let cursor = isDone(endKey) ? endKey : addDays(endKey, -1);
  let count = 0;
  while (count < MAX_STREAK_DAYS && isDone(cursor)) {
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export function getHabitProgress(checkedDates: Iterable<DateKey>, endKey: DateKey): StreakProgress {
  const done = new Set(checkedDates);
  return {
    streak: countStreak((key) => done.has(key), endKey),
    week: getWeekKeys(endKey).map((key) => key <= endKey && done.has(key)),
  };
}

export async function getDailyProgress(endKey: DateKey): Promise<StreakProgress> {
  const weekKeys = getWeekKeys(endKey);
  const week = await Promise.all(
    weekKeys.map(async (key) => key <= endKey && isDayComplete(await getEntries(key))),
  );

  let streak = 0;
  let cursor = endKey;
  while (streak < MAX_STREAK_DAYS && isDayComplete(await getEntries(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return { streak, week };
}

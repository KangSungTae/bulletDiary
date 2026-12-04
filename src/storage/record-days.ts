import { getEntries } from '@/storage/daily-storage';
import { getMoods } from '@/storage/habit-storage';
import type { DateKey } from '@/types/journal';

/** 주어진 날짜들 중 할 일/메모나 기분이 하나라도 기록된 날짜 */
export async function getRecordedDays(keys: DateKey[]): Promise<Set<DateKey>> {
  const [entryLists, moods] = await Promise.all([Promise.all(keys.map(getEntries)), getMoods()]);
  return new Set(keys.filter((key, i) => entryLists[i].length > 0 || moods[key] !== undefined));
}

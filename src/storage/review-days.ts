import { getAllDailyRecords } from '@/storage/daily-storage';
import { getMoods } from '@/storage/habit-storage';
import type { BulletEntry, DateKey, MoodLevel } from '@/types/journal';

export interface ReviewDay {
  date: DateKey;
  entries: BulletEntry[];
  mood?: MoodLevel;
  photoUri?: string;
}

/** 불릿·기분·사진 중 하나라도 남은 날을 날짜별로 합쳐 회고 탭에 넘긴다. */
export async function loadReviewDays(): Promise<Record<DateKey, ReviewDay>> {
  const [{ entries, photos }, moods] = await Promise.all([getAllDailyRecords(), getMoods()]);
  const days: Record<DateKey, ReviewDay> = {};
  const ensure = (date: DateKey): ReviewDay => (days[date] ??= { date, entries: [] });

  for (const [date, list] of Object.entries(entries)) ensure(date).entries = list;
  for (const [date, uri] of Object.entries(photos)) ensure(date).photoUri = uri;
  for (const [date, mood] of Object.entries(moods)) ensure(date).mood = mood.level;
  return days;
}

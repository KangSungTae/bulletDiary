import type { ReviewDay } from '@/storage/review-days';
import type { DateKey, MoodLevel } from '@/types/journal';

export interface ReviewFilter {
  query: string;
  mood: MoodLevel | null;
  photoOnly: boolean;
}

export const EMPTY_FILTER: ReviewFilter = { query: '', mood: null, photoOnly: false };

export function isFilterActive(filter: ReviewFilter): boolean {
  return filter.query.trim() !== '' || filter.mood !== null || filter.photoOnly;
}

export function matchesFilter(day: ReviewDay, filter: ReviewFilter): boolean {
  if (filter.mood !== null && day.mood !== filter.mood) return false;
  if (filter.photoOnly && !day.photoUri) return false;
  const q = filter.query.trim().toLowerCase();
  return q === '' || day.entries.some((e) => e.text.toLowerCase().includes(q));
}

/** 조건에 맞는 날을 최근 날짜부터 정렬해 돌려준다. */
export function filterDays(days: Record<DateKey, ReviewDay>, filter: ReviewFilter): ReviewDay[] {
  return Object.values(days)
    .filter((day) => matchesFilter(day, filter))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

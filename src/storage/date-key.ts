import type { DateKey } from '@/types/journal';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

const pad = (n: number): string => String(n).padStart(2, '0');

export function toDateKey(date: Date): DateKey {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// new Date('YYYY-MM-DD')는 UTC로 해석되어 시간대에 따라 하루가 밀리므로 직접 파싱한다.
export function fromDateKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function isDateKey(value: unknown): value is DateKey {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function todayKey(): DateKey {
  return toDateKey(new Date());
}

export function addDays(key: DateKey, days: number): DateKey {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** 주어진 날짜가 속한 주의 월요일~일요일 7일 */
export function getWeekKeys(key: DateKey): DateKey[] {
  // getDay()는 일요일이 0이므로 월요일 기준 오프셋으로 바꾼다.
  const offset = (fromDateKey(key).getDay() + 6) % 7;
  const monday = addDays(key, -offset);
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatMonthLabel(key: DateKey): string {
  const date = fromDateKey(key);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
}

export function formatDateLabel(key: DateKey): string {
  const date = fromDateKey(key);
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAYS[date.getDay()]})`;
}

/** 주의 월요일 키로 'N월 M주차' 라벨을 만든다. */
export function formatWeekLabel(monday: DateKey): string {
  // 월을 걸친 주는 목요일이 속한 달의 주차로 본다 (ISO 주차와 같은 기준).
  const thursday = fromDateKey(addDays(monday, 3));
  return `${thursday.getMonth() + 1}월 ${Math.ceil(thursday.getDate() / 7)}주차`;
}

export function formatWeekRange(monday: DateKey): string {
  const start = fromDateKey(monday);
  const end = fromDateKey(addDays(monday, 6));
  return `${start.getMonth() + 1}.${start.getDate()} – ${end.getMonth() + 1}.${end.getDate()}`;
}

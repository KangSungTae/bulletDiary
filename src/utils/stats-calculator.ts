import { MOOD_OPTIONS } from '@/constants/mood';
import { getEntries } from '@/storage/daily-storage';
import { toDateKey, todayKey } from '@/storage/date-key';
import { getHabitChecks, getHabits, getMoods } from '@/storage/habit-storage';
import type { BulletEntry, DateKey, Habit, HabitChecks, MoodEntry, MoodLevel } from '@/types/journal';

/** YYYY-MM 형식의 월 키 */
export type MonthKey = string;

export interface BulletSummary {
  total: number;
  done: number;
  migrated: number;
  /** 메모(-)는 할 일이 아니므로 완료율 분모에서 제외한다. */
  completionRate: number;
}

export interface HabitStat {
  habit: Habit;
  achievedDays: number;
  trackableDays: number;
  rate: number;
}

export interface MoodDistribution {
  counts: Record<MoodLevel, number>;
  totalDays: number;
  topLevel: MoodLevel | null;
}

export interface MonthlyStats {
  monthKey: MonthKey;
  bullets: BulletSummary;
  habits: HabitStat[];
  moods: MoodDistribution;
  isEmpty: boolean;
}

export interface MonthlyStatsInput {
  monthKey: MonthKey;
  /** 비교 기준이 되는 오늘 날짜 — 테스트에서 고정할 수 있도록 주입받는다. */
  today: DateKey;
  entries: BulletEntry[];
  habits: Habit[];
  checks: HabitChecks;
  moods: Record<DateKey, MoodEntry>;
}

/* ---------- 월 키 유틸 ---------- */

const pad = (n: number): string => String(n).padStart(2, '0');

export function toMonthKey(dateKey: DateKey): MonthKey {
  return dateKey.slice(0, 7);
}

export function currentMonthKey(): MonthKey {
  return toMonthKey(todayKey());
}

export function addMonths(monthKey: MonthKey, months: number): MonthKey {
  const [y, m] = monthKey.split('-').map(Number);
  const date = new Date(y, m - 1 + months, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

export function formatMonthLabel(monthKey: MonthKey): string {
  const [y, m] = monthKey.split('-').map(Number);
  return `${y}년 ${m}월`;
}

export function getMonthDateKeys(monthKey: MonthKey): DateKey[] {
  const [y, m] = monthKey.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => `${monthKey}-${pad(i + 1)}`);
}

const percent = (part: number, whole: number): number =>
  whole === 0 ? 0 : Math.round((part / whole) * 100);

/* ---------- 순수 계산 함수 ---------- */

export function summarizeBullets(entries: BulletEntry[]): BulletSummary {
  const done = entries.filter((e) => e.status === 'done').length;
  const migrated = entries.filter((e) => e.status === 'migrated').length;
  const tasks = entries.filter((e) => e.status !== 'note').length;
  return { total: entries.length, done, migrated, completionRate: percent(done, tasks) };
}

/**
 * 달성률 분모는 '기록할 수 있었던 날'만 센다.
 * 이번 달은 오늘까지, 습관은 만든 날부터 계산해야 중간에 추가한 습관이 부당하게 낮게 나오지 않는다.
 */
export function calculateHabitStats(
  monthKey: MonthKey,
  today: DateKey,
  habits: Habit[],
  checks: HabitChecks,
): HabitStat[] {
  const monthDays = getMonthDateKeys(monthKey);
  return habits
    .map((habit) => {
      const createdKey = toDateKey(new Date(habit.createdAt));
      const checked = new Set(checks[habit.id] ?? []);
      const achievedDays = monthDays.filter((d) => checked.has(d)).length;
      const trackableDays = monthDays.filter(
        (d) => d <= today && d >= createdKey,
      ).length;
      // 만든 날 이전에 체크된 기록이 있어도 100%를 넘지 않게 분모를 보정한다.
      const denominator = Math.max(trackableDays, achievedDays);
      return { habit, achievedDays, trackableDays: denominator, rate: percent(achievedDays, denominator) };
    })
    .filter((stat) => stat.trackableDays > 0);
}

export function calculateMoodDistribution(
  monthKey: MonthKey,
  moods: Record<DateKey, MoodEntry>,
): MoodDistribution {
  const counts: Record<MoodLevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const entry of Object.values(moods)) {
    if (toMonthKey(entry.date) === monthKey) counts[entry.level] += 1;
  }
  const totalDays = MOOD_OPTIONS.reduce((sum, o) => sum + counts[o.level], 0);
  // 동률이면 더 긍정적인 기분을 대표로 보여 준다.
  let topLevel: MoodLevel | null = null;
  for (const { level } of MOOD_OPTIONS) {
    if (counts[level] > 0 && (topLevel === null || counts[level] >= counts[topLevel])) {
      topLevel = level;
    }
  }
  return { counts, totalDays, topLevel };
}

export function calculateMonthlyStats(input: MonthlyStatsInput): MonthlyStats {
  const { monthKey, today, entries, habits, checks, moods } = input;
  const monthEntries = entries.filter((e) => toMonthKey(e.date) === monthKey);
  const bullets = summarizeBullets(monthEntries);
  const habitStats = calculateHabitStats(monthKey, today, habits, checks);
  const moodDist = calculateMoodDistribution(monthKey, moods);
  const hasHabitChecks = habitStats.some((s) => s.achievedDays > 0);
  return {
    monthKey,
    bullets,
    habits: habitStats,
    moods: moodDist,
    isEmpty: bullets.total === 0 && !hasHabitChecks && moodDist.totalDays === 0,
  };
}

/* ---------- 저장소 연결 ---------- */

export async function loadMonthlyStats(monthKey: MonthKey): Promise<MonthlyStats> {
  const [dailyLists, habits, checks, moods] = await Promise.all([
    Promise.all(getMonthDateKeys(monthKey).map(getEntries)),
    getHabits(),
    getHabitChecks(),
    getMoods(),
  ]);
  return calculateMonthlyStats({
    monthKey,
    today: todayKey(),
    entries: dailyLists.flat(),
    habits,
    checks,
    moods,
  });
}

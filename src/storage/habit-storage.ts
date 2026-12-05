import AsyncStorage from '@react-native-async-storage/async-storage';

import type { DateKey, Habit, HabitChecks, MoodEntry, MoodLevel } from '@/types/journal';

const HABITS_KEY = '@bujo/habits';
const CHECKS_KEY = '@bujo/habit-checks';
const MOOD_KEY = '@bujo/moods';

async function readJson(key: string): Promise<unknown> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

function isHabit(value: unknown): value is Habit {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.createdAt === 'number' &&
    (value.color === undefined || typeof value.color === 'string')
  );
}

export function isMoodLevel(value: unknown): value is MoodLevel {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5;
}

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ---------- 습관 목록 ---------- */

export async function getHabits(): Promise<Habit[]> {
  const parsed = await readJson(HABITS_KEY);
  return Array.isArray(parsed) ? parsed.filter(isHabit) : [];
}

export async function addHabit(name: string): Promise<Habit[]> {
  const habits = await getHabits();
  const next = [...habits, { id: createId(), name, createdAt: Date.now() }];
  await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(next));
  return next;
}

export async function deleteHabit(id: string): Promise<Habit[]> {
  const habits = await getHabits();
  const next = habits.filter((h) => h.id !== id);
  await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(next));
  // 삭제된 습관의 달성 기록이 저장소에 고아로 남지 않도록 함께 지운다.
  const checks = await getHabitChecks();
  delete checks[id];
  await AsyncStorage.setItem(CHECKS_KEY, JSON.stringify(checks));
  return next;
}

/* ---------- 습관 달성 기록 ---------- */

export async function getHabitChecks(): Promise<HabitChecks> {
  const parsed = await readJson(CHECKS_KEY);
  if (!isRecord(parsed)) return {};
  const result: HabitChecks = {};
  for (const [id, dates] of Object.entries(parsed)) {
    if (Array.isArray(dates)) {
      result[id] = dates.filter((d): d is DateKey => typeof d === 'string');
    }
  }
  return result;
}

export async function toggleHabitCheck(habitId: string, dateKey: DateKey): Promise<HabitChecks> {
  const checks = await getHabitChecks();
  const dates = checks[habitId] ?? [];
  checks[habitId] = dates.includes(dateKey)
    ? dates.filter((d) => d !== dateKey)
    : [...dates, dateKey];
  await AsyncStorage.setItem(CHECKS_KEY, JSON.stringify(checks));
  return checks;
}

/* ---------- 무드 기록 ---------- */

export async function getMoods(): Promise<Record<DateKey, MoodEntry>> {
  const parsed = await readJson(MOOD_KEY);
  if (!isRecord(parsed)) return {};
  const result: Record<DateKey, MoodEntry> = {};
  for (const [date, entry] of Object.entries(parsed)) {
    if (isRecord(entry) && isMoodLevel(entry.level) && typeof entry.updatedAt === 'number') {
      result[date] = { date, level: entry.level, updatedAt: entry.updatedAt };
    }
  }
  return result;
}

export async function getMood(dateKey: DateKey): Promise<MoodLevel | null> {
  const moods = await getMoods();
  return moods[dateKey]?.level ?? null;
}

/** 같은 단계를 다시 고르면 기록을 지워 선택을 취소할 수 있게 한다. */
export async function setMood(dateKey: DateKey, level: MoodLevel | null): Promise<MoodLevel | null> {
  const moods = await getMoods();
  if (level === null) {
    delete moods[dateKey];
  } else {
    moods[dateKey] = { date: dateKey, level, updatedAt: Date.now() };
  }
  await AsyncStorage.setItem(MOOD_KEY, JSON.stringify(moods));
  return level;
}

/* ---------- 백업 ---------- */

export interface HabitBackup {
  habits: Habit[];
  checks: HabitChecks;
  moods: Record<DateKey, MoodEntry>;
}

export async function getHabitBackup(): Promise<HabitBackup> {
  const [habits, checks, moods] = await Promise.all([getHabits(), getHabitChecks(), getMoods()]);
  return { habits, checks, moods };
}

/** 백업 복원: 습관·달성 기록·무드를 백업 내용으로 통째로 교체한다. 세부 항목은 읽을 때 다시 검증된다. */
export async function replaceHabitBackup(data: HabitBackup): Promise<void> {
  const habits = Array.isArray(data.habits) ? data.habits.filter(isHabit) : [];
  await AsyncStorage.multiSet([
    [HABITS_KEY, JSON.stringify(habits)],
    [CHECKS_KEY, JSON.stringify(isRecord(data.checks) ? data.checks : {})],
    [MOOD_KEY, JSON.stringify(isRecord(data.moods) ? data.moods : {})],
  ]);
}

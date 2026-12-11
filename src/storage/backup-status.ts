import AsyncStorage from '@react-native-async-storage/async-storage';

import { getMoods } from '@/storage/habit-storage';

const LAST_BACKUP_KEY = '@bujo/backup/last-at';
const SNOOZE_KEY = '@bujo/backup/reminder-snooze-until';
const DAILY_KEY_PREFIX = '@bujo/daily/';

const DAY_MS = 24 * 60 * 60 * 1000;
/** 마지막 백업 후 이 기간이 지나면 안내한다. */
export const BACKUP_STALE_DAYS = 14;
/** 백업이 한 번도 없을 때는 이만큼 기록이 쌓여야 안내한다(첫날부터 재촉하지 않도록). */
const MIN_RECORDED_DAYS_WITHOUT_BACKUP = 7;

async function readTimestamp(key: string): Promise<number | null> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function getLastBackupAt(): Promise<number | null> {
  return readTimestamp(LAST_BACKUP_KEY);
}

/** 복원 직후에도 호출한다: 기기 데이터가 백업과 같아졌으므로 그 시점에는 백업된 상태다. */
export async function markBackedUp(at: number = Date.now()): Promise<void> {
  await AsyncStorage.setItem(LAST_BACKUP_KEY, String(at));
}

export async function snoozeBackupReminder(days: number): Promise<void> {
  await AsyncStorage.setItem(SNOOZE_KEY, String(Date.now() + days * DAY_MS));
}

export function daysSince(timestamp: number, now: number = Date.now()): number {
  return Math.floor((now - timestamp) / DAY_MS);
}

async function countRecordedDays(): Promise<number> {
  const [keys, moods] = await Promise.all([AsyncStorage.getAllKeys(), getMoods()]);
  const days = new Set(Object.keys(moods));
  keys.forEach((k) => {
    if (k.startsWith(DAILY_KEY_PREFIX)) days.add(k.slice(DAILY_KEY_PREFIX.length));
  });
  return days.size;
}

export type BackupReminder =
  | { kind: 'never'; recordedDays: number }
  | { kind: 'stale'; days: number };

/** 안내가 필요 없으면 null */
export async function getBackupReminder(now: number = Date.now()): Promise<BackupReminder | null> {
  const [lastAt, snoozeUntil] = await Promise.all([getLastBackupAt(), readTimestamp(SNOOZE_KEY)]);
  if (snoozeUntil !== null && now < snoozeUntil) return null;

  if (lastAt === null) {
    const recordedDays = await countRecordedDays();
    return recordedDays >= MIN_RECORDED_DAYS_WITHOUT_BACKUP ? { kind: 'never', recordedDays } : null;
  }
  const days = daysSince(lastAt, now);
  return days >= BACKUP_STALE_DAYS ? { kind: 'stale', days } : null;
}

import AsyncStorage from '@react-native-async-storage/async-storage';

import { BULLET_CYCLE, getNextStatus } from '@/constants/bullet';
import { addDays } from '@/storage/date-key';
import type { BulletEntry, BulletStatus, DateKey } from '@/types/journal';

const KEY_PREFIX = '@bujo/daily/';

const storageKey = (dateKey: DateKey): string => `${KEY_PREFIX}${dateKey}`;

function isBulletStatus(value: unknown): value is BulletStatus {
  return typeof value === 'string' && (BULLET_CYCLE as readonly string[]).includes(value);
}

function isBulletEntry(value: unknown): value is BulletEntry {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.date === 'string' &&
    typeof v.text === 'string' &&
    typeof v.createdAt === 'number' &&
    typeof v.updatedAt === 'number' &&
    isBulletStatus(v.status) &&
    (v.migratedCopyId === undefined || typeof v.migratedCopyId === 'string')
  );
}

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEntry(date: DateKey, text: string, status: BulletStatus): BulletEntry {
  const now = Date.now();
  return { id: createId(), date, text, status, createdAt: now, updatedAt: now };
}

export async function getEntries(dateKey: DateKey): Promise<BulletEntry[]> {
  const raw = await AsyncStorage.getItem(storageKey(dateKey));
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isBulletEntry) : [];
  } catch {
    return [];
  }
}

async function saveEntries(dateKey: DateKey, entries: BulletEntry[]): Promise<void> {
  if (entries.length === 0) {
    await AsyncStorage.removeItem(storageKey(dateKey));
    return;
  }
  await AsyncStorage.setItem(storageKey(dateKey), JSON.stringify(entries));
}

export async function addEntry(
  dateKey: DateKey,
  text: string,
  status: BulletStatus = 'todo',
): Promise<BulletEntry[]> {
  const entries = await getEntries(dateKey);
  const next = [...entries, createEntry(dateKey, text, status)];
  await saveEntries(dateKey, next);
  return next;
}

export async function updateEntry(
  dateKey: DateKey,
  id: string,
  patch: Partial<Pick<BulletEntry, 'text' | 'status'>>,
): Promise<BulletEntry[]> {
  const entries = await getEntries(dateKey);
  const next = entries.map((e) =>
    e.id === id ? { ...e, ...patch, updatedAt: Date.now() } : e,
  );
  await saveEntries(dateKey, next);
  return next;
}

export async function deleteEntry(dateKey: DateKey, id: string): Promise<BulletEntry[]> {
  const entries = await getEntries(dateKey);
  const next = entries.filter((e) => e.id !== id);
  await saveEntries(dateKey, next);
  return next;
}

/**
 * 불릿 상태를 다음 단계로 순환시킨다.
 * '내일로 미루기'가 되면 다음 날에 할 일 복사본을 만들고,
 * 그 상태를 벗어나면 아직 손대지 않은 복사본만 정리해 중복을 막는다.
 */
export async function cycleEntryStatus(dateKey: DateKey, id: string): Promise<BulletEntry[]> {
  const entries = await getEntries(dateKey);
  const target = entries.find((e) => e.id === id);
  if (!target) return entries;

  const nextStatus = getNextStatus(target.status);
  const nextDayKey = addDays(dateKey, 1);
  let migratedCopyId = target.migratedCopyId;

  if (nextStatus === 'migrated') {
    const copy = createEntry(nextDayKey, target.text, 'todo');
    const nextDayEntries = await getEntries(nextDayKey);
    await saveEntries(nextDayKey, [...nextDayEntries, copy]);
    migratedCopyId = copy.id;
  } else if (target.status === 'migrated' && migratedCopyId) {
    const nextDayEntries = await getEntries(nextDayKey);
    const copy = nextDayEntries.find((e) => e.id === migratedCopyId);
    if (copy && copy.status === 'todo' && copy.text === target.text) {
      await saveEntries(
        nextDayKey,
        nextDayEntries.filter((e) => e.id !== migratedCopyId),
      );
    }
    migratedCopyId = undefined;
  }

  const next = entries.map((e) =>
    e.id === id ? { ...e, status: nextStatus, migratedCopyId, updatedAt: Date.now() } : e,
  );
  await saveEntries(dateKey, next);
  return next;
}

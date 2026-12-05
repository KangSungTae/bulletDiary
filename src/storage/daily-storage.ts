import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';

import { BULLET_CYCLE, getNextStatus } from '@/constants/bullet';
import { addDays } from '@/storage/date-key';
import type { BulletEntry, BulletStatus, DailyLog, DateKey } from '@/types/journal';

const KEY_PREFIX = '@bujo/daily/';
const PHOTO_KEY_PREFIX = '@bujo/photo/';

const storageKey = (dateKey: DateKey): string => `${KEY_PREFIX}${dateKey}`;
const photoKey = (dateKey: DateKey): string => `${PHOTO_KEY_PREFIX}${dateKey}`;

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

function parseEntries(raw: string | null): BulletEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isBulletEntry) : [];
  } catch {
    return [];
  }
}

export async function getEntries(dateKey: DateKey): Promise<BulletEntry[]> {
  return parseEntries(await AsyncStorage.getItem(storageKey(dateKey)));
}

export interface AllDailyRecords {
  entries: Record<DateKey, BulletEntry[]>;
  photos: Record<DateKey, string>;
}

/** 회고 탭의 전체 기간 검색을 위해 저장된 모든 날짜의 불릿·사진을 한 번에 읽는다. */
export async function getAllDailyRecords(): Promise<AllDailyRecords> {
  const keys = (await AsyncStorage.getAllKeys()).filter(
    (k) => k.startsWith(KEY_PREFIX) || k.startsWith(PHOTO_KEY_PREFIX),
  );
  const pairs = await AsyncStorage.multiGet(keys);
  const result: AllDailyRecords = { entries: {}, photos: {} };
  for (const [key, value] of pairs) {
    if (key.startsWith(KEY_PREFIX)) {
      const entries = parseEntries(value);
      if (entries.length > 0) result.entries[key.slice(KEY_PREFIX.length)] = entries;
    } else if (value) {
      result.photos[key.slice(PHOTO_KEY_PREFIX.length)] = value;
    }
  }
  return result;
}

function photoFileExists(uri: string): boolean {
  try {
    return new File(uri).exists;
  } catch {
    return false;
  }
}

/**
 * 백업 복원: 날짜별 불릿을 백업 내용으로 통째로 교체한다.
 * 사진은 파일이 실제로 있는 경로만 연결하고(백업에서 풀어낸 파일 포함),
 * 백업에 없는 날짜의 현재 사진은 지우지 않고 그대로 둔다.
 */
export async function replaceAllDailyRecords(records: AllDailyRecords): Promise<void> {
  const oldKeys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(KEY_PREFIX));
  await AsyncStorage.multiRemove(oldKeys);

  const pairs: [string, string][] = [];
  for (const [dateKey, entries] of Object.entries(records.entries)) {
    const valid = Array.isArray(entries) ? entries.filter(isBulletEntry) : [];
    if (valid.length > 0) pairs.push([storageKey(dateKey), JSON.stringify(valid)]);
  }
  const replacedFiles: string[] = [];
  for (const [dateKey, uri] of Object.entries(records.photos)) {
    if (typeof uri !== 'string' || !photoFileExists(uri)) continue;
    const previous = await AsyncStorage.getItem(photoKey(dateKey));
    if (previous && previous !== uri) replacedFiles.push(previous);
    pairs.push([photoKey(dateKey), uri]);
  }
  if (pairs.length > 0) await AsyncStorage.multiSet(pairs);
  // 새 경로를 저장한 뒤에 지워야 중간 실패 시에도 기존 사진이 남는다.
  replacedFiles.forEach(deletePhotoFile);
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

export async function getPhotoUri(dateKey: DateKey): Promise<DailyLog['photoUri']> {
  const uri = await AsyncStorage.getItem(photoKey(dateKey));
  return uri ?? undefined;
}

function deletePhotoFile(uri: string): void {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // 파일이 이미 지워졌어도 기록 정리는 계속 진행한다.
  }
}

/**
 * 사진 선택기가 주는 URI는 OS가 비울 수 있는 캐시 경로라서
 * 앱 문서 폴더로 복사한 경로를 저장하고, 교체·삭제 시 이전 파일을 정리한다.
 */
export async function setPhoto(
  dateKey: DateKey,
  sourceUri: string | null,
): Promise<DailyLog['photoUri']> {
  const previous = await getPhotoUri(dateKey);

  let nextUri: string | undefined;
  if (sourceUri) {
    const dir = new Directory(Paths.document, 'photos');
    dir.create({ idempotent: true, intermediates: true });
    const ext = sourceUri.split('?')[0].split('.').pop() || 'jpg';
    const dest = new File(dir, `${dateKey}-${Date.now().toString(36)}.${ext}`);
    await new File(sourceUri).copy(dest);
    nextUri = dest.uri;
    await AsyncStorage.setItem(photoKey(dateKey), nextUri);
  } else {
    await AsyncStorage.removeItem(photoKey(dateKey));
  }

  if (previous) deletePhotoFile(previous);
  return nextUri;
}

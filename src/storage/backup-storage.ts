import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import {
  getAllDailyRecords,
  replaceAllDailyRecords,
  type AllDailyRecords,
} from '@/storage/daily-storage';
import { packPhotos, unpackPhotos } from '@/storage/backup-photos';
import { markBackedUp } from '@/storage/backup-status';
import { toDateKey } from '@/storage/date-key';
import { downloadDriveBackup, uploadDriveBackup } from '@/storage/google-drive';
import { getHabitBackup, replaceHabitBackup, type HabitBackup } from '@/storage/habit-storage';

const BACKUP_FORMAT = 'my-bullet-journal-backup';
/** v2부터 사진 원본(압축 JPEG base64)을 photoData에 담는다. v1은 경로만 있다. */
const BACKUP_VERSION = 2;

export interface JournalBackup {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: number;
  daily: AllDailyRecords;
  habit: HabitBackup;
  photoData?: Record<string, string>;
  /** 파일 유실·압축 실패·용량 상한으로 빠진 사진 수 */
  skippedPhotos?: number;
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/* ---------- 백업 객체 생성 · 검증 · 복원 ---------- */

export async function createBackup(): Promise<JournalBackup> {
  const [daily, habit] = await Promise.all([getAllDailyRecords(), getHabitBackup()]);
  const { data: photoData, skipped } = await packPhotos(daily.photos);
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: Date.now(),
    daily,
    habit,
    photoData,
    skippedPhotos: skipped,
  };
}

/** 다른 앱의 JSON이나 미래 버전 파일로 로컬 데이터를 덮어쓰지 않도록 최상위 구조를 먼저 확인한다. */
export function parseBackup(raw: string): JournalBackup {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('백업 파일을 읽을 수 없습니다. JSON 형식이 아닙니다.');
  }
  if (!isRecord(parsed) || parsed.format !== BACKUP_FORMAT) {
    throw new Error('불렛 다이어리 백업 파일이 아닙니다.');
  }
  if (typeof parsed.version !== 'number' || parsed.version > BACKUP_VERSION) {
    throw new Error('더 최신 버전 앱에서 만든 백업입니다. 앱을 업데이트해 주세요.');
  }
  const { daily, habit } = parsed;
  if (
    !isRecord(daily) ||
    !isRecord(daily.entries) ||
    !isRecord(daily.photos) ||
    !isRecord(habit) ||
    !Array.isArray(habit.habits) ||
    (parsed.photoData !== undefined && !isRecord(parsed.photoData))
  ) {
    throw new Error('백업 파일의 데이터 구조가 올바르지 않습니다.');
  }
  return parsed as unknown as JournalBackup;
}

export async function restoreBackup(backup: JournalBackup): Promise<void> {
  const restoredPhotos = backup.photoData ? await unpackPhotos(backup.photoData) : {};
  await replaceAllDailyRecords({
    ...backup.daily,
    photos: { ...backup.daily.photos, ...restoredPhotos },
  });
  await replaceHabitBackup(backup.habit);
  await markBackedUp();
}

export function summarizeBackup(backup: JournalBackup): string {
  const days = Object.keys(backup.daily.entries).length;
  const habits = backup.habit.habits.length;
  const photos = Object.keys(backup.photoData ?? {}).length;
  const when = new Date(backup.exportedAt).toLocaleString('ko-KR');
  const skipped = backup.skippedPhotos ? ` (${backup.skippedPhotos}장 제외)` : '';
  return `${when} 백업 · 기록 ${days}일 · 습관 ${habits}개 · 사진 ${photos}장${skipped}`;
}

/* ---------- 로컬 파일 ---------- */

/** 캐시 폴더에 JSON 파일을 만든 뒤 공유 시트로 넘겨 사용자가 저장 위치를 고르게 한다. */
export async function exportBackupFile(): Promise<void> {
  if (!(await Sharing.isAvailableAsync())) {
    throw new Error('이 기기에서는 파일 공유를 사용할 수 없습니다.');
  }
  const backup = await createBackup();
  const file = new File(Paths.cache, `bullet-journal-backup-${toDateKey(new Date())}.json`);
  if (file.exists) file.delete();
  file.create();
  await file.write(JSON.stringify(backup));
  await Sharing.shareAsync(file.uri, {
    mimeType: 'application/json',
    dialogTitle: '백업 파일 저장',
    UTI: 'public.json',
  });
  // 공유 시트는 사용자가 저장했는지 알려 주지 않아, 시트를 연 것을 백업한 것으로 본다.
  await markBackedUp(backup.exportedAt);
}

/** 사용자가 고른 백업 파일을 읽어 검증만 하고, 실제 복원은 확인 후 restoreBackup으로 한다. */
export async function pickBackupFile(): Promise<JournalBackup | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: ['application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
  });
  if (result.canceled || result.assets.length === 0) return null;
  const raw = await new File(result.assets[0].uri).text();
  return parseBackup(raw);
}

/* ---------- Google Drive (appDataFolder) ---------- */

export async function uploadBackupToDrive(): Promise<JournalBackup> {
  const backup = await createBackup();
  await uploadDriveBackup(JSON.stringify(backup));
  await markBackedUp(backup.exportedAt);
  return backup;
}

/** Drive에 백업이 없으면 null. 복원은 확인 후 restoreBackup으로 한다. */
export async function fetchBackupFromDrive(): Promise<JournalBackup | null> {
  const raw = await downloadDriveBackup();
  return raw === null ? null : parseBackup(raw);
}

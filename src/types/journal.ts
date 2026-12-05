/** YYYY-MM-DD 형식의 로컬 날짜 문자열 */
export type DateKey = string;

/** 탭할 때마다 todo → done → migrated → important → note 순으로 순환 */
export type BulletStatus = 'todo' | 'done' | 'migrated' | 'important' | 'note';

export interface BulletEntry {
  id: string;
  date: DateKey;
  text: string;
  status: BulletStatus;
  createdAt: number;
  updatedAt: number;
  /** '내일로 미루기'로 다음 날에 생성된 복사본의 id */
  migratedCopyId?: string;
}

export interface DailyLog {
  date: DateKey;
  entries: BulletEntry[];
  /** 그날 첨부한 사진 1장 (앱 문서 폴더로 복사된 로컬 파일 URI) */
  photoUri?: string;
}

export interface Habit {
  id: string;
  name: string;
  color?: string;
  createdAt: number;
}

/** 해빗 ID별로 달성한 날짜 목록 */
export type HabitChecks = Record<Habit['id'], DateKey[]>;

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  date: DateKey;
  level: MoodLevel;
  updatedAt: number;
}

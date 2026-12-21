import type { User } from '@react-native-google-signin/google-signin';

type SignInModule = typeof import('@react-native-google-signin/google-signin');

/** 앱 전용 숨김 폴더만 접근하는 최소 권한이라 사용자의 일반 드라이브 파일은 보이지 않는다. */
const DRIVE_APPDATA_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const BACKUP_FILE_NAME = 'bullet-journal-backup.json';
const DRIVE_API = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3/files';

export class DriveCancelledError extends Error {
  constructor() {
    super('Google 로그인이 취소되었습니다.');
  }
}

let signInModule: SignInModule | null = null;

/**
 * 네이티브 모듈이 없는 Expo Go·웹에서는 import만으로 앱이 죽으므로,
 * Drive 기능을 실제로 쓸 때 불러오고 실패하면 안내 메시지로 바꾼다.
 */
async function loadSignIn(): Promise<SignInModule> {
  if (signInModule) return signInModule;
  try {
    const mod = await import('@react-native-google-signin/google-signin');
    mod.GoogleSignin.configure({ scopes: [DRIVE_APPDATA_SCOPE] });
    signInModule = mod;
    return mod;
  } catch {
    throw new Error('Google 로그인은 EAS로 빌드한 앱에서만 사용할 수 있습니다.');
  }
}

async function signIn({ GoogleSignin, isErrorWithCode, statusCodes }: SignInModule): Promise<User> {
  const silent = await GoogleSignin.signInSilently();
  if (silent.type === 'success') return silent.data;

  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  try {
    const response = await GoogleSignin.signIn();
    if (response.type === 'cancelled') throw new DriveCancelledError();
    return response.data;
  } catch (error) {
    if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
      throw new DriveCancelledError();
    }
    throw error;
  }
}

/** 예전에 다른 권한으로 로그인한 계정이면 appdata 권한만 추가로 요청한다. */
async function getAccessToken(): Promise<string> {
  const mod = await loadSignIn();
  const { GoogleSignin } = mod;
  const user = GoogleSignin.getCurrentUser() ?? (await signIn(mod));
  if (!user.scopes.includes(DRIVE_APPDATA_SCOPE)) {
    const granted = await GoogleSignin.addScopes({ scopes: [DRIVE_APPDATA_SCOPE] });
    if (!granted || granted.type === 'cancelled') throw new DriveCancelledError();
  }
  const { accessToken } = await GoogleSignin.getTokens();
  return accessToken;
}

/** 로그인 모듈을 아직 불러오지 않았거나 쓸 수 없는 환경이면 null. */
export function getSignedInEmail(): string | null {
  return signInModule?.GoogleSignin.getCurrentUser()?.user.email ?? null;
}

export async function signOutGoogle(): Promise<void> {
  const { GoogleSignin } = await loadSignIn();
  await GoogleSignin.signOut();
}

async function driveFetch(token: string, url: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(url, {
    ...init,
    headers: { ...(init.headers as Record<string, string>), Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    if (response.status === 401) {
      // 만료된 토큰이 캐시에 남아 있으면 다음 시도에서 새 토큰을 받도록 비운다.
      await signInModule?.GoogleSignin.clearCachedAccessToken(token);
    }
    throw new Error(`Google Drive 요청 실패 (${response.status})`);
  }
  return response;
}

async function findBackupFileId(token: string): Promise<string | null> {
  const params = new URLSearchParams({
    spaces: 'appDataFolder',
    q: `name = '${BACKUP_FILE_NAME}' and trashed = false`,
    fields: 'files(id, modifiedTime)',
    orderBy: 'modifiedTime desc',
    pageSize: '1',
  });
  const response = await driveFetch(token, `${DRIVE_API}?${params.toString()}`);
  const body: unknown = await response.json();
  if (typeof body !== 'object' || body === null) return null;
  const files = (body as { files?: unknown }).files;
  if (!Array.isArray(files) || files.length === 0) return null;
  const first: unknown = files[0];
  return typeof first === 'object' && first !== null && typeof (first as { id?: unknown }).id === 'string'
    ? (first as { id: string }).id
    : null;
}

/** appDataFolder에 백업 파일 1개만 유지한다: 있으면 내용만 덮어쓰고, 없으면 새로 만든다. */
export async function uploadDriveBackup(json: string): Promise<void> {
  const token = await getAccessToken();
  const fileId = await findBackupFileId(token);

  if (fileId) {
    await driveFetch(token, `${DRIVE_UPLOAD_API}/${fileId}?uploadType=media`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: json,
    });
    return;
  }

  const boundary = `bujo-${Date.now().toString(36)}`;
  const metadata = { name: BACKUP_FILE_NAME, parents: ['appDataFolder'] };
  const body =
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\nContent-Type: application/json\r\n\r\n` +
    `${json}\r\n--${boundary}--`;
  await driveFetch(token, `${DRIVE_UPLOAD_API}?uploadType=multipart`, {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body,
  });
}

/** 백업 파일이 아직 없으면 null을 돌려준다. */
export async function downloadDriveBackup(): Promise<string | null> {
  const token = await getAccessToken();
  const fileId = await findBackupFileId(token);
  if (!fileId) return null;
  const response = await driveFetch(token, `${DRIVE_API}/${fileId}?alt=media`);
  return response.text();
}

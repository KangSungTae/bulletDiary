import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import type { DateKey } from '@/types/journal';

const MAX_PHOTO_WIDTH = 1080;
const JPEG_QUALITY = 0.7;
/** 한 장이 비정상적으로 크면(파노라마 등) 다른 사진 자리를 빼앗지 않도록 그 장만 뺀다. */
const MAX_PHOTO_BASE64_LENGTH = 2 * 1024 * 1024;
/** JSON 전체를 메모리에 올려 공유·Drive 업로드하므로 기기 메모리와 업로드 시간을 고려한 상한. */
const MAX_TOTAL_BASE64_LENGTH = 40 * 1024 * 1024;

export interface PackedPhotos {
  data: Record<DateKey, string>;
  skipped: number;
}

function existingFile(uri: string): File | null {
  try {
    const file = new File(uri);
    return file.exists ? file : null;
  } catch {
    return null;
  }
}

async function compressToBase64(uri: string): Promise<string | null> {
  try {
    const context = ImageManipulator.manipulate(uri, { maxWidth: MAX_PHOTO_WIDTH });
    const image = await context.renderAsync();
    const result = await image.saveAsync({
      compress: JPEG_QUALITY,
      format: SaveFormat.JPEG,
      base64: true,
    });
    // 압축 결과 임시 파일은 base64만 필요하므로 바로 정리한다.
    existingFile(result.uri)?.delete();
    return result.base64 ?? null;
  } catch {
    return null;
  }
}

/**
 * 최근 날짜 사진부터 담아, 용량 상한에 걸리면 오래된 사진이 빠지게 한다.
 * 파일이 없거나 압축에 실패한 날짜는 건너뛰고 개수만 센다.
 */
export async function packPhotos(photos: Record<DateKey, string>): Promise<PackedPhotos> {
  const data: Record<DateKey, string> = {};
  let skipped = 0;
  let total = 0;
  const dates = Object.keys(photos).sort().reverse();
  for (const date of dates) {
    const uri = photos[date];
    const base64 = existingFile(uri) ? await compressToBase64(uri) : null;
    if (
      !base64 ||
      base64.length > MAX_PHOTO_BASE64_LENGTH ||
      total + base64.length > MAX_TOTAL_BASE64_LENGTH
    ) {
      skipped += 1;
      continue;
    }
    data[date] = base64;
    total += base64.length;
  }
  return { data, skipped };
}

/** 백업 사진을 문서 폴더에 파일로 풀고, 성공한 날짜만 새 경로로 돌려준다. */
export async function unpackPhotos(
  data: Record<DateKey, unknown>,
): Promise<Record<DateKey, string>> {
  const restored: Record<DateKey, string> = {};
  const dir = new Directory(Paths.document, 'photos');
  dir.create({ idempotent: true, intermediates: true });
  const stamp = Date.now().toString(36);
  for (const [date, base64] of Object.entries(data)) {
    if (typeof base64 !== 'string' || base64.length === 0) continue;
    try {
      const file = new File(dir, `${date}-restored-${stamp}.jpg`);
      if (file.exists) file.delete();
      file.create();
      await file.write(base64, { encoding: 'base64' });
      restored[date] = file.uri;
    } catch {
      // 손상된 데이터 한 장 때문에 전체 복원이 멈추지 않게 건너뛴다.
    }
  }
  return restored;
}

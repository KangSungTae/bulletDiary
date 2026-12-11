import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import {
  REMINDER_CHANNEL_ID,
  REMINDER_MESSAGES,
  REMINDER_SCHEDULE_DAYS,
} from '@/constants/reminder';
import { addDays, fromDateKey, todayKey } from '@/storage/date-key';
import { getRecordedDays } from '@/storage/record-days';
import { getReminderSettings } from '@/storage/reminder-settings';

export type ReminderPermission = 'granted' | 'denied' | 'blocked';

// Android 13+는 채널이 하나라도 있어야 권한 팝업이 뜨므로, 권한 요청보다 먼저 만든다.
async function ensureChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
    name: '매일 기록 알림',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

export async function getReminderPermission(): Promise<ReminderPermission> {
  const status = await Notifications.getPermissionsAsync();
  if (status.granted) return 'granted';
  return status.canAskAgain ? 'denied' : 'blocked';
}

/** 사용자가 알림을 켤 때만 호출한다. 'blocked'면 시스템 설정에서만 허용할 수 있다. */
export async function requestReminderPermission(): Promise<ReminderPermission> {
  await ensureChannel();
  const current = await getReminderPermission();
  if (current !== 'denied') return current;
  const result = await Notifications.requestPermissionsAsync();
  if (result.granted) return 'granted';
  return result.canAskAgain ? 'denied' : 'blocked';
}

export async function cancelReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * 매일 반복(DAILY) 트리거는 문구를 바꿀 수 없고 '오늘 이미 기록함'도 반영할 수 없어서,
 * 앞으로 며칠치를 날짜 지정 알림으로 미리 예약하고 앱을 열고 닫을 때마다 다시 짠다.
 */
export async function syncReminders(): Promise<void> {
  const settings = await getReminderSettings();
  await cancelReminders();
  if (!settings.enabled || (await getReminderPermission()) !== 'granted') return;
  await ensureChannel();

  const today = todayKey();
  const recordedToday = (await getRecordedDays([today])).has(today);
  const now = Date.now();

  for (let i = 0; i < REMINDER_SCHEDULE_DAYS; i += 1) {
    const dateKey = addDays(today, i);
    const at = fromDateKey(dateKey);
    at.setHours(settings.hour, settings.minute, 0, 0);
    if (at.getTime() <= now || (i === 0 && recordedToday)) continue;

    const message = REMINDER_MESSAGES[at.getDate() % REMINDER_MESSAGES.length];
    await Notifications.scheduleNotificationAsync({
      content: { title: message.title, body: message.body, data: { screen: 'today' } },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: at,
        channelId: REMINDER_CHANNEL_ID,
      },
    });
  }
}

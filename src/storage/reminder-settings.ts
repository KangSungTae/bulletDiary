import AsyncStorage from '@react-native-async-storage/async-storage';

import { REMINDER_DEFAULT } from '@/constants/reminder';

const REMINDER_KEY = '@bujo/reminder';

export interface ReminderSettings {
  enabled: boolean;
  hour: number;
  minute: number;
}

const isValidSettings = (v: unknown): v is ReminderSettings => {
  if (typeof v !== 'object' || v === null) return false;
  const s = v as Record<string, unknown>;
  return (
    typeof s.enabled === 'boolean' &&
    typeof s.hour === 'number' &&
    s.hour >= 0 &&
    s.hour <= 23 &&
    typeof s.minute === 'number' &&
    s.minute >= 0 &&
    s.minute <= 59
  );
};

export async function getReminderSettings(): Promise<ReminderSettings> {
  const raw = await AsyncStorage.getItem(REMINDER_KEY);
  if (raw === null) return { ...REMINDER_DEFAULT };
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValidSettings(parsed) ? parsed : { ...REMINDER_DEFAULT };
  } catch {
    return { ...REMINDER_DEFAULT };
  }
}

export async function saveReminderSettings(settings: ReminderSettings): Promise<void> {
  await AsyncStorage.setItem(REMINDER_KEY, JSON.stringify(settings));
}

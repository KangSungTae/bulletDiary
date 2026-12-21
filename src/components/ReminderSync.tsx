import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { syncReminders } from '@/utils/reminder-scheduler';

// 앱을 쓰는 중에는 '기록하세요' 알림이 의미 없으므로 앞에 띄우지 않는다.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: false,
    shouldShowList: false,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const syncQuietly = () => {
  // 알림 예약은 부가 기능이라 실패해도 앱 사용을 막지 않는다.
  syncReminders().catch(() => undefined);
};

/** 리마인더 예약을 최신 상태로 유지하고, 알림을 탭하면 오늘 화면으로 보낸다. 화면에는 그리지 않는다. */
export default function ReminderSync() {
  useEffect(() => {
    syncQuietly();
    // 앱을 떠나는 시점에 다시 예약해야 '오늘 이미 기록함'이 오늘 알림에 반영된다.
    const appState = AppState.addEventListener('change', (state) => {
      if (state === 'background') syncQuietly();
    });
    const response = Notifications.addNotificationResponseReceivedListener((res) => {
      if (res.notification.request.content.data?.screen === 'today') router.navigate('/');
    });
    return () => {
      appState.remove();
      response.remove();
    };
  }, []);

  return null;
}

import { router } from 'expo-router';
import { useEffect } from 'react';
import { Alert } from 'react-native';

import {
  getBackupReminder,
  snoozeBackupReminder,
  type BackupReminder as Reminder,
} from '@/storage/backup-status';

const LATER_SNOOZE_DAYS = 7;
// '백업하러 가기'를 눌렀는데 실제로 백업하지 않았을 때 다음 날 다시 알려 주기 위한 짧은 유예
const GO_SNOOZE_DAYS = 1;

function reminderMessage(reminder: Reminder): string {
  if (reminder.kind === 'never') {
    return `벌써 ${reminder.recordedDays}일의 기록이 쌓였어요.\n폰을 바꾸거나 잃어버려도 지킬 수 있게 한 번 백업해 둘까요?`;
  }
  return `마지막 백업 후 ${reminder.days}일이 지났어요.\n그동안의 기록도 안전하게 백업해 둘까요?`;
}

/** 앱 실행 시 한 번, 백업이 오래됐으면 부드럽게 안내한다. 화면에는 아무것도 그리지 않는다. */
export default function BackupReminder() {
  useEffect(() => {
    let cancelled = false;
    getBackupReminder()
      .then((reminder) => {
        if (cancelled || !reminder) return;
        Alert.alert('기록 백업 안내', reminderMessage(reminder), [
          { text: '나중에', style: 'cancel', onPress: () => snoozeBackupReminder(LATER_SNOOZE_DAYS) },
          {
            text: '백업하러 가기',
            onPress: () => {
              snoozeBackupReminder(GO_SNOOZE_DAYS);
              router.navigate('/stats');
            },
          },
        ], {
          // Android에서 바깥을 눌러 닫아도 '나중에'와 같이 처리한다.
          cancelable: true,
          onDismiss: () => snoozeBackupReminder(LATER_SNOOZE_DAYS),
        });
      })
      .catch(() => {
        // 안내는 부가 기능이라, 저장소 오류가 나도 앱 사용을 막지 않는다.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}

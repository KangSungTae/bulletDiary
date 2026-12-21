import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router/tabs';
import { StatusBar } from 'expo-status-bar';
import type { ComponentProps } from 'react';

import BackupReminder from '@/components/BackupReminder';
import ReminderSync from '@/components/ReminderSync';
import { colors } from '@/constants/colors';

type FeatherName = ComponentProps<typeof Feather>['name'];

// 탭바가 넘겨주는 color 타입이 Feather의 color 타입과 맞지 않아 focused로 직접 색을 정한다.
const tabIcon =
  (name: FeatherName) =>
  ({ focused, size }: { focused: boolean; size: number }) => (
    <Feather name={name} size={size} color={focused ? colors.primary : colors.textSecondary} />
  );

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <BackupReminder />
      <ReminderSync />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen name="index" options={{ title: '오늘', tabBarIcon: tabIcon('edit-3') }} />
        <Tabs.Screen name="habit" options={{ title: '해빗', tabBarIcon: tabIcon('check-square') }} />
        <Tabs.Screen name="review" options={{ title: '회고', tabBarIcon: tabIcon('book-open') }} />
        <Tabs.Screen name="stats" options={{ title: '통계', tabBarIcon: tabIcon('bar-chart-2') }} />
      </Tabs>
    </>
  );
}

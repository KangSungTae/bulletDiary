import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
  type TextInputInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BulletInput from '@/components/BulletInput';
import BulletItem from '@/components/BulletItem';
import DateHeader from '@/components/DateHeader';
import EmptyState from '@/components/EmptyState';
import MoodSelector from '@/components/MoodSelector';
import StreakCard from '@/components/StreakCard';
import { colors } from '@/constants/colors';
import { SPACING } from '@/constants/layout';
import {
  addEntry,
  cycleEntryStatus,
  deleteEntry,
  getEntries,
  updateEntry,
} from '@/storage/daily-storage';
import { todayKey } from '@/storage/date-key';
import type { BulletEntry, DateKey } from '@/types/journal';
import { getDailyProgress, isDayComplete, type StreakProgress } from '@/utils/streak';

export default function TodayScreen() {
  const [dateKey, setDateKey] = useState<DateKey>(todayKey);
  const [entries, setEntries] = useState<BulletEntry[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [progress, setProgress] = useState<StreakProgress | null>(null);
  const [moodVersion, setMoodVersion] = useState(0);
  const bumpMoodVersion = useCallback(() => setMoodVersion((v) => v + 1), []);
  // 할 일이나 기분이 바뀔 때마다 주간 달력의 기록 점을 다시 불러오게 하는 신호.
  const recordToken = useMemo(() => ({ entries, moodVersion }), [entries, moodVersion]);
  const inputRef = useRef<TextInputInstance>(null);

  useEffect(() => {
    // 날짜를 빠르게 넘길 때 이전 날짜의 늦은 응답이 화면을 덮어쓰지 않도록 한다.
    let cancelled = false;
    setOpenId(null);
    getEntries(dateKey).then((loaded) => {
      if (!cancelled) setEntries(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [dateKey]);

  useEffect(() => {
    let cancelled = false;
    if (!isDayComplete(entries)) {
      setProgress(null);
      return;
    }
    getDailyProgress(dateKey).then((loaded) => {
      if (!cancelled) setProgress(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [dateKey, entries]);

  const handleAdd = useCallback(
    async (text: string) => setEntries(await addEntry(dateKey, text)),
    [dateKey],
  );
  const handleCycle = useCallback(
    async (id: string) => setEntries(await cycleEntryStatus(dateKey, id)),
    [dateKey],
  );
  const handleUpdateText = useCallback(
    async (id: string, text: string) => setEntries(await updateEntry(dateKey, id, { text })),
    [dateKey],
  );
  const handleDelete = useCallback(
    async (id: string) => setEntries(await deleteEntry(dateKey, id)),
    [dateKey],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        // 안드로이드는 adjustResize로 창 자체가 줄어들어, 여기서 패딩까지 주면 입력창이 두 번 밀려 올라간다.
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <DateHeader
          dateKey={dateKey}
          onChange={setDateKey}
          refreshToken={recordToken}
        />

        <FlatList
          style={styles.flex}
          contentContainerStyle={styles.list}
          data={entries}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View style={styles.mood}>
              <MoodSelector dateKey={dateKey} onChange={bumpMoodVersion} />
            </View>
          }
          renderItem={({ item }) => (
            <BulletItem
              entry={item}
              isOpen={openId === item.id}
              onOpenChange={setOpenId}
              onCycle={handleCycle}
              onUpdateText={handleUpdateText}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="feather"
              title="이 날의 기록이 아직 없어요"
              message={'할 일이나 떠오른 생각을 한 줄로 남겨 보세요.\n불릿을 탭하면 • X > * - 순서로 바뀌어요.'}
              actionLabel="첫 기록 남기기"
              onAction={() => inputRef.current?.focus()}
            />
          }
          ListFooterComponent={
            progress && progress.streak > 0 ? (
              <View style={styles.streak}>
                <StreakCard
                  streak={progress.streak}
                  week={progress.week}
                  title={'오늘의 할 일을\n모두 마쳤어요!'}
                  caption="할 일을 모두 끝낸 날이 이어지고 있어요."
                />
              </View>
            ) : undefined
          }
        />

        <View style={styles.footer}>
          <BulletInput onSubmit={handleAdd} inputRef={inputRef} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  list: {
    paddingHorizontal: SPACING,
    paddingTop: 16,
    paddingBottom: 12,
  },
  mood: {
    // MoodSelector가 자체 좌우 여백을 갖고 있어 리스트 여백과 겹치지 않게 상쇄한다.
    marginHorizontal: -SPACING,
    marginBottom: 8,
  },
  streak: {
    marginTop: 16,
  },
  footer: {
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: colors.background,
  },
});

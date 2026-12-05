import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Keyboard,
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
import PhotoAttachment from '@/components/PhotoAttachment';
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
import { isDateKey, todayKey } from '@/storage/date-key';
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
  const listRef = useRef<FlatList<BulletEntry>>(null);
  const scrollToInput = useCallback(() => listRef.current?.scrollToEnd({ animated: true }), []);
  const params = useLocalSearchParams<{ date?: string; t?: string }>();

  useEffect(() => {
    // 회고 탭에서 날짜를 눌러 들어오면 그 날짜로 이동한다 (t는 같은 날짜 재선택 신호).
    if (isDateKey(params.date)) setDateKey(params.date);
  }, [params.date, params.t]);

  useEffect(() => {
    // 키보드가 다 올라와 목록 영역이 줄어든 뒤에 스크롤해야 마지막 항목이 입력창 바로 위에 온다.
    // 항목 인라인 수정 중엔 그 항목이 보이도록 하단 입력창일 때만 스크롤한다.
    const sub = Keyboard.addListener('keyboardDidShow', () => {
      if (inputRef.current?.isFocused()) scrollToInput();
    });
    return () => sub.remove();
  }, [scrollToInput]);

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
        // Expo SDK 58 안드로이드는 edge-to-edge라 adjustResize로 창이 줄지 않으므로 양쪽 모두 패딩으로 밀어 올린다.
        // 창이 실제로 줄어드는 기기에선 KAV가 계산하는 겹침이 0이 되어 이중으로 밀리지 않는다.
        behavior="padding"
      >
        <DateHeader
          dateKey={dateKey}
          onChange={setDateKey}
          refreshToken={recordToken}
        />

        <FlatList
          ref={listRef}
          style={styles.flex}
          contentContainerStyle={styles.list}
          data={entries}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          // 목록을 끌어내리면 키보드가 따라 내려가 사용자가 가려진 영역을 직접 확인할 수 있다.
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          ListHeaderComponent={
            <>
              <View style={styles.mood}>
                <MoodSelector dateKey={dateKey} onChange={bumpMoodVersion} />
              </View>
              <PhotoAttachment dateKey={dateKey} />
            </>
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
          <BulletInput onSubmit={handleAdd} inputRef={inputRef} onFocus={scrollToInput} />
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

import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import MonthHeader from '@/components/MonthHeader';
import ReviewCalendar from '@/components/ReviewCalendar';
import ReviewDayItem from '@/components/ReviewDayItem';
import ReviewSearchBar from '@/components/ReviewSearchBar';
import { colors } from '@/constants/colors';
import { AD_BANNER_SPACE, SPACING } from '@/constants/layout';
import { loadReviewDays, type ReviewDay } from '@/storage/review-days';
import type { DateKey } from '@/types/journal';
import { EMPTY_FILTER, filterDays, isFilterActive, type ReviewFilter } from '@/utils/review-filter';
import { currentMonthKey, toMonthKey, type MonthKey } from '@/utils/stats-calculator';

export default function ReviewScreen() {
  const router = useRouter();
  const [monthKey, setMonthKey] = useState<MonthKey>(currentMonthKey);
  const [days, setDays] = useState<Record<DateKey, ReviewDay>>({});
  const [filter, setFilter] = useState<ReviewFilter>(EMPTY_FILTER);

  // 오늘 탭에서 기록·사진을 바꾸고 돌아와도 최신 상태가 보이도록 포커스마다 다시 읽는다.
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      loadReviewDays().then((loaded) => {
        if (!cancelled) setDays(loaded);
      });
      return () => {
        cancelled = true;
      };
    }, []),
  );

  const active = isFilterActive(filter);
  const matchedDays = useMemo(() => filterDays(days, filter), [days, filter]);
  const matchedKeys = useMemo(
    () => (active ? new Set(matchedDays.map((d) => d.date)) : null),
    [active, matchedDays],
  );
  // 검색·필터 중엔 전체 기간 결과를, 아니면 보고 있는 달의 기록만 목록으로 보여 준다.
  const listDays = active ? matchedDays : matchedDays.filter((d) => toMonthKey(d.date) === monthKey);

  // 같은 날짜를 다시 눌러도 오늘 탭이 그 날짜로 돌아가도록 매번 다른 t 값을 함께 넘긴다.
  const openDay = useCallback(
    (date: DateKey) => router.navigate({ pathname: '/', params: { date, t: String(Date.now()) } }),
    [router],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <MonthHeader monthKey={monthKey} onChange={setMonthKey} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <ReviewSearchBar filter={filter} onChange={setFilter} />
        <ReviewCalendar monthKey={monthKey} days={days} matched={matchedKeys} onSelect={openDay} />

        <Text style={styles.sectionTitle}>
          {active ? `검색 결과 ${listDays.length}일` : '이 달의 기록'}
        </Text>
        {listDays.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {active ? '조건에 맞는 날이 없어요' : '이 달에는 아직 남긴 기록이 없어요'}
            </Text>
          </View>
        ) : (
          listDays.map((day) => (
            <ReviewDayItem key={day.date} day={day} query={filter.query} onPress={openDay} />
          ))
        )}
      </ScrollView>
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
  content: {
    paddingHorizontal: SPACING,
    paddingTop: SPACING,
    paddingBottom: AD_BANNER_SPACE + 20,
    gap: 12,
  },
  sectionTitle: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

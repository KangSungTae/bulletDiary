import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import SwipeableRow from '@/components/SwipeableRow';
import { BULLET_HINT, BULLET_LABEL, BULLET_SYMBOL, getNextStatus } from '@/constants/bullet';
import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { formatTime } from '@/storage/date-key';
import type { BulletEntry, BulletStatus } from '@/types/journal';

interface BulletItemProps {
  entry: BulletEntry;
  isOpen: boolean;
  onOpenChange: (id: string | null) => void;
  onCycle: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

const SYMBOL_STYLE: Record<BulletStatus, { color: string; background: string }> = {
  todo: { color: colors.primary, background: colors.primarySoft },
  done: { color: colors.sageText, background: colors.sageSoft },
  migrated: { color: colors.sageText, background: colors.sageSoft },
  important: { color: colors.coralText, background: colors.coralSoft },
  note: { color: colors.textSecondary, background: colors.background },
};

export default function BulletItem({
  entry,
  isOpen,
  onOpenChange,
  onCycle,
  onUpdateText,
  onDelete,
}: BulletItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(entry.text);
  const isDone = entry.status === 'done';
  const symbol = SYMBOL_STYLE[entry.status];

  const commitEdit = () => {
    const trimmed = draft.trim();
    setIsEditing(false);
    if (!trimmed) {
      setDraft(entry.text);
      return;
    }
    if (trimmed !== entry.text) onUpdateText(entry.id, trimmed);
  };

  const startEdit = () => {
    onOpenChange(null);
    setDraft(entry.text);
    setIsEditing(true);
  };

  const confirmDelete = () => {
    Alert.alert('항목 삭제', `"${entry.text}"을(를) 삭제할까요?`, [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => onDelete(entry.id) },
    ]);
  };

  const actions = (
    <>
      <Pressable accessibilityLabel="수정" onPress={startEdit} style={[styles.action, styles.edit]}>
        <Feather name="edit-2" size={18} color={colors.onPrimary} />
      </Pressable>
      <Pressable
        accessibilityLabel="삭제"
        onPress={confirmDelete}
        style={[styles.action, styles.delete]}
      >
        <Feather name="trash-2" size={18} color={colors.onPrimary} />
      </Pressable>
    </>
  );

  return (
    <View style={styles.row}>
      <View style={styles.timeline}>
        <View style={styles.line} />
        <View style={styles.timePill}>
          <Text style={styles.timeText}>{formatTime(entry.createdAt)}</Text>
        </View>
      </View>

      <SwipeableRow
        isOpen={isOpen}
        onOpenChange={(open) => onOpenChange(open ? entry.id : null)}
        actions={actions}
      >
        <Pressable
          style={styles.card}
          onPress={() => onOpenChange(isOpen ? null : entry.id)}
          disabled={isEditing}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`불릿 상태 ${BULLET_LABEL[entry.status]}`}
            accessibilityHint={`탭하면 ${BULLET_LABEL[getNextStatus(entry.status)]}(으)로 바뀝니다`}
            hitSlop={8}
            onPress={() => onCycle(entry.id)}
            style={[styles.symbolBubble, { backgroundColor: symbol.background }]}
          >
            <Text style={[styles.symbol, { color: symbol.color }]}>
              {BULLET_SYMBOL[entry.status]}
            </Text>
          </Pressable>

          <View style={styles.body}>
            {isEditing ? (
              <TextInput
                autoFocus
                value={draft}
                onChangeText={setDraft}
                onBlur={commitEdit}
                onSubmitEditing={commitEdit}
                returnKeyType="done"
                style={[styles.title, styles.input]}
              />
            ) : (
              <Text
                numberOfLines={2}
                style={[
                  styles.title,
                  isDone && styles.doneText,
                  entry.status === 'important' && styles.importantText,
                  entry.status === 'note' && styles.noteText,
                ]}
              >
                {entry.text}
              </Text>
            )}
            <Text style={styles.summary} numberOfLines={1}>
              {BULLET_LABEL[entry.status]} · {BULLET_HINT[entry.status]}
            </Text>
          </View>

          <Feather
            name={isOpen ? 'chevron-right' : 'chevron-left'}
            size={18}
            color={colors.textSecondary}
          />
        </Pressable>
      </SwipeableRow>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  timeline: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: colors.border,
  },
  timePill: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
  },
  timeText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  card: {
    ...cardSurface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 6,
    marginRight: 2,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: 10,
  },
  symbolBubble: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  input: {
    padding: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  summary: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
    opacity: 0.5,
  },
  importantText: {
    color: colors.coralText,
  },
  noteText: {
    fontWeight: '400',
    color: colors.textSecondary,
  },
  action: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  edit: {
    backgroundColor: colors.primary,
  },
  delete: {
    backgroundColor: colors.coralText,
  },
});

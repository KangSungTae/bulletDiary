import { Feather } from '@expo/vector-icons';
import { useState, type Ref } from 'react';
import {
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
} from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface, SPACING } from '@/constants/layout';

interface BulletInputProps {
  onSubmit: (text: string) => void;
  placeholder?: string;
  /** 빈 화면의 CTA 버튼이 입력창으로 바로 포커스를 옮길 수 있도록 노출한다. */
  inputRef?: Ref<TextInputInstance>;
  /** 포커스 시 화면이 목록을 입력창 바로 위까지 스크롤할 수 있게 알린다. */
  onFocus?: () => void;
}

export default function BulletInput({
  onSubmit,
  placeholder = '할 일을 적어 보세요',
  inputRef,
  onFocus,
}: BulletInputProps) {
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const canSubmit = text.trim().length > 0;

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        ref={inputRef}
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        returnKeyType="done"
        submitBehavior="submit"
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => setFocused(false)}
        style={styles.input}
      />
      {focused && (
        // 입력 중에도 사용자가 직접 키보드를 내려 가려진 목록을 확인할 수 있게 한다.
        <Pressable
          accessibilityLabel="키보드 내리기"
          hitSlop={8}
          onPress={Keyboard.dismiss}
          style={styles.dismiss}
        >
          <Feather name="chevron-down" size={20} color={colors.textSecondary} />
        </Pressable>
      )}
      <Pressable
        accessibilityLabel="추가"
        disabled={!canSubmit}
        onPress={submit}
        style={[styles.button, !canSubmit && styles.buttonDisabled]}
      >
        <Feather name="plus" size={20} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: SPACING,
    paddingLeft: 18,
    paddingRight: 6,
    paddingVertical: 6,
    ...cardSurface,
    borderRadius: 28,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    color: colors.textPrimary,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  dismiss: {
    width: 32,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
});

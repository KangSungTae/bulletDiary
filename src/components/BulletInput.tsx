import { Feather } from '@expo/vector-icons';
import { useState, type Ref } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface, SPACING } from '@/constants/layout';

interface BulletInputProps {
  onSubmit: (text: string) => void;
  placeholder?: string;
  /** 빈 화면의 CTA 버튼이 입력창으로 바로 포커스를 옮길 수 있도록 노출한다. */
  inputRef?: Ref<TextInputInstance>;
}

export default function BulletInput({
  onSubmit,
  placeholder = '할 일을 적어 보세요',
  inputRef,
}: BulletInputProps) {
  const [text, setText] = useState('');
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
        style={styles.input}
      />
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
  buttonDisabled: {
    opacity: 0.4,
  },
});

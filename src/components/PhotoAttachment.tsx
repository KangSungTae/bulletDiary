import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { cardSurface } from '@/constants/layout';
import { getPhotoUri, setPhoto } from '@/storage/daily-storage';
import type { DateKey } from '@/types/journal';

interface PhotoAttachmentProps {
  dateKey: DateKey;
}

export default function PhotoAttachment({ dateKey }: PhotoAttachmentProps) {
  const [uri, setUri] = useState<string | undefined>();
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setUri(undefined);
    getPhotoUri(dateKey).then((loaded) => {
      if (!cancelled) setUri(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [dateKey]);

  const pick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (result.canceled || !result.assets[0]) return;
    try {
      setUri(await setPhoto(dateKey, result.assets[0].uri));
    } catch {
      Alert.alert('사진을 저장하지 못했어요', '잠시 후 다시 시도해 주세요.');
    }
  };

  const remove = () => {
    Alert.alert('사진을 삭제할까요?', undefined, [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => setUri(await setPhoto(dateKey, null)),
      },
    ]);
  };

  return (
    <View style={styles.card}>
      {uri ? (
        <Pressable accessibilityLabel="사진 크게 보기" onPress={() => setPreviewOpen(true)}>
          <Image source={{ uri }} style={styles.thumb} />
        </Pressable>
      ) : (
        <View style={[styles.thumb, styles.placeholder]}>
          <Feather name="image" size={20} color={colors.textSecondary} />
        </View>
      )}
      <Text style={styles.label}>{uri ? '오늘의 사진' : '사진 한 장 남기기'}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={uri ? '사진 바꾸기' : '사진 추가'}
        onPress={pick}
        hitSlop={8}
        style={styles.iconButton}
      >
        <Feather name={uri ? 'refresh-cw' : 'plus'} size={18} color={colors.primary} />
      </Pressable>
      {uri && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="사진 삭제"
          onPress={remove}
          hitSlop={8}
          style={styles.iconButton}
        >
          <Feather name="trash-2" size={18} color={colors.coralText} />
        </Pressable>
      )}

      <Modal
        visible={previewOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setPreviewOpen(false)}>
          {uri && <Image source={{ uri }} style={styles.preview} resizeMode="contain" />}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardSurface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    marginBottom: 12,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  label: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
  },
  iconButton: {
    padding: 6,
  },
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
  },
  preview: {
    width: '92%',
    height: '80%',
  },
});

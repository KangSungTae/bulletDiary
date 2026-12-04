import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Animated, PanResponder, Platform, StyleSheet, View } from 'react-native';

export const ACTIONS_WIDTH = 112;

interface SwipeableRowProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  /** 카드 뒤에 깔려 있다가 왼쪽으로 밀면 드러나는 버튼 영역 */
  actions: ReactNode;
  children: ReactNode;
}

export default function SwipeableRow({ isOpen, onOpenChange, actions, children }: SwipeableRowProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  // PanResponder는 한 번만 만들기 때문에 최신 props는 ref로 읽는다.
  const isOpenRef = useRef(isOpen);
  const onOpenChangeRef = useRef(onOpenChange);
  useEffect(() => {
    isOpenRef.current = isOpen;
    onOpenChangeRef.current = onOpenChange;
  }, [isOpen, onOpenChange]);

  const animateTo = useCallback(
    (open: boolean) => {
      Animated.spring(translateX, {
        toValue: open ? -ACTIONS_WIDTH : 0,
        useNativeDriver: Platform.OS !== 'web',
        bounciness: 4,
      }).start();
    },
    [translateX],
  );

  useEffect(() => {
    animateTo(isOpen);
  }, [isOpen, animateTo]);

  const responder = useMemo(() => {
    const settle = (dx: number, vx: number) => {
      const base = isOpenRef.current ? -ACTIONS_WIDTH : 0;
      const next = base + dx < -ACTIONS_WIDTH / 2 || vx < -0.5;
      animateTo(next);
      if (next !== isOpenRef.current) onOpenChangeRef.current(next);
    };
    return PanResponder.create({
      // 세로 스크롤을 방해하지 않도록 확실한 가로 스와이프일 때만 가로챈다.
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
      onPanResponderMove: (_, g) => {
        const base = isOpenRef.current ? -ACTIONS_WIDTH : 0;
        translateX.setValue(Math.min(0, Math.max(-ACTIONS_WIDTH - 24, base + g.dx)));
      },
      onPanResponderRelease: (_, g) => settle(g.dx, g.vx),
      onPanResponderTerminate: (_, g) => settle(g.dx, g.vx),
    });
  }, [animateTo, translateX]);

  return (
    <View style={styles.container}>
      <View style={styles.actions} pointerEvents={isOpen ? 'auto' : 'none'}>
        {actions}
      </View>
      <Animated.View style={{ transform: [{ translateX }] }} {...responder.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  actions: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: ACTIONS_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
});

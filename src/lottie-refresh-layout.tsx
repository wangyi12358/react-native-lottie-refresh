/// <reference path="./rn-classname.d.ts" />

import * as Haptics from 'expo-haptics';
import LottieView from 'lottie-react-native';
import type { LottieViewProps } from 'lottie-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  type GestureType,
  ScrollView,
} from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { cn } from './cn';

export interface LottieRefreshLayoutProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  /** Merged with default layout styles; use when not using NativeWind `className`. */
  contentStyle?: StyleProp<ViewStyle>;
  onRefresh: () => void;
  refreshing: boolean;
  showsVerticalScrollIndicator?: boolean;
  /** Merged with default layout styles; use when not using NativeWind `className`. */
  style?: StyleProp<ViewStyle>;
  source: LottieViewProps['source'];
}

const REFRESH_HEIGHT = 60;
const MAX_PULL = 200;
const REFRESH_THRESHOLD = REFRESH_HEIGHT * 1;

const flexOne: ViewStyle = { flex: 1 };

export function LottieRefreshLayout({
  refreshing,
  onRefresh,
  children,
  source,
  className,
  contentClassName,
  contentStyle,
  style,
  showsVerticalScrollIndicator = true,
}: LottieRefreshLayoutProps) {
  const translateY = useSharedValue(0);
  const panGestureRef = useRef<GestureType>(Gesture.Pan());
  const scrollOffset = useSharedValue(0);
  const hasTriggeredHaptic = useSharedValue(false);
  const [progress, setProgress] = useState(0);

  useAnimatedReaction(
    () => translateY.value,
    (current, previous) => {
      if (
        current >= REFRESH_THRESHOLD &&
        (previous ?? 0) < REFRESH_THRESHOLD &&
        !hasTriggeredHaptic.value
      ) {
        runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Medium);
        hasTriggeredHaptic.value = true;
      }

      if (current < REFRESH_THRESHOLD && hasTriggeredHaptic.value) {
        hasTriggeredHaptic.value = false;
      }
    }
  );

  useEffect(() => {
    if (refreshing) {
      translateY.value = withSpring(REFRESH_HEIGHT, { damping: 15 });
    } else {
      translateY.value = withSpring(0);
    }
  }, [refreshing, translateY]);

  const panGesture = Gesture.Pan()
    .activeOffsetY([-10, 10])
    .onChange((event) => {
      if (refreshing) {
        return;
      }
      if (scrollOffset.value <= 0 && event.translationY > 0) {
        translateY.value = Math.min(MAX_PULL, event.translationY * 0.5);
      } else {
        translateY.value = 0;
      }
    })
    .onEnd(() => {
      if (refreshing) {
        return;
      }

      if (translateY.value > REFRESH_HEIGHT * 0.8) {
        translateY.value = withSpring(REFRESH_HEIGHT);
        runOnJS(onRefresh)();
      } else {
        translateY.value = withSpring(0);
      }
    })
    .withRef(panGestureRef);

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: translateY.value,
      opacity: interpolate(
        translateY.value,
        [0, REFRESH_HEIGHT * 0.5],
        [0, 1],
        Extrapolation.CLAMP
      ),
    };
  });

  const contentAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const lottieAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      translateY.value,
      [0, REFRESH_HEIGHT],
      [0.6, 1],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ scale }],
    };
  });

  useAnimatedReaction(
    () =>
      interpolate(
        translateY.value,
        [0, REFRESH_HEIGHT],
        [0, 1],
        Extrapolation.CLAMP
      ),
    (nextProgress) => {
      runOnJS(setProgress)(nextProgress);
    }
  );

  return (
    <GestureHandlerRootView
      className={cn('flex-1', className)}
      style={[flexOne, style]}
    >
      <GestureDetector gesture={panGesture}>
        <View className="flex-1" style={flexOne}>
          <ScrollView
            onScroll={(e) => {
              scrollOffset.value = e.nativeEvent.contentOffset.y;
            }}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={showsVerticalScrollIndicator}
            simultaneousHandlers={[panGestureRef]}
          >
            <Animated.View
              className="absolute top-0 right-0 left-0 flex-row items-center justify-center"
              style={headerAnimatedStyle}
            >
              <Animated.View style={lottieAnimatedStyle}>
                <LottieView
                  autoPlay={refreshing}
                  loop
                  progress={progress}
                  source={source}
                  style={{ width: 60, height: 60, marginBottom: 10 }}
                />
              </Animated.View>
            </Animated.View>

            <Animated.View
              className={cn('flex-1', contentClassName)}
              style={[flexOne, contentAnimatedStyle, contentStyle]}
            >
              {children}
            </Animated.View>
          </ScrollView>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

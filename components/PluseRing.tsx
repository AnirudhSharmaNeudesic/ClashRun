import React, { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withDelay,
  Easing,
} from 'react-native-reanimated';
type PluseRingProps = {
  size: number;
  delay?: number;
  color?: string;
};

export const PluseRing = ({ size, delay = 0, color = '#22d3ee' }: PluseRingProps) => {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0.7);
  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withTiming(1.6, {
          duration: 2000,
          easing: Easing.out(Easing.ease),
        }),
        -1,
        false
      )
    );

    opacity.value = withDelay(delay, withRepeat(withTiming(0, { duration: 2000 }), -1, false));
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 2,
          borderColor: color,
        },
        animatedStyle,
      ]}
    />
  );
};

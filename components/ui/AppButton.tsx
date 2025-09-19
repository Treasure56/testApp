import React from 'react';
import { Pressable, PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import { cn } from '~/lib/cn';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function AppButton({
  style,
  onPressIn,
  disabled,
  onPressOut,
  className,
  ...props
}: PressableProps) {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const btnStyle = useAnimatedStyle(() => ({
    opacity: disabled ? 0.5 : opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      {...props}
      style={[btnStyle, style, {
        // filter: disabled ? 'grayscale(100%)' : 'none'
      }]}
      disabled={disabled}
      onPressIn={(p) => {
        if (onPressIn) onPressIn(p);
        opacity.value = withSpring(0.5, {damping: 100, stiffness: 100});
        scale.value = withSpring(0.99, {damping: 100, stiffness: 100});
      }}
      onPressOut={(p) => {
        if (onPressOut) onPressOut(p);
        opacity.value = withSpring(1, {damping: 100, stiffness: 100});
        scale.value = withSpring(1, {damping: 100, stiffness: 100});
      }}
      className={cn(className??"", disabled ? "!bg-secondary-200" : "")}
    />
  );
}
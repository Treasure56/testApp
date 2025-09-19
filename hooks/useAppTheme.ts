import { useColorScheme } from 'nativewind';
import { useMemo } from 'react';
import { Platform } from 'react-native';
import { ThemeColors } from '~/constants/Colors';

const { dark, light } = ThemeColors;

export function useAppTheme() {
  const { colorScheme } = useColorScheme();

  const colors = useMemo(() => (colorScheme === 'dark' ? dark : light), [colorScheme]);

  const defaultStackOptions = {
    headerShown: false,
    animation: Platform.OS === 'ios' ? 'ios_from_right' : 'fade_from_bottom',
    navigationBarColor: colors.bg,
  } as any;

  return { ...colors, colorScheme, defaultStackOptions };
}

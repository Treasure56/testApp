import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar, View } from 'react-native';
import { useAppTheme } from '~/hooks/useAppTheme';

export type AppStackProps = {
  screens: (
    | string
    | {
        title: string;
        name: string;
      }
  )[];
  swipeTransition?: boolean;
  noTransition?: boolean;
};

export default function AppStack({ screens, swipeTransition= false, noTransition = false }: AppStackProps) {
  const { bg, defaultStackOptions } = useAppTheme();

  return (
    <View className="flex-1">
      <StatusBar backgroundColor="transparent" translucent={true} barStyle={"dark-content"} />
      <Stack
        screenOptions={{
          contentStyle: {
            backgroundColor: bg,
          },
          ...defaultStackOptions,
          animation: noTransition ? "none" : swipeTransition ? "ios_from_right" : defaultStackOptions.animation
        }}>
        {screens.map((screen) => {
          const name = typeof screen === 'string' ? screen : screen.name;
          // const title = typeof screen === 'string' ? screen : screen.title;

          return (
            <Stack.Screen
              key={name}
              name={name}
              options={{
                ...defaultStackOptions,
                animation: noTransition ? "none" : swipeTransition ? "ios_from_right" : defaultStackOptions.animation,
             
              }}
            />
          );
        })}
      </Stack>
    </View>
  );
}

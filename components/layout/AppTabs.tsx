import { Tabs } from "expo-router";
import { ReactNode } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import AppButton from "../ui/AppButton";

export type AppTabScreenProps = {
  name: string;
  icon: ReactNode;
  activeIcon: ReactNode;
  title?: string;
};

export type AppTabsProps = {
  screens: AppTabScreenProps[];
};

export default function AppTabs({ screens }: AppTabsProps) {
  const { width } = useWindowDimensions();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        animation: "none",
      }}
    >
      {screens.map((tab, i) => (
        <Tabs.Screen
          name={tab.name}
          key={i}
          options={{
            animation: "none",
            tabBarStyle: {
              borderColor: "transparent",
              shadowColor: "transparent",
              height: 80,
              backgroundColor: "#ffffff", // ✅ replaced useTailwind with direct color
              paddingHorizontal: ((width - 60 * screens.length) / 2) * 0.6,
            },
            tabBarItemStyle: {
              flexDirection: "row",
              justifyContent: "center",
              marginBlock: "auto",
              height: 58,
              flex: 1,
            },
            tabBarIconStyle: {
              flexDirection: "row",
              flex: 1,
              width: 58,
            },
            headerShown: false,
            title: tab.title,
            tabBarButton: (props) => (
              <AppButton {...props} android_ripple={null} />
            ),
            tabBarIcon: ({ focused }) => (
              <View className="items-center justify-center">
                <View>{focused ? tab.activeIcon : tab.icon}</View>
                <Text
                  className={`text-xs text-center mt-1 ${
                    focused ? "text-black font-semibold" : "text-gray-500"
                  }`}
                >
                  {tab.title}
                </Text>
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

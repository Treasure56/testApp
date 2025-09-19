import { Entypo, Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import AppTabs from "~/components/layout/AppTabs";

export default function Layout() {
  const iconActiveClass = "text-primary h-7 w-7";
  const iconClass = "text-secondary-300 h-7 w-7";

  const tabScreens = [
    {
      name: "(index)",
      title: "Home",
      icon: <Entypo name="home" size={24} color="black" />,
      activeIcon: <Entypo name="home" size={24} color="black" />,
    },
    {
      name: "escrow",
      title: "Escrow",
      icon:<Entypo name="home" size={24} color="black" />,
      activeIcon: <Entypo name="home" size={24} color="black" />
    },
    {
      name: "history",
      title: "History",
      icon: <Entypo name="home" size={24} color="black" />,
      activeIcon: <Entypo name="home" size={24} color="black" />
    },
    {
      name: "me",
      title: "Me",
      // icon: <Icons.history cn={iconClass} />,
      icon: <Ionicons name="person" size={24} color="black" />,
      activeIcon: <Entypo name="home" size={24} color="black" />
    },
  ];

  return (
    <View className="flex-1">
      <AppTabs screens={tabScreens} />
    </View>
  );
}

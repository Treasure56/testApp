import { View, Text, Image, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard() {
  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 pt-12 pb-4 bg-white">
        <View className="flex-row items-center space-x-3">
          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            className="w-10 h-10 rounded-full"
          />
          <Text className="text-lg font-semibold text-gray-800">
            Hello, Gzpoer
          </Text>
        </View>
        <View className="flex-row space-x-4">
          <Ionicons name="notifications-outline" size={22} color="black" />
          <Ionicons name="settings-outline" size={22} color="black" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
      >
        {/* Stats Row */}
        <View className="flex-row space-x-3 mt-4">
          <View className="flex-1 bg-purple-100 rounded-xl p-4">
            <Text className="text-gray-500">Active Ads</Text>
            <Text className="text-2xl font-bold">3</Text>
          </View>
          <View className="flex-1 bg-blue-100 rounded-xl p-4">
            <Text className="text-gray-500">Pending Orders</Text>
            <Text className="text-2xl font-bold">12</Text>
          </View>
        </View>

        {/* Sales Card */}
        <View className="bg-green-100 rounded-xl p-4 mt-4">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-500">Total Sales</Text>
            <View className="bg-green-200 px-3 py-1 rounded-lg">
              <Text className="text-sm text-gray-700">This week ▼</Text>
            </View>
          </View>
          <Text className="text-3xl font-bold mt-2">₦927,200</Text>
          <Text className="text-green-600 mt-1">+8% from last week</Text>
        </View>

        {/* Recent Activities */}
        <Text className="text-lg font-semibold mt-6 mb-3">Recent Activities</Text>
        {[
          { title: "New Order Received", subtitle: "Order #12345", time: "2h ago" },
          { title: "Ad Campaign Started", subtitle: "Ad Campaign", time: "4h ago" },
          { title: "New Order Received", subtitle: "Order #12345", time: "6h ago" },
          { title: "Ad Campaign Started", subtitle: "Ad Campaign", time: "8h ago" },
        ].map((item, i) => (
          <View
            key={i}
            className="flex-row items-center bg-white p-4 mb-2 rounded-xl"
          >
            <View className="w-10 h-10 rounded-full bg-blue-100 justify-center items-center">
              <Ionicons name="pricetag-outline" size={20} color="#3b82f6" />
            </View>
            <View className="flex-1 ml-3">
              <Text className="text-gray-800 font-medium">{item.title}</Text>
              <Text className="text-gray-500 text-sm">{item.subtitle}</Text>
            </View>
            <Text className="text-gray-400 text-sm">{item.time}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

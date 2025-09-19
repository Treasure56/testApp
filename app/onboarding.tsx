import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';

export default function Onboarding() {
  return (
    <SafeAreaView className="flex-1 bg-[#F6F6FB]">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Header */}
        <View className="flex-row items-center mb-5">
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
            className="w-10 h-10 rounded-full mr-3"
          />
          <View className="flex-1">
            <Text className="text-lg font-semibold text-[#222]">Hello, Gzpoer</Text>
          </View>
          <TouchableOpacity className="mr-4">
            <Ionicons name="notifications-outline" size={24} color="#222" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Feather name="settings" size={24} color="#222" />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View className="flex-row mb-4">
          <View className="flex-1 bg-[#F5EDFF] rounded-xl p-4 mr-2 border border-[#85248B]">
            <Text className="text-[#0D141C] font-medium mb-2">Active Ads</Text>
            <Text className="text-2xl font-bold text-[#222]">3</Text>
          </View>
          <View className="flex-1 bg-[#E6F0FF] rounded-xl p-4 ml-2 border border-[#298FED]">
            <Text className="text-[#0D141C] font-medium mb-2">Pending Orders</Text>
            <Text className="text-2xl font-bold text-[#222]">12</Text>
          </View>
        </View>

        {/* Sales Card */}
        <View className="bg-[#E7F8EF] rounded-xl p-4 mb-5 border border-[#088738]">
          <View className="flex-row justify-between items-center">
            <Text className="text-[#088738] font-medium">Total Sales</Text>
            <View className="bg-[#A5DFBF] rounded px-2.5 py-1">
              <Text className=" font-semibold text-xs text-[#088738]">This week</Text>
            </View>
          </View>
          <Text className="text-3xl font-bold text-[#222] mt-2">₦927,200</Text>
          <Text className="text-[#059669] font-semibold mt-1">
            +8% <Text className="text-[#888] font-normal">from last week</Text>
          </Text>
        </View>

        {/* Recent Activities */}
        <Text className="text-base font-semibold mb-3 text-[#222]">Recent Activities</Text>
        <View className="bg-white rounded-xl p-2">
          <ActivityItem
            icon={<MaterialIcons name="campaign" size={28} color="#6366F1" />}
            title="New Order Received"
            subtitle="Order #12345"
            time="2h ago"
          />
          <ActivityItem
            icon={<MaterialIcons name="campaign" size={28} color="#6366F1" />}
            title="Ad Campaign Started"
            subtitle="Ad Campaign"
            time="4h ago"
          />
          <ActivityItem
            icon={<MaterialIcons name="campaign" size={28} color="#6366F1" />}
            title="New Order Received"
            subtitle="Order #12345"
            time="4h ago"
          />
          <ActivityItem
            icon={<MaterialIcons name="campaign" size={28} color="#6366F1" />}
            title="Ad Campaign Started"
            subtitle="Ad Campaign"
            time="6h ago"
          />
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between items-center bg-white py-2.5 px-6 rounded-t-2xl shadow-lg">
        <NavItem icon={<Ionicons name="home" size={24} color="#6366F1" />} label="Home" active />
        <NavItem icon={<Feather name="shopping-bag" size={24} color="#A1A1AA" />} label="Storefront" />
        <NavItem icon={<Feather name="layers" size={24} color="#A1A1AA" />} label="My Ads" />
        <NavItem icon={<Feather name="file-text" size={24} color="#A1A1AA" />} label="Orders" />
        <NavItem icon={<Feather name="credit-card" size={24} color="#A1A1AA" />} label="My Wallet" />
      </View>
    </SafeAreaView>
  );
}

function ActivityItem({ icon, title, subtitle, time }: any) {
  return (
    <View className="flex-row items-center py-2.5">
      <View className="bg-[#EEF2FF] rounded-lg w-10 h-10 items-center justify-center mr-3">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="font-semibold text-[#222] text-[15px]">{title}</Text>
        <Text className="text-[#6366F1] text-xs">{subtitle}</Text>
      </View>
      <Text className="text-[#A1A1AA] text-xs">{time}</Text>
    </View>
  );
}

function NavItem({ icon, label, active }: any) {
  return (
    <View className="items-center flex-1">
      {icon}
      <Text className={`text-xs mt-0.5 ${active ? 'text-[#6366F1] font-bold' : 'text-[#A1A1AA] font-medium'}`}>
        {label}
      </Text>
    </View>
  );
}
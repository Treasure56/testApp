import { View, Text, Image, Pressable } from 'react-native';
import PagerView from 'react-native-pager-view';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';

export default function Onboarding() {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const pagerRef = useRef<PagerView>(null);

  // 🔹 Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (page < steps.length - 1) {
        pagerRef.current?.setPage(page + 1);
      } else {
        pagerRef.current?.setPage(0);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [page]);

  function handleGetStarted() {
    router.push("/onboarding");
  }

  return (
    <View className="flex-1 bg-white px-6 justify-center">
      <View className="h-[500px] items-center justify-center">
        <PagerView
          ref={pagerRef}
          initialPage={0}
          onPageSelected={(e) => setPage(e.nativeEvent.position)}
          style={{ width: '100%', height: '100%' }}>
          {steps.map((step, index) => (
            <View key={index} className="items-center px-4">
              <Image source={step.image} className="h-[320] w-[390]" resizeMode="contain" />
              <Text className="mt-6 text-center text-3xl font-bold text-black">{step.title}</Text>
              <Text className="mt-3 text-center text-base leading-5 text-gray-600">
                {step.subtitle}
              </Text>
            </View>
          ))}
        </PagerView>
      </View>

      {/* Pagination Dots (progress style) */}
      <View className="mb-6 flex-row justify-center">
        {steps.map((_, i) => (
          <View
            key={i}
            className={`mx-1 h-2 w-2 rounded-full ${i <= page ? 'bg-blue-500' : 'bg-gray-300'}`}
          />
        ))}
      </View>

      <View className="pb-6">
        <Pressable className="rounded-full bg-blue-500 py-4" onPress={handleGetStarted}>
          <Text className="text-center font-semibold text-white">Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}

const steps = [
  {
    title: 'Set up storefront & start selling in minutes',
    subtitle:
      'Your all-in-one platform to manage your business, connect with customers, and grow your brand.',
    image: require('../assets/images/img2.png'),
  },
  {
    title: 'Reach more customers',
    subtitle:
      'Get more customers and grow your business faster through targeted ads across social media.',
    image: require('../assets/images/img3.png'),
  },
  {
    title: 'Accept payments seamlessly',
    subtitle: 'Receive payments easily and securely, with multiple payment options available.',
    image: require('../assets/images/img1.png'),
  },
];

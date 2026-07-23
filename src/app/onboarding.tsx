import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, Pressable, Link } from "@/tw";
import { images } from "@/constants/images";
import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";
import { usePostHog } from "posthog-react-native";

export default function Onboarding() {
  const { isSignedIn, isLoaded } = useAuth();
  const posthog = usePostHog();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-8 py-6 justify-between bg-white">
        {/* Header Logo */}
        <View className="flex-row items-center justify-center gap-2 mt-2">
          <Image
            source={images.mascotLogo}
            style={{ width: 34, height: 34 }}
            contentFit="contain"
          />
          <Text className="font-poppins-bold text-[24px] text-text-primary tracking-tight">
            muolingo
          </Text>
        </View>

        {/* Hero Title and Subtitle */}
        <View className="mt-8 gap-3">
          <Text className="font-poppins-bold text-[32px] leading-[40px] text-text-primary">
            Your AI language{"\n"}
            <Text className="text-lingua-purple">teacher</Text>.
          </Text>
          <Text className="font-poppins text-[16px] leading-[24px] text-text-secondary">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Mascot & Speech Bubbles Illustration */}
        <View className="flex-1 items-center justify-center my-6 relative min-h-[320px]">
          {/* Mascot Happy Image */}
          <Image
            source={images.mascotHappy}
            style={{ width: 250, height: 250 }}
            contentFit="contain"
          />

          {/* Bubble 1: "Hello!" (Top-Left) */}
          <View className="absolute left-[2%] top-[10%] bg-[#f0f6ff] border border-[#d0e0ff] px-5 py-2.5 rounded-2xl shadow-sm">
            <Text className="font-poppins-semibold text-[15px] text-text-primary">
              Hello!
            </Text>
            {/* Bubble Tail pointing down-right to the mascot */}
            <View className="absolute bg-[#f0f6ff] w-3 h-3 rotate-45 border-r border-b border-[#d0e0ff] -bottom-1.5 right-6" />
          </View>

          {/* Bubble 2: "¡Hola!" (Top-Right) */}
          <View className="absolute right-[4%] top-[2%] bg-[#f3f0ff] border border-[#e0d6ff] px-5 py-2.5 rounded-2xl shadow-sm">
            <Text className="font-poppins-semibold text-[15px] text-lingua-purple">
              ¡Hola!
            </Text>
            {/* Bubble Tail pointing down-left to the mascot */}
            <View className="absolute bg-[#f3f0ff] w-3 h-3 rotate-45 border-l border-b border-[#e0d6ff] -bottom-1.5 left-6" />
          </View>

          {/* Bubble 3: "你好!" (Middle-Right) */}
          <View className="absolute right-[0%] top-[45%] bg-[#fff2f2] border border-[#ffd6d6] px-5 py-2.5 rounded-2xl shadow-sm">
            <Text className="font-poppins-semibold text-[15px] text-[#ff4d4f]">
              你好!
            </Text>
            {/* Bubble Tail pointing left/down-left to the mascot */}
            <View className="absolute bg-[#fff2f2] w-3 h-3 rotate-45 border-l border-b border-[#ffd6d6] top-1/2 -translate-y-1.5 -left-1.5" />
          </View>
        </View>

        {/* Action Button */}
        <Link href={"/signup" as any} asChild>
          <Pressable
            className="ds-button ds-button--primary flex-row items-center justify-center relative w-full mb-2"
            onPress={() => posthog.capture("onboarding_started")}
          >
            <Text className="ds-button__label">Get Started</Text>
            <View className="absolute right-6">
              <View
                style={{
                  width: 9,
                  height: 9,
                  borderTopWidth: 2.5,
                  borderRightWidth: 2.5,
                  borderColor: "#FFFFFF",
                  transform: [{ rotate: "45deg" }],
                }}
              />
            </View>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

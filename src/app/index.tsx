import React, { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Pressable, Text, View } from "@/tw";
import { useAuth, useUser, useClerk } from "@clerk/expo";
import { Redirect } from "expo-router";
import { useLanguageStore } from "@/store/useLanguageStore";
import { usePostHog } from "posthog-react-native";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();
  const posthog = usePostHog();
  const currentLanguage = useLanguageStore((state) => state.getSelectedLanguage());

  useEffect(() => {
    if (isSignedIn && user?.id) {
      const store = useLanguageStore.getState();
      const preferredLanguage = store.hasSelectedLanguage
        ? store.getSelectedLanguage().code
        : null;

      if (store.justSignedUp) {
        posthog.identify(user.id, {
          $set: { preferred_language: preferredLanguage },
          $set_once: { signup_date: new Date().toISOString() }
        });
        store.setJustSignedUp(false);
      } else {
        posthog.identify(user.id, {
          preferred_language: preferredLanguage
        });
      }
    }
  }, [isSignedIn, posthog, user?.id]);

  const handleSignOut = async () => {
    posthog.capture("user_signed_out");
    await posthog.flush();
    posthog.reset();
    await signOut();
  };

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  const dailyLessonId = `${currentLanguage.code}-u1-l1`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6 py-6 justify-between bg-white">
        <View className="gap-6 mt-4">
          {/* App Header */}
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-poppins-bold text-[28px] text-text-primary">
                Lingua
              </Text>
              <Text className="font-poppins text-[14px] text-text-secondary">
                Master languages with AI
              </Text>
            </View>

            {/* Language Pill Selector */}
            <Link href={"/select-language" as any} asChild>
              <Pressable className="flex-row items-center gap-2 bg-[#F6F3FE] border border-[#6C4EF5]/30 px-4 py-2 rounded-full active:opacity-75">
                <Text className="text-[20px]">{currentLanguage.flag}</Text>
                <Text className="font-poppins-semibold text-[14px] text-[#6C4EF5]">
                  {currentLanguage.name}
                </Text>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRightWidth: 2,
                    borderBottomWidth: 2,
                    borderColor: '#6C4EF5',
                    transform: [{ rotate: '45deg' }],
                  }}
                />
              </Pressable>
            </Link>
          </View>

          {/* User Welcome Card */}
          <View className="bg-[#F8FAFC] border border-border rounded-[24px] p-6 gap-3 shadow-sm">
            <Text className="font-poppins-bold text-[18px] text-text-primary">
              Selected Learning Course
            </Text>
            <View className="flex-row items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100">
              <View className="w-12 h-12 rounded-2xl bg-[#F6F3FE] items-center justify-center">
                <Text className="text-[28px]">{currentLanguage.flag}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-poppins-bold text-[16px] text-text-primary">
                  {currentLanguage.name} ({currentLanguage.nativeName})
                </Text>
                <Text className="font-poppins text-[13px] text-text-secondary">
                  {currentLanguage.description}
                </Text>
              </View>
            </View>

            <Link href={`/lesson/${dailyLessonId}` as any} asChild>
              <Pressable className="bg-[#6C4EF5] py-3.5 rounded-2xl items-center justify-center mt-1 active:opacity-90 shadow-sm">
                <Text className="font-poppins-semibold text-[14px] text-white">
                  Start Daily Lesson
                </Text>
              </Pressable>
            </Link>

            <Link href={"/select-language" as any} asChild>
              <Pressable className="bg-white border border-[#6C4EF5]/30 py-3 rounded-2xl items-center justify-center active:opacity-75">
                <Text className="font-poppins-semibold text-[14px] text-[#6C4EF5]">
                  Change Language
                </Text>
              </Pressable>
            </Link>
          </View>

          {/* Signed In User Info Card */}
          <View className="border border-border rounded-[24px] p-5 gap-2 bg-white">
            <Text className="font-poppins-semibold text-[14px] text-text-secondary">
              Account
            </Text>
            <Text className="font-poppins text-[15px] text-text-primary">
              {user?.primaryEmailAddress?.emailAddress}
            </Text>
          </View>
        </View>

        {/* Sign Out Button */}
        <Pressable
          className="ds-button ds-button--primary mb-4"
          onPress={handleSignOut}
        >
          <Text className="ds-button__label">Sign Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

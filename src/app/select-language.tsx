import React, { useState, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, Pressable, TextInput, ScrollView, Image } from '@/tw';
import { router } from 'expo-router';
import { LANGUAGES, POPULAR_LANGUAGES } from '../data/languages';
import { useLanguageStore } from '../store/useLanguageStore';
import { LanguageCard } from '../components/LanguageCard';
import { images } from '../constants/images';
import { usePostHog } from 'posthog-react-native';
import { useUser } from '@clerk/expo';

export default function SelectLanguage() {
  const { selectedLanguageId, setSelectedLanguageId } = useLanguageStore();
  const posthog = usePostHog();
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredLanguages = useMemo(() => {
    if (!searchQuery.trim()) {
      return showAll ? LANGUAGES : POPULAR_LANGUAGES;
    }
    const q = searchQuery.toLowerCase().trim();
    return LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [searchQuery, showAll]);

  const handleSelectLanguage = (id: string) => {
    const language = LANGUAGES.find((item) => item.id === id);
    setSelectedLanguageId(id);
    posthog.capture('language_selected', {
      language_id: id,
      language_code: language?.code ?? 'unknown',
      language_name: language?.name ?? 'unknown',
      previous_language_id: selectedLanguageId,
      selected_from_search: Boolean(searchQuery.trim()),
    });

    if (user?.id && language) {
      posthog.identify(user.id, {
        preferred_language: language.code,
      });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View className="flex-1 bg-white">
        {/* Header Bar */}
        <View className="flex-row items-center justify-between px-6 py-3 border-b border-gray-50">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center -ml-2 rounded-full active:bg-gray-100"
          >
            {/* Back Chevron Icon */}
            <View
              style={{
                width: 11,
                height: 11,
                borderLeftWidth: 2.5,
                borderBottomWidth: 2.5,
                borderColor: '#0F172A',
                transform: [{ rotate: '45deg' }],
              }}
            />
          </Pressable>

          <Text className="font-poppins-bold text-[19px] text-[#0F172A]">
            Choose a language
          </Text>

          {/* Spacer to keep title perfectly centered */}
          <View className="w-8" />
        </View>

        {/* Content Area */}
        <ScrollView
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pt-4 pb-6"
        >
          {/* Search Bar Input */}
          <View className="bg-[#F6F7FB] border border-[#E2E8F0] rounded-[24px] px-4 py-3 flex-row items-center gap-3 mb-4">
            {/* Magnifying Glass Icon */}
            <View className="w-5 h-5 items-center justify-center opacity-60">
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  borderWidth: 2,
                  borderColor: '#475569',
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  width: 2,
                  height: 6,
                  backgroundColor: '#475569',
                  transform: [{ rotate: '-45deg' }],
                  bottom: -1,
                  right: 0,
                }}
              />
            </View>

            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search languages"
              placeholderTextColor="#94A3B8"
              className="flex-1 font-poppins text-[15px] text-[#0F172A] p-0 m-0"
            />

            {searchQuery ? (
              <Pressable
                onPress={() => setSearchQuery('')}
                className="w-6 h-6 rounded-full bg-gray-200 items-center justify-center"
              >
                <Text className="font-poppins-bold text-[11px] text-gray-600">✕</Text>
              </Pressable>
            ) : null}
          </View>

          {/* Section Header */}
          <Text className="font-poppins-bold text-[18px] text-[#0F172A] mt-2 mb-3">
            {searchQuery.trim()
              ? 'Search Results'
              : showAll
              ? 'All Languages'
              : 'Popular'}
          </Text>

          {/* Language Cards List */}
          <View className="gap-0.5">
            {filteredLanguages.map((lang) => (
              <LanguageCard
                key={lang.id}
                language={lang}
                isSelected={selectedLanguageId === lang.id}
                onSelect={() => handleSelectLanguage(lang.id)}
              />
            ))}

            {filteredLanguages.length === 0 && (
              <View className="py-12 items-center justify-center gap-2">
                <Text className="font-poppins-semibold text-[16px] text-gray-500">
                  No languages found
                </Text>
                <Text className="font-poppins text-[13px] text-gray-400">
                  Try searching for a different language name
                </Text>
              </View>
            )}
          </View>

          {/* "See all languages" Button (Visible when showing Popular list) */}
          {!searchQuery.trim() && !showAll && (
            <Pressable
              onPress={() => {
                setShowAll(true);
                posthog.capture('all_languages_opened');
              }}
              className="border border-[#E2E8F0] bg-white rounded-[22px] py-4 px-5 flex-row items-center justify-center gap-3 my-4 active:bg-gray-50 shadow-sm"
            >
              {/* Globe Icon */}
              <View className="w-6 h-6 rounded-full border-2 border-[#475569] items-center justify-center overflow-hidden">
                <View className="w-full h-[1.5px] bg-[#475569]" />
                <View className="absolute w-[1.5px] h-full bg-[#475569]" />
                <View className="absolute w-4 h-4 rounded-full border border-[#475569]" />
              </View>

              <Text className="font-poppins-bold text-[15px] text-[#0F172A]">
                See all languages
              </Text>
            </Pressable>
          )}

          {/* Bottom Landmarks Vector Illustration Banner */}
          <View className="mt-6 items-center justify-center overflow-hidden rounded-2xl">
            <Image
              source={images.worldLandmarks}
              style={{ width: '100%', height: 160 }}
              contentFit="contain"
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

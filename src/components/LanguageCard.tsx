import React from 'react';
import { Pressable, Text, View } from '@/tw';
import { Language } from '../types/learning';

interface LanguageCardProps {
  language: Language;
  isSelected: boolean;
  onSelect: () => void;
}

export const LanguageCard: React.FC<LanguageCardProps> = ({
  language,
  isSelected,
  onSelect,
}) => {
  return (
    <Pressable
      onPress={onSelect}
      className={`flex-row items-center justify-between px-5 py-3.5 rounded-[22px] transition-all my-1.5 ${
        isSelected
          ? 'bg-[#F6F3FE] border-[1.8px] border-[#6C4EF5]'
          : 'bg-white border border-[#EBEFF5]'
      }`}
    >
      {/* Left: Flag Badge & Details */}
      <View className="flex-row items-center gap-4">
        {/* Round Flag Container */}
        <View className="w-12 h-12 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] items-center justify-center overflow-hidden shadow-sm">
          <Text className="text-[26px] leading-[30px]">{language.flag}</Text>
        </View>

        {/* Text Info */}
        <View className="gap-0.5">
          <Text className="font-poppins-bold text-[16px] text-[#0F172A]">
            {language.name}
          </Text>
          <Text className="font-poppins text-[13px] text-[#64748B]">
            {language.learnersCount || '1.0M learners'}
          </Text>
        </View>
      </View>

      {/* Right: Selection Icon or Chevron */}
      {isSelected ? (
        <View className="w-7 h-7 rounded-full bg-[#6C4EF5] items-center justify-center shadow-sm">
          <View
            style={{
              width: 6,
              height: 10,
              borderRightWidth: 2.5,
              borderBottomWidth: 2.5,
              borderColor: '#FFFFFF',
              transform: [{ rotate: '45deg' }, { translateY: -1 }],
            }}
          />
        </View>
      ) : (
        <View className="pr-1">
          <View
            style={{
              width: 8,
              height: 8,
              borderTopWidth: 2,
              borderRightWidth: 2,
              borderColor: '#94A3B8',
              transform: [{ rotate: '45deg' }],
            }}
          />
        </View>
      )}
    </Pressable>
  );
};

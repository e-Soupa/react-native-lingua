import React, { useState, useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable } from "@/tw";
import { router, useLocalSearchParams } from "expo-router";
import { usePostHog } from "posthog-react-native";
import { getLessonById } from "@/data/lessons";
import { useLanguageStore } from "@/store/useLanguageStore";

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const posthog = usePostHog();
  const currentLanguage = useLanguageStore((state) => state.getSelectedLanguage());

  // Fallback to Spanish lesson 1 if the specific language/lesson ID doesn't exist
  let lesson = id ? getLessonById(id) : undefined;
  if (!lesson) {
    lesson = getLessonById("es-u1-l1");
  }

  const startTimeRef = useRef<number>(Date.now());
  const isCompletedRef = useRef<boolean>(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Trigger lesson_started on mount
  useEffect(() => {
    startTimeRef.current = Date.now();
    isCompletedRef.current = false;

    if (lesson) {
      posthog.capture("lesson_started", {
        lesson_id: lesson.id,
        language: currentLanguage.name,
        lesson_number: lesson.order,
      });
    }

    // Clean up to track lesson_abandoned if not completed
    return () => {
      if (lesson && !isCompletedRef.current) {
        const timeSpent = (Date.now() - startTimeRef.current) / 1000;
        posthog.capture("lesson_abandoned", {
          lesson_id: lesson.id,
          time_into_lesson_seconds: Math.round(timeSpent),
          duration_seconds: Math.round(timeSpent),
          last_question_index: currentQuestionIndex,
        });
      }
    };
  }, [lesson, currentLanguage.name]);

  if (!lesson) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <View className="flex-1 items-center justify-center p-6 bg-white gap-4">
          <Text className="font-poppins-bold text-[18px] text-text-primary">
            Lesson not found
          </Text>
          <Pressable
            className="ds-button ds-button--primary"
            onPress={() => router.back()}
          >
            <Text className="ds-button__label">Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const activities = lesson.activities || [];
  const hasActivities = activities.length > 0;
  const currentActivity = hasActivities ? activities[currentQuestionIndex] : undefined;
  const progressPercent = hasActivities
    ? Math.round(((currentQuestionIndex + 1) / activities.length) * 100)
    : 0;

  const handleNext = () => {
    if (currentQuestionIndex < activities.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
    } else {
      // Complete lesson
      isCompletedRef.current = true;
      const timeSpent = (Date.now() - startTimeRef.current) / 1000;
      posthog.capture("lesson_completed", {
        lesson_id: lesson.id,
        language: currentLanguage.name,
        lesson_number: lesson.order,
        duration_seconds: Math.round(timeSpent),
      });
      router.back();
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 bg-white px-6 py-4 justify-between">
        {/* Header Bar */}
        <View className="flex-row items-center gap-4 mb-4">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full active:bg-gray-100"
          >
            <Text className="font-poppins-bold text-[20px] text-text-primary">✕</Text>
          </Pressable>

          {/* Progress Bar Container */}
          <View className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
            <View
              className="h-full bg-success"
              style={{ width: `${progressPercent}%` }}
            />
          </View>
        </View>

        {/* Content Area */}
        <View className="flex-1 justify-center gap-6 py-6">
          <Text className="font-poppins-semibold text-[14px] text-text-secondary uppercase tracking-wider text-center">
            {lesson.title} — {currentLanguage.name}
          </Text>

          {currentActivity ? (
            <View className="bg-[#F8FAFC] border border-border rounded-[24px] p-6 gap-4 shadow-sm min-h-[160px] justify-center">
              <Text className="font-poppins-bold text-[20px] text-text-primary text-center">
                {currentActivity.question}
              </Text>
              {currentActivity.instruction ? (
                <Text className="font-poppins text-[14px] text-text-secondary text-center">
                  {currentActivity.instruction}
                </Text>
              ) : null}
            </View>
          ) : (
            <View className="bg-[#F8FAFC] border border-border rounded-[24px] p-6 gap-2 shadow-sm items-center justify-center">
              <Text className="font-poppins-bold text-[18px] text-text-primary">
                No activities in this lesson
              </Text>
            </View>
          )}

          <Text className="font-poppins text-[14px] text-text-secondary text-center">
            Activity {currentQuestionIndex + 1} of {activities.length}
          </Text>
        </View>

        {/* Footer Actions */}
        <Pressable
          className="ds-button ds-button--primary w-full items-center justify-center"
          onPress={handleNext}
        >
          <Text className="ds-button__label">
            {currentQuestionIndex < activities.length - 1
              ? "Next Question"
              : "Complete Lesson"}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

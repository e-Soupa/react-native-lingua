import { Pressable, Text, View, Link } from "@/tw";

export default function Index() {
  return (
    <View className="ds-screen items-center justify-center px-6">
      <View className="w-full gap-6">
        <View className="gap-2">
          <Text className="ds-text--h1">Lingua</Text>
          <Text className="ds-text--body-lg">
            A friendly language learning app powered by the Lingua design
            system.
          </Text>
        </View>

        <View className="ds-card gap-3">
          <Text className="ds-text--h3">Design system ready</Text>
          <Text className="ds-text--body-md">
            Poppins, colors, surfaces, typography, controls, and reusable
            NativeWind utilities are configured.
          </Text>
        </View>

        <Link href={"/onboarding" as any} asChild>
          <Pressable className="ds-button ds-button--primary">
            <Text className="ds-button__label">Start learning</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}


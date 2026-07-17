import { Pressable, Text, View } from "@/tw";
import { useAuth, useUser, useClerk } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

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
            Signed in as:{" "}
            <Text className="font-semibold text-text-primary">
              {user?.primaryEmailAddress?.emailAddress}
            </Text>
          </Text>
        </View>

        <Pressable className="ds-button ds-button--primary" onPress={() => signOut()}>
          <Text className="ds-button__label">Sign Out</Text>
        </Pressable>
      </View>
    </View>
  );
}



import React, { useState, useRef } from "react";
import { Platform, Modal, KeyboardAvoidingView, TextInput as RNTextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Image, Pressable, Text, TextInput, View } from "@/tw";
import { router } from "expo-router";
import { images } from "@/constants/images";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [code, setCode] = useState("");
  const inputRef = useRef<any>(null);

  const handleSignUp = () => {
    if (!email) return;
    setModalVisible(true);
  };

  const handleCodeChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    setCode(cleaned);
    if (cleaned.length === 6) {
      setModalVisible(false);
      router.replace("/" as any);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="flex-1 px-8 py-4 justify-between bg-white">
          {/* Header & Back Button */}
          <View>
            <Pressable onPress={() => router.back()} className="w-10 h-10 items-center justify-center -ml-3 mb-2">
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderLeftWidth: 2.5,
                  borderBottomWidth: 2.5,
                  borderColor: "#0d132b",
                  transform: [{ rotate: "45deg" }],
                }}
              />
            </Pressable>

            {/* Title & Subtitle */}
            <View className="gap-1 mt-2">
              <Text className="font-poppins-bold text-[32px] text-text-primary tracking-tight">
                Create your account
              </Text>
              <Text className="font-poppins text-[15px] text-text-secondary">
                Start your language journey today ✨
              </Text>
            </View>
          </View>

          {/* Mascot Happy Image */}
          <View className="items-center justify-center my-2">
            <Image
              source={images.mascotAuth}
              style={{ width: 170, height: 110 }}
              contentFit="contain"
            />
          </View>

          {/* Form Fields */}
          <View className="gap-4">
            {/* Email Field */}
            <View className="bg-white border border-border rounded-[20px] px-5 py-3 gap-1">
              <Text className="font-poppins-semibold text-[11px] text-text-secondary uppercase tracking-wider">
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="alex@gmail.com"
                placeholderTextColor="#9ca3af"
                keyboardType="email-address"
                autoCapitalize="none"
                className="font-poppins text-[16px] text-text-primary p-0 m-0"
              />
            </View>

            {/* Password Field */}
            <View className="bg-white border border-border rounded-[20px] px-5 py-3 gap-1 relative justify-center">
              <Text className="font-poppins-semibold text-[11px] text-text-secondary uppercase tracking-wider">
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#9ca3af"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                className="font-poppins text-[16px] text-text-primary p-0 m-0 pr-10"
              />
              {/* Eye Toggle */}
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-[50%] -translate-y-4 w-8 h-8 items-center justify-center"
              >
                <View className="w-5.5 h-3.5 border border-text-secondary rounded-full items-center justify-center">
                  <View className={`w-2 h-2 bg-text-secondary rounded-full ${showPassword ? "opacity-40" : ""}`} />
                </View>
              </Pressable>
            </View>

            {/* Sign Up Button */}
            <Pressable
              onPress={handleSignUp}
              className={`ds-button ds-button--primary w-full items-center justify-center mt-2 ${
                !email ? "opacity-50" : ""
              }`}
              disabled={!email}
            >
              <Text className="ds-button__label">Sign Up</Text>
            </Pressable>
          </View>

          {/* Social Section */}
          <View>
            {/* Divider */}
            <View className="flex-row items-center my-5">
              <View className="flex-1 h-[1px] bg-border" />
              <Text className="font-poppins text-[13px] text-text-secondary px-4">
                or continue with
              </Text>
              <View className="flex-1 h-[1px] bg-border" />
            </View>

            {/* Social Buttons Stack */}
            <View className="gap-3">
              {/* Google */}
              <Pressable className="h-14 flex-row items-center justify-center border border-border bg-white rounded-control px-6">
                <View className="w-5 h-5 rounded-full border border-gray-100 flex-row flex-wrap overflow-hidden mr-3">
                  <View className="w-2.5 h-2.5 bg-[#4285F4]" />
                  <View className="w-2.5 h-2.5 bg-[#EA4335]" />
                  <View className="w-2.5 h-2.5 bg-[#FBBC05]" />
                  <View className="w-2.5 h-2.5 bg-[#34A853]" />
                </View>
                <Text className="font-poppins-semibold text-body-lg text-text-primary">
                  Continue with Google
                </Text>
              </Pressable>

              {/* Facebook */}
              <Pressable className="h-14 flex-row items-center justify-center border border-border bg-white rounded-control px-6">
                <View className="w-5 h-5 rounded-full bg-[#1877F2] items-center justify-center mr-3">
                  <Text className="text-white font-poppins-bold text-[13px] leading-[14px]">f</Text>
                </View>
                <Text className="font-poppins-semibold text-body-lg text-text-primary">
                  Continue with Facebook
                </Text>
              </Pressable>

              {/* Apple */}
              <Pressable className="h-14 flex-row items-center justify-center border border-border bg-white rounded-control px-6">
                <Text className="text-text-primary text-[18px] mr-3 font-poppins-bold"></Text>
                <Text className="font-poppins-semibold text-body-lg text-text-primary">
                  Continue with Apple
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Footer Navigation */}
          <View className="items-center mt-4 mb-2">
            <Text className="font-poppins text-[14px] text-text-secondary">
              Already have an account?{" "}
              <Link href={"/signin" as any} className="text-lingua-purple font-poppins-semibold">
                Log in
              </Link>
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* Verification Code Modal */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <Pressable className="flex-1 bg-black/50 justify-end" onPress={() => setModalVisible(false)}>
            <Pressable className="bg-white rounded-t-[32px] px-8 pt-8 pb-12 w-full gap-6 shadow-card" onPress={(e) => e.stopPropagation()}>
              {/* Modal Drag Indicator */}
              <View className="w-12 h-1 bg-border rounded-full align-self-center mx-auto -mt-2" />

              {/* Text Header */}
              <View className="items-center gap-2 mt-2">
                <Text className="font-poppins-bold text-[24px] text-text-primary text-center">
                  Verify your email
                </Text>
                <Text className="font-poppins text-[14px] text-text-secondary text-center leading-[20px] px-4">
                  We've sent a 6-digit verification code to{"\n"}
                  <Text className="font-poppins-semibold text-text-primary">{email}</Text>
                </Text>
              </View>

              {/* 6 Boxes Code Input */}
              <Pressable
                onPress={() => inputRef.current?.focus()}
                className="flex-row justify-between w-full my-2 px-1"
              >
                {Array.from({ length: 6 }).map((_, index) => (
                  <View
                    key={index}
                    className={`w-12 h-14 border-2 rounded-2xl items-center justify-center bg-[#f6f7fb] ${
                      code.length === index
                        ? "border-[#6c4ef5] bg-white"
                        : code[index]
                        ? "border-[#e5e7eb] bg-white"
                        : "border-[#e5e7eb]"
                    }`}
                  >
                    <Text className="font-poppins-bold text-[20px] text-text-primary">
                      {code[index] || ""}
                    </Text>
                  </View>
                ))}
              </Pressable>

              {/* Hidden text input */}
              <RNTextInput
                ref={inputRef}
                value={code}
                onChangeText={handleCodeChange}
                maxLength={6}
                keyboardType="number-pad"
                autoFocus={true}
                style={{ position: "absolute", width: 0, height: 0, opacity: 0 }}
              />

              {/* Resend Link */}
              <Text className="font-poppins text-[14px] text-text-secondary text-center mb-2">
                Didn't receive the code?{" "}
                <Text className="text-lingua-purple font-poppins-semibold">
                  Resend
                </Text>
              </Text>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

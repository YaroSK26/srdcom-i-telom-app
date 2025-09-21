"use client";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
  ActivityIndicator,
  TouchableWithoutFeedback,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { useSignIn, useAuth } from "@clerk/clerk-expo";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft } from "lucide-react-native"; // Added ArrowLeft import for back button
import { useTranslation } from "../../utils/i18n"; // Use useTranslation
import Colors from "../../constants/Colors";

export default function ResetPasswordScreen() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetStage, setResetStage] = useState("email");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const router = useRouter();
  const { signIn } = useSignIn();
  const { signOut } = useAuth();
  const { t } = useTranslation(); // Initialize useTranslation

  React.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [countdown]);

  const handleBack = () => {
    Keyboard.dismiss();
    setTimeout(() => {
      router.back();
    }, 50);
  };

  const handleResendCode = async () => {
    if (loading || countdown > 0) return;
    try {
      setLoading(true);
      await signIn.create({
        strategy: "reset_password_email_code",
        identifier: email,
      });
      setCountdown(60);
      Alert.alert(t("success"), t("verificationCodeResent"));
    } catch (err) {
      console.error("Resend code error:", err);
      Alert.alert(
        t("error"),
        err.errors?.[0]?.longMessage || t("resendCodeError")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (loading) return;
    try {
      setLoading(true);
      Keyboard.dismiss();
      try {
        await signOut();
      } catch (error) {
        // Ignore error if user is not signed in
      }

      if (resetStage === "email") {
        if (!email) {
          Alert.alert(t("error"), t("enterEmailError"));
          return;
        }
        await signIn.create({
          strategy: "reset_password_email_code",
          identifier: email,
        });
        setResetStage("code");
        setCountdown(60);
      } else if (resetStage === "code") {
        if (!code) {
          Alert.alert(t("error"), t("enterVerificationCodeError"));
          return;
        }
        try {
          const result = await signIn.attemptFirstFactor({
            strategy: "reset_password_email_code",
            code,
          });
          if (result.status === "needs_new_password") {
            setResetStage("newPassword");
          }
        } catch (err) {
          Alert.alert(
            t("error"),
            err.errors?.[0]?.longMessage || t("invalidVerificationCode")
          );
          return;
        }
      } else if (resetStage === "newPassword") {
        if (!newPassword || !confirmPassword) {
          Alert.alert(t("error"), t("fillAllPasswordFields"));
          return;
        }
        if (newPassword.length < 8) {
          Alert.alert(t("error"), t("passwordLengthError"));
          return;
        }
        if (newPassword !== confirmPassword) {
          Alert.alert(t("error"), t("passwordsDoNotMatch"));
          return;
        }
        await signIn.resetPassword({ password: newPassword });
        try {
          await signOut();
        } catch (error) {
          // Ignore error
        }
        Alert.alert(t("success"), t("passwordResetSuccess"), [
          {
            text: t("ok"),
            onPress: () => {
              Keyboard.dismiss();
              setTimeout(() => {
                router.replace("/(auth)/sign-in");
              }, 50);
            },
          },
        ]);
      }
    } catch (err) {
      console.error("Error in reset password flow", err);
      Alert.alert(
        t("error"),
        err.errors?.[0]?.longMessage || t("resetPasswordError")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNavigation = (path) => {
    Keyboard.dismiss();
    setTimeout(() => {
      router.replace(path);
    }, 50);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <LinearGradient
            colors={[Colors.gradientStart, Colors.gradientEnd]}
            style={styles.container}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft color={Colors.white} size={24} />
            </TouchableOpacity>

            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.formContainer}>
                <Text style={styles.title}>
                  {resetStage === "email"
                    ? t("resetPassword")
                    : resetStage === "code"
                    ? t("verifyCode")
                    : t("resetPassword")}
                </Text>
                {/* Email Stage */}
                {resetStage === "email" && (
                  <View style={styles.inputWrapper}>
                    <Text style={styles.label}>{t("email")}</Text>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      editable={!loading}
                      blurOnSubmit={true}
                      placeholder={t("email")}
                      placeholderTextColor={Colors.placeholderText}
                    />
                  </View>
                )}
                {/* Code Stage */}
                {resetStage === "code" && (
                  <>
                    <View style={styles.inputWrapper}>
                      <Text style={styles.label}>{t("verificationCode")}</Text>
                      <TextInput
                        style={styles.input}
                        value={code}
                        onChangeText={setCode}
                        keyboardType="number-pad"
                        editable={!loading}
                        blurOnSubmit={true}
                        placeholder={t("verificationCode")}
                        placeholderTextColor={Colors.placeholderText}
                      />
                    </View>
                    <TouchableOpacity
                      style={[
                        styles.resendButton,
                        (countdown > 0 || loading) && styles.buttonDisabled,
                      ]}
                      onPress={handleResendCode}
                      disabled={countdown > 0 || loading}
                    >
                      <Text
                        style={[
                          styles.resendText,
                          (countdown > 0 || loading) && styles.textDisabled,
                        ]}
                      >
                        {countdown > 0
                          ? `${t("resendVerificationCode")} (${countdown}s)`
                          : t("resendVerificationCode")}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
                {/* Password Stage */}
                {resetStage === "newPassword" && (
                  <>
                    <View style={styles.inputWrapper}>
                      <Text style={styles.label}>{t("enterNewPassword")}</Text>
                      <TextInput
                        style={styles.input}
                        value={newPassword}
                        onChangeText={setNewPassword}
                        secureTextEntry={true}
                        editable={!loading}
                        blurOnSubmit={true}
                        placeholder={t("enterNewPassword")}
                        placeholderTextColor={Colors.placeholderText}
                      />
                    </View>
                    <View style={styles.inputWrapper}>
                      <Text style={styles.label}>
                        {t("confirmNewPassword")}
                      </Text>
                      <TextInput
                        style={styles.input}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry={true}
                        editable={!loading}
                        blurOnSubmit={true}
                        placeholder={t("confirmNewPassword")}
                        placeholderTextColor={Colors.placeholderText}
                      />
                    </View>
                  </>
                )}
                {/* Action Button */}
                <TouchableOpacity
                  style={[styles.button, loading && styles.buttonDisabled]}
                  onPress={handleResetPassword}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color={Colors.buttonText} />
                  ) : (
                    <Text style={styles.buttonText}>
                      {resetStage === "email"
                        ? t("sendResetEmail")
                        : resetStage === "code"
                        ? t("verifyCode")
                        : t("resetPassword")}
                    </Text>
                  )}
                </TouchableOpacity>
                <View style={styles.footer}>
                  <Text style={styles.footerText}>
                    {t("alreadyHaveAccount")}{" "}
                  </Text>
                  <TouchableOpacity
                    disabled={loading}
                    onPress={() => handleNavigation("/(auth)/sign-in")}
                  >
                    <Text style={styles.link}>{t("signIn")}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </LinearGradient>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.gradientEnd,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  formContainer: {
    padding: 20,
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
    padding: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: Colors.white,
    textAlign: "center",
  },
  inputWrapper: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    color: Colors.white,
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: Colors.inputBackground,
    fontSize: 16,
    width: "100%",
    color: Colors.inputText,
  },
  button: {
    backgroundColor: Colors.buttonBackground,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  footerText: {
    color: Colors.white,
    fontSize: 16,
  },
  link: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  buttonText: {
    color: Colors.buttonText,
    fontSize: 18,
    fontWeight: "bold",
  },
  resendButton: {
    paddingVertical: 10,
    marginBottom: 15,
    alignSelf: "center",
  },
  resendText: {
    color: Colors.white,
    fontSize: 14,
    textDecorationLine: "underline",
  },
  textDisabled: {
    opacity: 0.7,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});

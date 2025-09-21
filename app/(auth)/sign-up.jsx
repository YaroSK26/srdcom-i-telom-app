"use client";

import * as React from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft } from "lucide-react-native"; // Added ArrowLeft import for back button
import { useTranslation } from "../../utils/i18n"; // Use useTranslation
import Colors from "../../constants/Colors";

export default function SignUpScreen() {
  const { signUp, setActive } = useSignUp();
  const router = useRouter();
  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [verificationError, setVerificationError] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const { t } = useTranslation(); // Initialize useTranslation

  React.useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {}
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {}
    );
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
      setEmailAddress("");
      setPassword("");
      setPendingVerification(false);
      setCode("");
      setLoading(false);
      setVerificationError("");
      setCountdown(0);
    };
  }, []);

  React.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [countdown]);

  const handleNavigation = (path) => {
    Keyboard.dismiss();
    setTimeout(() => {
      router.replace(path);
    }, 50);
  };

  const handleBack = () => {
    Keyboard.dismiss();
    setTimeout(() => {
      router.back();
    }, 50);
  };

  const onSignUpPress = async () => {
    if (loading) return;
    try {
      setLoading(true);
      setVerificationError("");
      if (!emailAddress || !password) {
        Alert.alert(t("error"), t("fillAllFields"));
        return;
      }
      await signUp.create({
        emailAddress,
        password,
      });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
      setCountdown(60);
    } catch (err) {
      console.error("Sign up error:", err);
      Alert.alert(t("error"), err.errors?.[0]?.longMessage || t("signUpError"));
    } finally {
      setLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (loading) return;
    try {
      setLoading(true);
      setVerificationError("");
      if (!code) {
        setVerificationError(t("enterVerificationCode"));
        return;
      }
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        setEmailAddress("");
        setPassword("");
        setPendingVerification(false);
        setCode("");
        Alert.alert(t("success"), t("verificationSuccess"), [
          {
            text: t("ok"),
            onPress: () => {
              Keyboard.dismiss();
              setTimeout(() => {
                router.replace("/home");
              }, 50);
            },
          },
        ]);
      }
    } catch (err) {
      console.error("Verification error:", err);
      setVerificationError(
        err.errors?.[0]?.longMessage || t("verificationError")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (loading || countdown > 0) return;
    try {
      setLoading(true);
      setVerificationError("");
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        enabled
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
              <View style={styles.innerContainer}>
                <Text style={styles.title}>
                  {pendingVerification ? t("verifyEmail") : t("signUp")}
                </Text>
                {!pendingVerification ? (
                  <>
                    <TextInput
                      autoCapitalize="none"
                      value={emailAddress}
                      placeholder={t("email")}
                      onChangeText={setEmailAddress}
                      style={styles.input}
                      placeholderTextColor={Colors.placeholderText}
                      keyboardType="email-address"
                      editable={!loading}
                      blurOnSubmit={true}
                    />
                    <TextInput
                      value={password}
                      placeholder={t("password")}
                      secureTextEntry
                      onChangeText={setPassword}
                      style={styles.input}
                      placeholderTextColor={Colors.placeholderText}
                      editable={!loading}
                      blurOnSubmit={true}
                      returnKeyType="done"
                    />
                    <TouchableOpacity
                      style={[styles.button, loading && styles.buttonDisabled]}
                      onPress={onSignUpPress}
                      disabled={loading}
                    >
                      {loading ? (
                        <ActivityIndicator color={Colors.buttonText} />
                      ) : (
                        <Text style={styles.buttonText}>{t("signUp")}</Text>
                      )}
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text style={styles.verificationText}>
                      {t("verificationSent", { email: emailAddress })}
                    </Text>
                    <TextInput
                      value={code}
                      placeholder={t("verificationCode")}
                      onChangeText={setCode}
                      style={styles.input}
                      placeholderTextColor={Colors.placeholderText}
                      keyboardType="number-pad"
                      editable={!loading}
                      maxLength={6}
                      blurOnSubmit={true}
                    />
                    {verificationError ? (
                      <Text style={styles.errorText}>{verificationError}</Text>
                    ) : null}
                    <TouchableOpacity
                      style={[styles.button, loading && styles.buttonDisabled]}
                      onPress={onVerifyPress}
                      disabled={loading}
                    >
                      {loading ? (
                        <ActivityIndicator color={Colors.buttonText} />
                      ) : (
                        <Text style={styles.buttonText}>
                          {t("verifyEmailButton")}
                        </Text>
                      )}
                    </TouchableOpacity>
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
                          ? `${t("resendCodeIn", { seconds: countdown })}`
                          : t("resendCode")}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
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
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    zIndex: 10,
  },
  innerContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: Colors.white,
  },
  verificationText: {
    color: Colors.white,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.borderColor,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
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
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: Colors.buttonText,
    fontSize: 18,
    fontWeight: "bold",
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
  errorText: {
    color: Colors.errorRed,
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
  },
  resendButton: {
    paddingVertical: 10,
  },
  resendText: {
    color: Colors.white,
    fontSize: 14,
    textDecorationLine: "underline",
  },
  textDisabled: {
    opacity: 0.7,
  },
});

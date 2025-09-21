"use client";

import { useSignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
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
import React, { useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useTranslation } from "../../utils/i18n"; // Use useTranslation
import Colors from "../../constants/Colors";

export default function SignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const { t } = useTranslation(); // Initialize useTranslation

  useEffect(() => {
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
    };
  }, []);

  if (!isLoaded) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        style={styles.loadingContainer}
      >
        <ActivityIndicator size="large" color={Colors.white} />
      </LinearGradient>
    );
  }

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

  const onSignInPress = async () => {
    if (loading) return;
    try {
      setLoading(true);
      if (!emailAddress || !password) {
        Alert.alert(t("error"), t("fillAllFields"));
        return;
      }
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });
      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        setEmailAddress("");
        setPassword("");
        Keyboard.dismiss();
        setTimeout(() => {
          router.replace("/home");
        }, 50);
      }
    } catch (err) {
      console.error("Sign in error:", err);
      Alert.alert(
        t("error"),
        err.errors?.[0]?.longMessage || t("signInFailed")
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
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <LinearGradient
            colors={[Colors.gradientStart, Colors.gradientEnd]}
            style={styles.container}
          >

            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.innerContainer}>
                <Text style={styles.title}>{t("signIn")}</Text>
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
                  onPress={onSignInPress}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color={Colors.buttonText} />
                  ) : (
                    <Text style={styles.buttonText}>{t("signIn")}</Text>
                  )}
                </TouchableOpacity>
                <View style={styles.footer}>
                  <Text style={styles.footerText}>{t("dontHaveAccount")} </Text>
                  <TouchableOpacity
                    disabled={loading}
                    onPress={() => handleNavigation("/(auth)/sign-up")}
                  >
                    <Text style={styles.link}>{t("signUp")}</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    Keyboard.dismiss();
                    setTimeout(() => {
                      router.push("/(auth)/reset-password");
                    }, 50);
                  }}
                  disabled={loading}
                >
                  <Text style={styles.forgotPassword}>
                    {t("forgotPassword")}
                  </Text>
                </TouchableOpacity>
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.white,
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
  forgotPassword: {
    color: Colors.white,
    fontSize: 16,
    marginTop: 15,
    textDecorationLine: "underline",
  },
});

"use client";
import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    error: "Error",
    fillAllFields: "Please fill in all fields.",
    signUpError: "Sign up failed. Please try again.",
    verifyEmail: "Verify Your Email",
    signUp: "Sign Up",
    email: "Email",
    password: "Password",
    verificationSent: "A verification code has been sent to {{email}}.",
    verificationCode: "Verification Code",
    enterVerificationCode: "Please enter the verification code.",
    verificationSuccess: "Email verified successfully!",
    verifyEmailButton: "Verify Email",
    resendCodeIn: "Resend code in {{seconds}}s",
    resendCode: "Resend Code",
    verificationCodeResent: "Verification code resent!",
    resendCodeError: "Failed to resend code. Please try again.",
    alreadyHaveAccount: "Already have an account?",
    signIn: "Sign In",
    success: "Success",
    signInFailed: "Sign in failed. Please check your credentials.",
    dontHaveAccount: "Don't have an account?",
    forgotPassword: "Forgot Password?",
    resetPassword: "Reset Password",
    verifyCode: "Verify Code",
    enterEmailError: "Please enter your email address.",
    enterVerificationCodeError: "Please enter the verification code.",
    invalidVerificationCode: "Invalid verification code. Please try again.",
    passwordLengthError: "Password must be at least 8 characters long.",
    passwordsDoNotMatch: "Passwords do not match.",
    passwordResetSuccess: "Password has been reset successfully!",
    sendResetEmail: "Send Reset Email",
    enterNewPassword: "Enter New Password",
    confirmNewPassword: "Confirm New Password",
    resetPasswordError: "Failed to reset password. Please try again.",
    resendVerificationCode: "Resend Verification Code",
   
  },
  sk: {
    error: "Chyba",
    fillAllFields: "Prosím, vyplňte všetky polia.",
    signUpError: "Registrácia zlyhala. Skúste to znova.",
    verifyEmail: "Overte svoj email",
    signUp: "Registrácia",
    email: "Email",
    password: "Heslo",
    verificationSent: "Overovací kód bol odoslaný na {{email}}.",
    verificationCode: "Overovací kód",
    enterVerificationCode: "Prosím, zadajte overovací kód.",
    verificationSuccess: "Email bol úspešne overený!",
    verifyEmailButton: "Overiť email",
    resendCodeIn: "Znova odoslať kód za {{seconds}}s",
    resendCode: "Znova odoslať kód",
    verificationCodeResent: "Overovací kód bol znova odoslaný!",
    resendCodeError: "Nepodarilo sa znova odoslať kód. Skúste to znova.",
    alreadyHaveAccount: "Už máte účet?",
    signIn: "Prihlásiť sa",
    success: "Úspech",
    signInFailed: "Prihlásenie zlyhalo. Skontrolujte svoje údaje.",
    dontHaveAccount: "Nemáte účet?",
    forgotPassword: "Zabudnuté heslo?",
    resetPassword: "Obnoviť heslo",
    verifyCode: "Overiť kód",
    enterEmailError: "Prosím, zadajte svoju emailovú adresu.",
    enterVerificationCodeError: "Prosím, zadajte overovací kód.",
    invalidVerificationCode: "Neplatný overovací kód. Skúste to znova.",
    fillAllPasswordFields: "Prosím, vyplňte všetky polia pre heslo.",
    passwordLengthError: "Heslo musí mať aspoň 8 znakov.",
    passwordsDoNotMatch: "Heslá sa nezhodujú.",
    passwordResetSuccess: "Heslo bolo úspešne obnovené!",
    sendResetEmail: "Odoslať email na obnovenie hesla",
    enterNewPassword: "Zadajte nové heslo",
    confirmNewPassword: "Potvrďte nové heslo",
    resetPasswordError: "Nepodarilo sa obnoviť heslo. Skúste to znova.",
    resendVerificationCode: "Znova odoslať overovací kód",
  },
};

const I18nContext = createContext(null);

export const TranslationProvider = ({ children }) => {
  const [locale, setLocale] = useState("sk"); // Default to Slovak as per your current setup

  const t = (key, options) => {
    let text = translations[locale]?.[key] || translations.en[key] || key; // Fallback to English, then key itself
    if (options) {
      for (const [k, v] of Object.entries(options)) {
        text = text.replace(`{{${k}}}`, v);
      }
    }
    return text;
  };

  return (
    <I18nContext.Provider value={{ t, locale, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
};

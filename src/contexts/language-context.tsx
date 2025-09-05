
"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'or';
type Translations = {
  [key in Language]: { [key: string]: string };
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations: Translations = {
  en: {
    login: 'Login',
    register: 'Register',
    phoneNumber: 'Phone Number',
    enterPhoneNumber: 'Enter Your Phone Number',
    sendOtp: 'Send OTP',
    enterOtp: 'Enter 4-Digit OTP',
    verifyOtp: 'Verify OTP & Login',
    fullName: 'Full Name',
    enterFullName: 'Enter Your Name',
    location: 'Village / Location',
    enterLocation: 'Your Village',
    orContinueWith: 'Or continue with',
    google: 'Google',
    otpSentTitle: 'OTP Sent',
    otpSentDescription: 'An OTP has been sent to your phone number.',
    loginSuccessTitle: 'Login Successful',
    loginSuccessDescription: 'Welcome back to FarmGuide!',
    registrationSuccessTitle: 'Registration Successful',
    registrationSuccessDescription: 'Your account has been created.',
    googleSignInTitle: 'Signing in with Google...',
    english: 'English',
    hindi: 'हिंदी (Hindi)',
    odia: 'ଓଡ଼ିଆ (Odia)',
  },
  hi: {
    login: 'लॉग इन करें',
    register: 'पंजीकरण करें',
    phoneNumber: 'फ़ोन नंबर',
    enterPhoneNumber: 'अपना फ़ोन नंबर दर्ज करें',
    sendOtp: 'ओटीपी भेजें',
    enterOtp: '4-अंकीय ओटीपी दर्ज करें',
    verifyOtp: 'ओटीपी सत्यापित करें और लॉग इन करें',
    fullName: 'पूरा नाम',
    enterFullName: 'अपना नाम दर्ज करें',
    location: 'गाँव / स्थान',
    enterLocation: 'आपका गाँव',
    orContinueWith: 'या इसके साथ जारी रखें',
    google: 'गूगल',
    otpSentTitle: 'ओटीपी भेजा गया',
    otpSentDescription: 'आपके फ़ोन नंबर पर एक ओटीपी भेजा गया है।',
    loginSuccessTitle: 'लॉगिन सफल',
    loginSuccessDescription: 'फार्मगाइड में आपका स्वागत है!',
    registrationSuccessTitle: 'पंजीकरण सफल',
    registrationSuccessDescription: 'आपका खाता बन गया है।',
    googleSignInTitle: 'गूगल के साथ साइन इन कर रहा है...',
    english: 'English',
    hindi: 'हिंदी (Hindi)',
    odia: 'ଓଡ଼ିଆ (Odia)',
  },
  or: {
    login: 'ଲଗଇନ୍ କରନ୍ତୁ',
    register: 'ପଞ୍ଜିକରଣ କରନ୍ତୁ',
    phoneNumber: 'ଫୋନ୍ ନମ୍ବର',
    enterPhoneNumber: 'ଆପଣଙ୍କ ଫୋନ୍ ନମ୍ବର ଦିଅନ୍ତୁ',
    sendOtp: 'OTP ପଠାନ୍ତୁ',
    enterOtp: '୪-ଅଙ୍କ ବିଶିଷ୍ଟ OTP ଦିଅନ୍ତୁ',
    verifyOtp: 'OTP ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ଲଗଇନ୍ କରନ୍ତୁ',
    fullName: 'ପୂରା ନାମ',
    enterFullName: 'ଆପଣଙ୍କ ନାମ ଦିଅନ୍ତୁ',
    location: 'ଗାଁ / ସ୍ଥାନ',
    enterLocation: 'ଆପଣଙ୍କ ଗାଁ',
    orContinueWith: 'ଅଥବା ଏହା ସହିତ ଜାରି ରଖନ୍ତୁ',
    google: 'Google',
    otpSentTitle: 'OTP ପଠାଯାଇଛି',
    otpSentDescription: 'ଆପଣଙ୍କ ଫୋନ୍ ନମ୍ବରକୁ ଏକ OTP ପଠାଯାଇଛି।',
    loginSuccessTitle: 'ଲଗଇନ୍ ସଫଳ ହେଲା',
    loginSuccessDescription: 'ଫାର୍ମଗାଇଡକୁ ପୁଣି ସ୍ୱାଗତ!',
    registrationSuccessTitle: 'ପଞ୍ଜିକରଣ ସଫଳ ହେଲା',
    registrationSuccessDescription: 'ଆପଣଙ୍କ ଆକାଉଣ୍ଟ ତିଆରି ହୋଇଯାଇଛି।',
    googleSignInTitle: 'Google ସହିତ ସାଇନ୍ ഇൻ କରୁଛି...',
    english: 'English',
    hindi: 'हिंदी (Hindi)',
    odia: 'ଓଡ଼ିଆ (Odia)',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

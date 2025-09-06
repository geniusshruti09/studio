
"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'or' | 'te';
type Translations = {
  [key in Language]: { [key: string]: string };
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, values?: {[key: string]: string | number}) => string;
}

const translations: Translations = {
  en: {
    login: 'Login',
    register: 'Register',
    phoneNumber: 'Phone Number',
    enterPhoneNumber: 'Enter Your Phone Number',
    sendOtp: 'Send OTP',
    enterOtp: 'Enter 6-Digit OTP',
    verifyOtp: 'Verify & Login',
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
    telugu: 'తెలుగు (Telugu)',
    chatbotMicOn: 'Listening...',
    chatbotMicOff: 'Click the mic to speak',
    chatbotSpeakerOn: 'Sound is ON',
    chatbotSpeakerOff: 'Sound is OFF',
    
    // Dashboard
    welcome: "Welcome, {{name}}",
    farmOverview: "Here's your farm's overview for today.",

    // Weather Widget
    todaysWeather: "Today's Weather",
    clearSkies: "Clear Skies",
    rainfallChance: "Rainfall Chance: 5%",
    weatherLocation: "Bhubaneswar, Odisha",
    feelsLike: "Feels Like",
    humidity: "Humidity",
    wind: "Wind",
    fiveDayForecast: "5-Day Forecast",

    // Quick Actions
    quickActions: "Quick Actions",
    cropRecommendations: "Crop Recommendations",
    aiDrivenSuggestions: "AI-driven crop suggestions",
    diseaseDetector: "Disease Detector",
    identifyPlantDiseases: "Identify plant diseases",
    marketPredictor: "Market Predictor",
    forecastMarketPrices: "Forecast market prices",
    smartIrrigation: "Smart Irrigation",
    wateringAdvice: "Watering advice",
    aiWateringAdvice: "AI-powered advice based on today's weather.",
    cropGuide: "Crop Guide",
    learnAboutCrops: "Learn about various crops",
    marketplace: "Marketplace",
    buySellGoods: "Buy/sell goods",

    // Soil Health Passport
    soilHealthPassport: "Soil Health Passport",
    overallScore: "Overall score based on recent tests.",
    tipSoil: "Tip: Add organic compost to improve score.",
    basedOnNPK: "Based on N, P, K levels.",

    // Community Preview
    community: "Community",
    latestFromFarmers: "Latest from fellow farmers.",
    viewAll: "View all",

    // Header
    notifications: "Notifications",
    myAccount: "My Account",
    profile: "Profile",
    logout: "Log out",

    // Bottom Nav
    home: "Home",
    market: "Market",
    
    // Crop Recommendation Page
    cropRecommendationTitle: "Crop Recommendation",
    cropRecommendationDesc: "Get AI-powered recommendations for the best crops to plant.",
    enterDetails: "Enter Details",
    enterDetailsDesc: "Provide the following information for an accurate recommendation.",
    weatherConditions: "Weather Conditions",
    soilHealth: "Soil Health",
    getRecommendation: "Get Recommendation",
    aiRecommendation: "AI Recommendation",
    aiRecommendationDesc: "Our AI suggests the following crops for you.",
    recommendedCrops: "Recommended Crops",
    expectedYield: "Expected Yield",
    estimatedProfit: "Estimated Profit",
    recommendationsAppearHere: "Your crop recommendations will appear here.",
    
    // Disease Detector Page
    diseaseDetectorTitle: "Plant Disease Detector",
    diseaseDetectorDesc: "Upload a photo of a plant to detect diseases and get cure recommendations.",
    uploadPlantPhoto: "Upload Plant Photo",
    uploadPlantPhotoDesc: "Choose a clear photo of the affected plant leaf.",
    photo: "Photo",
    chooseFile: "Choose File",
    detectDisease: "Detect Disease",
    aiDiagnosis: "AI Diagnosis",
    aiDiagnosisDesc: "Analysis results from our AI expert.",
    diseaseDetected: "Disease Detected",
    suggestedCure: "Suggested Cure",
    noDiseaseDetected: "No Disease Detected",
    plantAppearsHealthy: "The plant appears to be healthy.",
    diagnosisAppearsHere: "Your diagnosis will appear here.",
    noFileSelected: "No file selected",
    selectFileToAnalyze: "Please select an image file to analyze.",
    analysisFailed: "Analysis Failed",
    tryAgain: "Something went wrong. Please try again.",

    // Market Predictor Page
    marketPredictorTitle: "Market Price Predictor",
    marketPredictorDesc: "Get 7-day price forecasts for your crops at local mandis.",
    getPriceForecast: "Get Price Forecast",
    crop: "Crop",
    mandiLocation: "Location (Mandi)",
    predictPrices: "Predict Prices",
    sevenDayForecast: "7-Day Price Forecast",
    predictionsAppearHere: "Predictions will appear here.",
    priceINR: "Price (₹)",
    day: "Day",
    predictedPrice: "Predicted Price (per kg)",
    advice: "Advice",
    sell: "Sell",
    hold: "Hold",
    enterCropAndLocation: "Enter a crop and location to see predictions.",
    
    // Community Page
    communityTitle: "Farmer Community",
    communityDesc: "Connect with other farmers, share tips, and get advice.",
    shareYourMind: "Share what's on your mind, {{name}}...",
    post: "Post",
    translateToEnglish: "Translate to English",
    showOriginal: "Show Original",
    translationFailed: "Translation failed",
    like: "Like",
    comment: "Comment",

    // Profile Page
    myProfile: "My Profile",
    manageAccount: "View and manage your account details.",
    editProfile: "Edit Profile",
    saveChanges: "Save Changes",
    cancel: "Cancel",

    // Crop Guide Page
    cropGuideTitle: "Crop Guide",
    cropGuideDesc: "Learn about different crops, their growing conditions, and best practices.",
    rice: "Rice",
    riceDesc: "Requires significant water and labor. Best grown in flooded paddies in tropical climates.",
    wheat: "Wheat",
    wheatDesc: "A staple grain grown worldwide. Prefers temperate climates and well-drained soil.",
    tomatoes: "Tomatoes",
    tomatoesDesc: "Popular fruit vegetable. Needs plenty of sun and can be grown in fields or greenhouses.",
    potatoes: "Potatoes",
    potatoesDesc: "Versatile tuber crop. Grows well in cool climates with loose, sandy soil.",

    // Marketplace
    marketplaceTitle: "Farmer's Marketplace",
    marketplaceDesc: "Buy and sell agricultural products within your community.",
    addListing: "Add Listing",
    allCategories: "All Categories",
    seeds: "Seeds",
    fertilisers: "Fertilisers",
    tools: "Tools",
    searchPlaceholder: "Search marketplace...",
    pesticides: "Pesticides",
    organicCropNutrition: "Organic Crop Nutrition",
    toolsAndMachinery: "Tools & Machinery",
  },
  hi: {
    login: 'लॉग इन करें',
    register: 'पंजीकरण करें',
    phoneNumber: 'फ़ोन नंबर',
    enterPhoneNumber: 'अपना फ़ोन नंबर दर्ज करें',
    sendOtp: 'ओटीपी भेजें',
    enterOtp: '6-अंकीय ओटीपी दर्ज करें',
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
    telugu: 'తెలుగు (Telugu)',
    chatbotMicOn: 'सुन रहा है...',
    chatbotMicOff: 'बोलने के लिए माइक पर क्लिक करें',
    chatbotSpeakerOn: 'ध्वनि चालू है',
    chatbotSpeakerOff: 'ध्वनि बंद है',

    // Dashboard
    welcome: "नमस्ते, {{name}}",
    farmOverview: "आज के लिए आपके खेत का अवलोकन यहाँ है।",

    // Weather Widget
    todaysWeather: "आज का मौसम",
    clearSkies: "साफ आसमान",
    rainfallChance: "बारिश की संभावना: 5%",
    weatherLocation: "भुवनेश्वर, ओडिशा",
    feelsLike: "अनुभव",
    humidity: "आर्द्रता",
    wind: "हवा",
    fiveDayForecast: "5-दिवसीय पूर्वानुमान",

    // Quick Actions
    quickActions: "त्वरित कार्रवाई",
    cropRecommendations: "फसल अनुशंसा",
    aiDrivenSuggestions: "एआई-संचालित फसल सुझाव",
    diseaseDetector: "रोग पहचानकर्ता",
    identifyPlantDiseases: "पौधों के रोगों की पहचान करें",
    marketPredictor: "बाजार भविष्यवक्ता",
    forecastMarketPrices: "बाजार की कीमतों का पूर्वानुमान",
    smartIrrigation: "स्मार्ट सिंचाई",
    wateringAdvice: "पानी देने की सलाह",
    aiWateringAdvice: "आज के मौसम पर आधारित एआई-संचालित सलाह।",
    cropGuide: "फसल गाइड",
    learnAboutCrops: "विभिन्न फसलों के बारे में जानें",
    marketplace: "बाज़ार",
    buySellGoods: "सामान खरीदें/बेचें",

    // Soil Health Passport
    soilHealthPassport: "मृदा स्वास्थ्य पासपोर्ट",
    overallScore: "हाल के परीक्षणों पर आधारित कुल स्कोर।",
    tipSoil: "सुझाव: स्कोर सुधारने के लिए जैविक खाद डालें।",
    basedOnNPK: "N, P, K स्तरों पर आधारित।",

    // Community Preview
    community: "समुदाय",
    latestFromFarmers: "अन्य किसानों से नवीनतम।",
    viewAll: "सभी देखें",

    // Header
    notifications: "सूचनाएं",
    myAccount: "मेरा खाता",
    profile: "प्रोफ़ाइल",
    logout: "लॉग आउट",

    // Bottom Nav
    home: "होम",
    market: "बाजार",

    // Crop Recommendation Page
    cropRecommendationTitle: "फसल अनुशंसा",
    cropRecommendationDesc: "रोपने के लिए सर्वोत्तम फसलों के लिए एआई-संचालित सिफारिशें प्राप्त करें।",
    enterDetails: "विवरण दर्ज करें",
    enterDetailsDesc: "एक सटीक सिफारिश के लिए निम्नलिखित जानकारी प्रदान करें।",
    weatherConditions: "मौसम की स्थिति",
    soilHealth: "मिट्टी का स्वास्थ्य",
    getRecommendation: "सिफारिश प्राप्त करें",
    aiRecommendation: "एआई सिफारिश",
    aiRecommendationDesc: "हमारा एआई आपके लिए निम्नलिखित फसलों का सुझाव देता है।",
    recommendedCrops: "अनुशंसित फसलें",
    expectedYield: "अपेक्षित उपज",
    estimatedProfit: "अनुमानित लाभ",
    recommendationsAppearHere: "आपकी फसल की सिफारिशें यहां दिखाई देंगी।",

    // Disease Detector Page
    diseaseDetectorTitle: "पादप रोग पहचानकर्ता",
    diseaseDetectorDesc: "बीमारियों का पता लगाने और इलाज की सिफारिशें प्राप्त करने के लिए पौधे की एक तस्वीर अपलोड करें।",
    uploadPlantPhoto: "पौधे की तस्वीर अपलोड करें",
    uploadPlantPhotoDesc: "प्रभावित पौधे के पत्ते की एक स्पष्ट तस्वीर चुनें।",
    photo: "तस्वीर",
    chooseFile: "फ़ाइल चुनें",
    detectDisease: "रोग का पता लगाएं",
    aiDiagnosis: "एआई निदान",
    aiDiagnosisDesc: "हमारे एआई विशेषज्ञ से विश्लेषण के परिणाम।",
    diseaseDetected: "रोग का पता चला",
    suggestedCure: "सुझाया गया इलाज",
    noDiseaseDetected: "कोई रोग नहीं मिला",
    plantAppearsHealthy: "पौधा स्वस्थ दिखाई देता है।",
    diagnosisAppearsHere: "आपका निदान यहां दिखाई देगा।",
    noFileSelected: "कोई फ़ाइल नहीं चुनी गई",
    selectFileToAnalyze: "कृपया विश्लेषण के लिए एक छवि फ़ाइल चुनें।",
    analysisFailed: "विश्लेषण विफल",
    tryAgain: "कुछ गलत हो गया। कृपया पुन: प्रयास करें।",

    // Market Predictor Page
    marketPredictorTitle: "बाजार मूल्य भविष्यवक्ता",
    marketPredictorDesc: "अपनी फसलों के लिए स्थानीय मंडियों में 7-दिन की मूल्य भविष्यवाणी प्राप्त करें।",
    getPriceForecast: "मूल्य पूर्वानुमान प्राप्त करें",
    crop: "फसल",
    mandiLocation: "स्थान (मंडी)",
    predictPrices: "कीमतों की भविष्यवाणी करें",
    sevenDayForecast: "7-दिवसीय मूल्य पूर्वानुमान",
    predictionsAppearHere: "भविष्यवाणियां यहां दिखाई देंगी।",
    priceINR: "कीमत (₹)",
    day: "दिन",
    predictedPrice: "अनुमानित मूल्य (प्रति किलो)",
    advice: "सलाह",
    sell: "बेचें",
    hold: "रोकें",
    enterCropAndLocation: "भविष्यवाणियों को देखने के लिए एक फसल और स्थान दर्ज करें।",

    // Community Page
    communityTitle: "किसान समुदाय",
    communityDesc: "अन्य किसानों से जुड़ें, सुझाव साझा करें और सलाह लें।",
    shareYourMind: "{{name}}, आपके मन में क्या है, साझा करें...",
    post: "पोस्ट",
    translateToEnglish: "अंग्रेजी में अनुवाद करें",
    showOriginal: "मूल दिखाएँ",
    translationFailed: "अनुवाद विफल",
    like: "पसंद",
    comment: "टिप्पणी",

    // Profile Page
    myProfile: "मेरी प्रोफाइल",
    manageAccount: "अपने खाते का विवरण देखें और प्रबंधित करें।",
    editProfile: "प्रोफ़ाइल संपादित करें",
    saveChanges: "परिवर्तनों को सुरक्षित करें",
    cancel: "रद्द करें",
    
    // Crop Guide Page
    cropGuideTitle: "फसल गाइड",
    cropGuideDesc: "विभिन्न फसलों, उनकी बढ़ती परिस्थितियों और सर्वोत्तम प्रथाओं के बारे में जानें।",
    rice: "चावल",
    riceDesc: "पर्याप्त पानी और श्रम की आवश्यकता है। उष्णकटिबंधीय जलवायु में बाढ़ वाले धान के खेतों में सबसे अच्छा उगाया जाता है।",
    wheat: "गेहूँ",
    wheatDesc: "दुनिया भर में उगाया जाने वाला एक मुख्य अनाज। समशीतोष्ण जलवायु और अच्छी जल निकासी वाली मिट्टी पसंद करता है।",
    tomatoes: "टमाटर",
    tomatoesDesc: "लोकप्रिय फल सब्जी। बहुत धूप की जरूरत है और इसे खेतों या ग्रीनहाउस में उगाया जा सकता है।",
    potatoes: "आलू",
    potatoesDesc: "बहुमुखी कंद फसल। ढीली, रेतीली मिट्टी के साथ ठंडी जलवायु में अच्छी तरह से बढ़ता है।",

    // Marketplace
    marketplaceTitle: "किसान बाज़ार",
    marketplaceDesc: "अपने समुदाय के भीतर कृषि उत्पादों को खरीदें और बेचें।",
    addListing: "सूची जोड़ें",
    allCategories: "सभी श्रेणियाँ",
    seeds: "बीज",
    fertilisers: "उर्वरक",
    tools: "उपकरण",
    searchPlaceholder: "बाज़ार खोजें...",
    pesticides: "कीटनाशक",
    organicCropNutrition: "जैविक फसल पोषण",
    toolsAndMachinery: "उपकरण और मशीनरी",
  },
  or: {
    login: 'ଲଗଇନ୍ କରନ୍ତୁ',
    register: 'ପଞ୍ଜିକରଣ କରନ୍ତୁ',
    phoneNumber: 'ଫୋନ୍ ନମ୍ବର',
    enterPhoneNumber: 'ଆପଣଙ୍କ ଫୋନ୍ ନମ୍ବର ଦିଅନ୍ତୁ',
    sendOtp: 'OTP ପଠାନ୍ତୁ',
    enterOtp: '୬-ଅଙ୍କ ବିଶିଷ୍ଟ OTP ଦିଅନ୍ତୁ',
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
    telugu: 'తెలుగు (Telugu)',
    chatbotMicOn: 'ଶୁଣୁଛି...',
    chatbotMicOff: 'କହିବା ପାଇଁ ମାଇକ୍ କ୍ଲିକ୍ କରନ୍ତୁ',
    chatbotSpeakerOn: 'ଧ୍ୱନି ଚାଲୁ ଅଛି',
    chatbotSpeakerOff: 'ଧ୍ୱନି ବନ୍ଦ ଅଛି',

    // Dashboard
    welcome: "ସ୍ୱାଗତ, {{name}}",
    farmOverview: "ଆଜି ପାଇଁ ଆପଣଙ୍କ ଫାର୍ମର ସମୀକ୍ଷା ଏଠାରେ ଅଛି।",

    // Weather Widget
    todaysWeather: "ଆଜିର ପାଣିପାଗ",
    clearSkies: "ନିର୍ମଳ ଆକାଶ",
    rainfallChance: "ବର୍ଷା ସମ୍ଭାବନା: 5%",
    weatherLocation: "ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା",
    feelsLike: "ଅନୁଭବ ହେଉଛି",
    humidity: "ଆର୍ଦ୍ରତା",
    wind: "ପବନ",
    fiveDayForecast: "୫-ଦିନିଆ ପୂର୍ବାନୁମାନ",

    // Quick Actions
    quickActions: "ଶୀଘ୍ର କାର୍ଯ୍ୟ",
    cropRecommendations: "ଫସଲ ସୁପାରିଶ",
    aiDrivenSuggestions: "AI-ଚାଳିତ ଫସଲ ପରାମର୍ଶ",
    diseaseDetector: "ରୋଗ ଚିହ୍ନଟକାରୀ",
    identifyPlantDiseases: "ଉଦ୍ଭିଦ ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ",
    marketPredictor: "ବଜାର ପୂର୍ବାନୁମାନକାରୀ",
    forecastMarketPrices: "ବଜାର ମୂଲ୍ୟର ପୂର୍ବାନୁମାନ କରନ୍ତୁ",
    smartIrrigation: "ସ୍ମାର୍ଟ ଜଳସେଚନ",
    wateringAdvice: "ଜଳସେଚନ ପରାମର୍ଶ",
    aiWateringAdvice: "ଆଜିର ପାଣିପାଗ ଉପରେ ଆଧାରିତ AI-ଚାଳିତ ପରାମର୍ଶ।",
    cropGuide: "ଫସଲ ଗାଇଡ୍",
    learnAboutCrops: "ବିଭିନ୍ନ ଫସଲ ବିଷୟରେ ଜାଣନ୍ତୁ",
    marketplace: "ବଜାର",
    buySellGoods: "ଜିନିଷ କିଣ/ବିକ୍ରି କର",

    // Soil Health Passport
    soilHealthPassport: "ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ ପାସପୋର୍ଟ",
    overallScore: "ନିକଟ ଅତୀତର ପରୀକ୍ଷା ଉପରେ ଆଧାରିତ ସାମଗ୍ରିକ ସ୍କୋର୍।",
    tipSoil: "ଟିପ୍ପଣୀ: ସ୍କୋର୍ ଉନ୍ନତି ପାଇଁ ଜୈବିକ କମ୍ପୋଷ୍ଟ ମିଶାନ୍ତୁ।",
    basedOnNPK: "N, P, K ସ୍ତର ଉପରେ ଆଧାରିତ।",

    // Community Preview
    community: "ସମ୍ପ୍ରଦାୟ",
    latestFromFarmers: "ସାଥୀ କୃଷକମାନଙ୍କଠାରୁ ନୂତନ।",
    viewAll: "ସବୁ ଦେଖନ୍ତୁ",

    // Header
    notifications: "ସୂଚନା",
    myAccount: "ମୋର ଖାତା",
    profile: "ପ୍ରୋଫାଇଲ୍",
    logout: "ଲଗ୍ ଆଉଟ୍",

    // Bottom Nav
    home: "ହୋମ୍",
    market: "ବଜାର",
    
    // Crop Recommendation Page
    cropRecommendationTitle: "ଫସଲ ସୁପାରିଶ",
    cropRecommendationDesc: "ଲଗାଇବା ପାଇଁ ସର୍ବୋତ୍ତମ ଫସଲ ପାଇଁ AI-ଚାଳିତ ସୁପାରିଶ ଗ୍ରହଣ କରନ୍ତୁ।",
    enterDetails: "ବିବରଣୀ ପ୍ରବେଶ କରନ୍ତୁ",
    enterDetailsDesc: "ଏକ ସଠିକ୍ ସୁପାରିଶ ପାଇଁ ନିମ୍ନଲିଖିତ ସୂଚନା ପ୍ରଦାନ କରନ୍ତୁ।",
    weatherConditions: "ପାଣିପାଗ ଅବସ୍ଥା",
    soilHealth: "ମାଟିର ସ୍ୱାସ୍ଥ୍ୟ",
    getRecommendation: "ସୁପାରିଶ ପାଆନ୍ତୁ",
    aiRecommendation: "AI ସୁପାରିଶ",
    aiRecommendationDesc: "ଆମର AI ଆପଣଙ୍କ ପାଇଁ ନିମ୍ନଲିଖିତ ଫସଲଗୁଡିକ ସୁପାରିଶ କରୁଛି।",
    recommendedCrops: "ସୁପାରିଶ କରାଯାଇଥିବା ଫସଲ",
    expectedYield: "ଆଶା କରାଯାଉଥିବା ଅମଳ",
    estimatedProfit: "ଆନୁମାନିକ ଲାଭ",
    recommendationsAppearHere: "ଆପଣଙ୍କ ଫସଲ ସୁପାରିଶ ଏଠାରେ ଦେଖାଯିବ।",
    
    // Disease Detector Page
    diseaseDetectorTitle: "ଉଦ୍ଭିଦ ରୋଗ ଚିହ୍ନଟକାରୀ",
    diseaseDetectorDesc: "ରୋଗ ଚିହ୍ନଟ କରିବା ଏବଂ ପ୍ରତିକାର ସୁପାରିଶ ପାଇବା ପାଇଁ ଏକ ଉଦ୍ଭିଦର ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ।",
    uploadPlantPhoto: "ଉଦ୍ଭିଦ ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ",
    uploadPlantPhotoDesc: "ପ୍ରଭାବିତ ଉଦ୍ଭିଦ ପତ୍ରର ଏକ ସ୍ପଷ୍ଟ ଫଟୋ ବାଛନ୍ତୁ।",
    photo: "ଫଟୋ",
    chooseFile: "ଫାଇଲ୍ ବାଛନ୍ତୁ",
    detectDisease: "ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ",
    aiDiagnosis: "AI ନିଦାନ",
    aiDiagnosisDesc: "ଆମର AI ବିଶେଷଜ୍ଞଙ୍କଠାରୁ ବିଶ୍ଳେଷଣ ଫଳାଫଳ।",
    diseaseDetected: "ରୋଗ ଚିହ୍ନଟ ହୋଇଛି",
    suggestedCure: "ପରାମର୍ଶିତ ପ୍ରତିକାର",
    noDiseaseDetected: "କୌଣସି ରୋଗ ଚିହ୍ନଟ ହୋଇନାହିଁ",
    plantAppearsHealthy: "ଉଦ୍ଭିଦଟି ସୁସ୍ଥ ଥିବା ପରି ମନେହୁଏ।",
    diagnosisAppearsHere: "ଆପଣଙ୍କ ନିଦାନ ଏଠାରେ ଦେଖାଯିବ।",
    noFileSelected: "କୌଣସି ଫାଇଲ୍ ଚୟନ କରାଯାଇ ନାହିଁ",
    selectFileToAnalyze: "ଦୟାକରି ବିଶ୍ଳେଷଣ ପାଇଁ ଏକ ପ୍ରତିଛବି ଫାଇଲ୍ ଚୟନ କରନ୍ତୁ।",
    analysisFailed: "ବିଶ୍ଳେଷଣ ବିଫଳ ହେଲା",
    tryAgain: "କିଛି ଭୁଲ ହୋଇଗଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",

    // Market Predictor Page
    marketPredictorTitle: "ବଜାର ମୂଲ୍ୟ ପୂର୍ବାନୁମାନକାରୀ",
    marketPredictorDesc: "ଆପଣଙ୍କ ଫସଲ ପାଇଁ ସ୍ଥାନୀୟ ମଣ୍ଡିରେ ୭-ଦିନର ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ ପ୍ରାପ୍ତ କରନ୍ତୁ।",
    getPriceForecast: "ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ ପ୍ରାପ୍ତ କରନ୍ତୁ",
    crop: "ଫସଲ",
    mandiLocation: "ଅବସ୍ଥାନ (ମଣ୍ଡି)",
    predictPrices: "ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ କରନ୍ତୁ",
    sevenDayForecast: "୭-ଦିନିଆ ମୂଲ୍ୟ ପୂର୍ବାନୁମାନ",
    predictionsAppearHere: "ପୂର୍ବାନୁମାନ ଏଠାରେ ଦେଖାଯିବ।",
    priceINR: "ମୂଲ୍ୟ (₹)",
    day: "ଦିନ",
    predictedPrice: "ଅନୁମାନିତ ମୂଲ୍ୟ (ପ୍ରତି କେଜି)",
    advice: "ପରାମର୍ଶ",
    sell: "ବିକ୍ରୟ କରନ୍ତୁ",
    hold: "ଧରି ରଖନ୍ତୁ",
    enterCropAndLocation: "ପୂର୍ବାନୁମାନ ଦେଖିବା ପାଇଁ ଏକ ଫସଲ ଏବଂ ଅବସ୍ଥାନ ପ୍ରବେଶ କରନ୍ତୁ।",

    // Community Page
    communityTitle: "କୃଷକ ସମ୍ପ୍ରଦାୟ",
    communityDesc: "ଅନ୍ୟ କୃଷକମାନଙ୍କ ସହିତ ସଂଯୋଗ କରନ୍ତୁ, ଟିପ୍ସ ସେୟାର କରନ୍ତୁ, ଏବଂ ପରାମର୍ଶ ପାଆନ୍ତୁ।",
    shareYourMind: "{{name}}, ଆପଣଙ୍କ ମନରେ କ'ଣ ଅଛି ସେୟାର କରନ୍ତୁ...",
    post: "ପୋଷ୍ଟ କରନ୍ତୁ",
    translateToEnglish: "ଇଂରାଜୀରେ ଅନୁବାଦ କରନ୍ତୁ",
    showOriginal: "ମୂଳ ଦେଖାନ୍ତୁ",
    translationFailed: "ଅନୁବାଦ ବିଫଳ ହେଲା",
    like: "ପସନ୍ଦ",
    comment: "ମନ୍ତବ୍ୟ",
    
    // Profile Page
    myProfile: "ମୋର ପ୍ରୋଫାଇଲ୍",
    manageAccount: "ଆପଣଙ୍କ ଆକାଉଣ୍ଟ୍ ବିବରଣୀ ଦେଖନ୍ତୁ ଏବଂ ପରିଚାଳନା କରନ୍ତୁ।",
    editProfile: "ପ୍ରୋଫାଇଲ୍ ସମ୍ପାଦନା କରନ୍ତୁ",
    saveChanges: "ପରିବର୍ତ୍ତନଗୁଡିକୁ ସଂରକ୍ଷଣ କରନ୍ତୁ",
    cancel: "ବାତିଲ କରନ୍ତୁ",

    // Crop Guide Page
    cropGuideTitle: "ଫସଲ ଗାଇଡ୍",
    cropGuideDesc: "ବିଭିନ୍ନ ଫସଲ, ସେମାନଙ୍କର ବଢିବା ପରିସ୍ଥିତି, ଏବଂ ସର୍ବୋତ୍ତମ ଅଭ୍ୟାସ ବିଷୟରେ ଜାଣନ୍ତୁ।",
    rice: "ଧାନ",
    riceDesc: "ପର୍ଯ୍ୟାପ୍ତ ଜଳ ଏବଂ ଶ୍ରମ ଆବଶ୍ୟକ କରେ। ଟ୍ରପିକାଲ୍ ଜଳବାୟୁରେ ବନ୍ୟା ପ୍ଲାବିତ ଧାନ କ୍ଷେତରେ ସର୍ବୋତ୍ତମ ଭାବରେ ବଢେ।",
    wheat: "ଗହମ",
    wheatDesc: "ଏକ ମୁଖ୍ୟ ଶସ୍ୟ ଯାହା ବିଶ୍ୱବ୍ୟାପୀ ଚାଷ କରାଯାଏ। ସମଶୀତୋଷ୍ଣ ଜଳବାୟୁ ଏବଂ ଭଲ ଭାବରେ ଜଳ ନିଷ୍କାସିତ ମାଟି ପସନ୍ଦ କରେ।",
    tomatoes: "ଟମାଟୋ",
    tomatoesDesc: "ଲୋକପ୍ରିୟ ଫଳ ପନିପରିବା। ବହୁତ ସୂର୍ଯ୍ୟ କିରଣ ଆବଶ୍ୟକ କରେ ଏବଂ କ୍ଷେତରେ କିମ୍ବା ଗ୍ରୀନହାଉସରେ ଚାଷ କରାଯାଇପାରେ।",
    potatoes: "ଆଳୁ",
    potatoesDesc: "ବହୁମୁଖୀ କନ୍ଦା ଫସଲ। ଢିଲା, ବାଲିଆ ମାଟି ସହିତ ଥଣ୍ଡା ଜଳବାୟୁରେ ଭଲ ଭାବରେ ବଢେ।",

    // Marketplace
    marketplaceTitle: "କୃଷକ ବଜାର",
    marketplaceDesc: "ଆପଣଙ୍କ ସମ୍ପ୍ରଦାୟ ମଧ୍ୟରେ କୃଷି ଉତ୍ପାଦ କିଣନ୍ତୁ ଏବଂ ବିକ୍ରୟ କରନ୍ତୁ।",
    addListing: "ତାଲିକା ଯୋଡନ୍ତୁ",
    allCategories: "ସମସ୍ତ ଶ୍ରେଣୀ",
    seeds: "ବିହନ",
    fertilisers: "ସାର",
    tools: "ଉପକରଣ",
    searchPlaceholder: "ବଜାର ଖୋଜନ୍ତୁ...",
    pesticides: "କୀଟନାଶକ",
    organicCropNutrition: "ଜୈବିକ ଫସଲ ପୋଷଣ",
    toolsAndMachinery: "ଉପକରଣ ଏବଂ ଯନ୍ତ୍ରପାତି",
  },
  te: {
    login: 'లాగిన్',
    register: 'నమోదు చేసుకోండి',
    phoneNumber: 'ఫోన్ నంబర్',
    enterPhoneNumber: 'మీ ఫోన్ నంబర్‌ను నమోదు చేయండి',
    sendOtp: 'OTP పంపు',
    enterOtp: '6-అంకెల OTPని నమోదు చేయండి',
    verifyOtp: 'OTPని ధృవీకరించి లాగిన్ చేయండి',
    fullName: 'పూర్తి పేరు',
    enterFullName: 'మీ పేరు నమోదు చేయండి',
    location: 'గ్రామం / ప్రదేశం',
    enterLocation: 'మీ గ్రామం',
    orContinueWith: 'లేదా దీనితో కొనసాగండి',
    google: 'Google',
    otpSentTitle: 'OTP పంపబడింది',
    otpSentDescription: 'మీ ఫోన్ నంబర్‌కు OTP పంపబడింది.',
    loginSuccessTitle: 'లాగిన్ విజయవంతమైంది',
    loginSuccessDescription: 'ఫార్మ్‌గైడ్‌కు తిరిగి స్వాగతం!',
    registrationSuccessTitle: 'నమోదు విజయవంతమైంది',
    registrationSuccessDescription: 'మీ ఖాతా సృష్టించబడింది.',
    googleSignInTitle: 'Googleతో సైన్ ఇన్ అవుతోంది...',
    english: 'English',
    hindi: 'हिंदी (Hindi)',
    odia: 'ଓଡ଼ିଆ (Odia)',
    telugu: 'తెలుగు (Telugu)',
    chatbotMicOn: 'వినడం జరుగుతోంది...',
    chatbotMicOff: 'మాట్లాడటానికి మైక్‌పై క్లిక్ చేయండి',
    chatbotSpeakerOn: 'సౌండ్ ఆన్‌లో ఉంది',
    chatbotSpeakerOff: 'సౌండ్ ఆఫ్‌లో ఉంది',

    // Dashboard
    welcome: "స్వాగతం, {{name}}",
    farmOverview: "ఈ రోజు మీ వ్యవసాయ క్షేత్రం యొక్క tổng quan ఇక్కడ ఉంది.",
    
    // Header
    notifications: "ప్రకటనలు",
    myAccount: "నా ఖాతా",
    profile: "ప్రొఫైల్",
    logout: "లాగ్ అవుట్",

    // Bottom Nav
    home: "హోమ్",
    market: "మార్కెట్",
    community: "సంఘం",

    // Quick Actions
    marketplace: "మార్కెట్ స్థలం",
    buySellGoods: "వస్తువులు కొనండి/అమ్మండి",

    // Marketplace
    marketplaceTitle: "రైతు బజార్",
    marketplaceDesc: "మీ సంఘంలో వ్యవసాయ ఉత్పత్తులను కొనండి మరియు అమ్మండి.",
    addListing: "లిస్టింగ్ జోడించండి",
    allCategories: "అన్ని వర్గాలు",
    seeds: "విత్తనాలు",
    fertilisers: "ఎరువులు",
    tools: "సాధనాలు",
    searchPlaceholder: "మార్కెట్ స్థలంలో శోధించండి...",
    pesticides: "పురుగుమందులు",
    organicCropNutrition: "సేంద్రీయ పంట పోషణ",
    toolsAndMachinery: "పనిముట్లు & యంత్రాలు",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, values?: {[key: string]: string | number}): string => {
    let translation = translations[language][key] || translations['en'][key] || key;
    if (values) {
      Object.keys(values).forEach(valueKey => {
        translation = translation.replace(`{{${valueKey}}}`, String(values[valueKey]));
      });
    }
    return translation;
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

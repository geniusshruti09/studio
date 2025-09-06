import { config } from 'dotenv';
config();

import '@/ai/flows/crop-recommendation.ts';
import '@/ai/flows/detect-plant-disease.ts';
import '@/ai/flows/predict-market-prices.ts';
import '@/ai/flows/translate-community-posts.ts';
import '@/ai/flows/community-translation-flow.ts';
import '@/ai/flows/crop-recommendation-flow.ts';
import '@/ai/flows/market-prediction-flow.ts';
import '@/ai/flows/disease-detection-flow.ts';
import '@/ai/flows/farm-guide-chatbot-flow.ts';

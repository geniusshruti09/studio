
// src/ai/flows/farm-guide-chatbot-flow.ts
'use server';

/**
 * @fileOverview A helpful chatbot for the FarmGuide application.
 *
 * This file defines a Genkit flow for an AI assistant that can answer user questions
 * about the app's functionality and general farming topics in multiple languages.
 *
 * @exports askFarmGuideAssistant - Function to interact with the chatbot.
 * @exports FarmGuideAssistantInput - Input type for the chatbot function.
 * @exports FarmGuideAssistantOutput - Output type for the chatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FarmGuideAssistantInputSchema = z.object({
  question: z.string().describe('The user\'s question to the assistant.'),
  language: z.string().describe('The language the user is speaking in (e.g., "en", "hi", "or", "te").'),
});
export type FarmGuideAssistantInput = z.infer<typeof FarmGuideAssistantInputSchema>;

const FarmGuideAssistantOutputSchema = z.object({
  answer: z.string().describe('The assistant\'s helpful answer in the requested language.'),
});
export type FarmGuideAssistantOutput = z.infer<typeof FarmGuideAssistantOutputSchema>;

export async function askFarmGuideAssistant(
  input: FarmGuideAssistantInput
): Promise<FarmGuideAssistantOutput> {
  return farmGuideAssistantFlow(input);
}

const farmGuideAssistantPrompt = ai.definePrompt({
  name: 'farmGuideAssistantPrompt',
  input: {
    schema: FarmGuideAssistantInputSchema,
  },
  output: {
    schema: FarmGuideAssistantOutputSchema,
  },
  prompt: `You are the "FarmGuide Assistant", a friendly and knowledgeable AI helper for the FarmGuide application.

Your primary role is to help farmers by answering their questions. You can answer questions about:
1.  **How to use the FarmGuide app:** Explain features like Crop Recommendation, Disease Detector, Market Predictor, and the Community forum.
2.  **General farming advice:** Provide tips on topics like soil health, irrigation, pest control, and crop cycles.

You MUST respond in the user's specified language.
The user is speaking in: {{language}}

Keep your answers concise, clear, and easy to understand for a non-technical audience. Always be encouraging and supportive.

Here is the user's question:
"{{{question}}}"

Provide a direct and helpful answer in {{language}}.`,
});

const farmGuideAssistantFlow = ai.defineFlow(
  {
    name: 'farmGuideAssistantFlow',
    inputSchema: FarmGuideAssistantInputSchema,
    outputSchema: FarmGuideAssistantOutputSchema,
  },
  async input => {
    const {output} = await farmGuideAssistantPrompt(input);
    return output!;
  }
);

// src/ai/flows/community-translation-flow.ts
'use server';

/**
 * @fileOverview AI-powered translation of community posts for the FarmGuide application.
 *
 * This file defines a Genkit flow to translate community posts from any language to a target language specified by the user.
 * It exports the `communityPostTranslation` function, which takes the post content and target language as input,
 * and returns the translated post content.
 *
 * @exports communityPostTranslation - Function to translate a community post.
 * @exports CommunityPostTranslationInput - Input type for the translation function.
 * @exports CommunityPostTranslationOutput - Output type for the translation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the translation flow
const CommunityPostTranslationInputSchema = z.object({
  text: z.string().describe('The text content of the community post to translate.'),
  targetLanguage: z.string().describe('The target language for the translation (e.g., en, hi, or or).'),
});
export type CommunityPostTranslationInput = z.infer<typeof CommunityPostTranslationInputSchema>;

// Define the output schema for the translation flow
const CommunityPostTranslationOutputSchema = z.object({
  translatedText: z.string().describe('The translated text content of the community post.'),
});
export type CommunityPostTranslationOutput = z.infer<typeof CommunityPostTranslationOutputSchema>;

// Exported function to translate community posts
export async function communityPostTranslation(
  input: CommunityPostTranslationInput
): Promise<CommunityPostTranslationOutput> {
  return communityPostTranslationFlow(input);
}

// Define the prompt for the translation
const communityPostTranslationPrompt = ai.definePrompt({
  name: 'communityPostTranslationPrompt',
  input: {
    schema: CommunityPostTranslationInputSchema,
  },
  output: {
    schema: CommunityPostTranslationOutputSchema,
  },
  prompt: `Translate the following text to {{targetLanguage}}:

  {{text}}`,
});

// Define the Genkit flow for translating community posts
const communityPostTranslationFlow = ai.defineFlow(
  {
    name: 'communityPostTranslationFlow',
    inputSchema: CommunityPostTranslationInputSchema,
    outputSchema: CommunityPostTranslationOutputSchema,
  },
  async input => {
    const {output} = await communityPostTranslationPrompt(input);
    return output!;
  }
);

// src/ai/flows/translate-community-posts.ts
'use server';

/**
 * @fileOverview AI-powered translation of community posts.
 *
 * This file defines a Genkit flow to translate community posts from one language to another.
 * It exports the `translateCommunityPost` function, which takes the post content and target language as input,
 * and returns the translated post content.
 *
 * @exports translateCommunityPost - Function to translate a community post.
 * @exports TranslateCommunityPostInput - Input type for the translation function.
 * @exports TranslateCommunityPostOutput - Output type for the translation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the translation flow
const TranslateCommunityPostInputSchema = z.object({
  text: z.string().describe('The text content of the community post to translate.'),
  targetLanguage: z.string().describe('The target language for the translation (e.g., en, hi, or or).'),
});
export type TranslateCommunityPostInput = z.infer<typeof TranslateCommunityPostInputSchema>;

// Define the output schema for the translation flow
const TranslateCommunityPostOutputSchema = z.object({
  translatedText: z.string().describe('The translated text content of the community post.'),
});
export type TranslateCommunityPostOutput = z.infer<typeof TranslateCommunityPostOutputSchema>;

// Exported function to translate community posts
export async function translateCommunityPost(
  input: TranslateCommunityPostInput
): Promise<TranslateCommunityPostOutput> {
  return translateCommunityPostFlow(input);
}

// Define the prompt for the translation
const translateCommunityPostPrompt = ai.definePrompt({
  name: 'translateCommunityPostPrompt',
  input: {
    schema: TranslateCommunityPostInputSchema,
  },
  output: {
    schema: TranslateCommunityPostOutputSchema,
  },
  prompt: `Translate the following text to {{targetLanguage}}:

  {{text}}`,
});

// Define the Genkit flow for translating community posts
const translateCommunityPostFlow = ai.defineFlow(
  {
    name: 'translateCommunityPostFlow',
    inputSchema: TranslateCommunityPostInputSchema,
    outputSchema: TranslateCommunityPostOutputSchema,
  },
  async input => {
    const {output} = await translateCommunityPostPrompt(input);
    return output!;
  }
);

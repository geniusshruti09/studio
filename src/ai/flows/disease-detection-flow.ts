// src/ai/flows/disease-detection-flow.ts
'use server';

/**
 * @fileOverview A plant disease detection AI agent that takes an image as input and returns the detected disease and a suggested cure.
 *
 * @exports detectDisease - Function to detect plant disease.
 * @exports DetectDiseaseInput - Input type for the detect disease function.
 * @exports DetectDiseaseOutput - Output type for the detect disease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the flow
const DetectDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type DetectDiseaseInput = z.infer<typeof DetectDiseaseInputSchema>;

// Define the output schema for the flow
const DetectDiseaseOutputSchema = z.object({
  diseaseDetected: z.boolean().describe('Whether a disease is detected or not'),
  diseaseName: z.string().describe('The name of the detected disease, if any.'),
  cure: z.string().describe('Suggested cure for the detected disease, if any.'),
});
export type DetectDiseaseOutput = z.infer<typeof DetectDiseaseOutputSchema>;

// Exported function to translate community posts
export async function detectDisease(
  input: DetectDiseaseInput
): Promise<DetectDiseaseOutput> {
  return detectDiseaseFlow(input);
}

// Define the prompt for the translation
const detectDiseasePrompt = ai.definePrompt({
  name: 'detectDiseasePrompt',
  input: {schema: DetectDiseaseInputSchema},
  output: {schema: DetectDiseaseOutputSchema},
  prompt: `You are an expert in plant pathology. Given an image of a plant, you will determine if the plant has any diseases. If it does, you will identify the disease and suggest a cure.

  Analyze the following plant photo:
  {{media url=photoDataUri}}

  If no disease is detected, indicate that the diseaseDetected field should be false and the other fields should be left blank.
  `,
});

// Define the Genkit flow for translating community posts
const detectDiseaseFlow = ai.defineFlow(
  {
    name: 'detectDiseaseFlow',
    inputSchema: DetectDiseaseInputSchema,
    outputSchema: DetectDiseaseOutputSchema,
  },
  async input => {
    const {output} = await detectDiseasePrompt(input);
    return output!;
  }
);

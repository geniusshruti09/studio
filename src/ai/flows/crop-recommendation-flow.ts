// src/ai/flows/crop-recommendation-flow.ts
'use server';

/**
 * @fileOverview Recommends crops based on weather conditions and soil health.
 *
 * - recommendCrops - A function that recommends crops based on weather conditions and soil health.
 * - CropRecommendationInput - The input type for the recommendCrops function.
 * - CropRecommendationOutput - The return type for the recommendCrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  weatherConditions: z
    .string()
    .describe('The current weather conditions, including temperature, rainfall, and humidity.'),
  soilHealth: z
    .string()
    .describe(
      'The soil health information, including pH level, nutrient content, and moisture level.'
    ),
  farmerLocation: z.string().describe('The location of the farm.'),
});

export type CropRecommendationInput = z.infer<
  typeof CropRecommendationInputSchema
>;

const CropRecommendationOutputSchema = z.object({
  recommendedCrops: z
    .string()
    .describe(
      'A list of recommended crops based on the weather conditions and soil health.'
    ),
  expectedYield: z
    .string()
    .describe('The expected yield for each recommended crop.'),
  estimatedProfit: z
    .string()
    .describe('The estimated profit for each recommended crop.'),
});

export type CropRecommendationOutput = z.infer<
  typeof CropRecommendationOutputSchema
>;

export async function recommendCrops(
  input: CropRecommendationInput
): Promise<CropRecommendationOutput> {
  return recommendCropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the current weather conditions, soil health, and farmer\'s location, recommend the best crops to plant.

Weather Conditions: {{{weatherConditions}}}
Soil Health: {{{soilHealth}}}
Farmer Location: {{{farmerLocation}}}

Consider the local climate, soil type, and market demand when making your recommendations. Provide the expected yield and estimated profit for each crop.

Format your response as follows:

Recommended Crops: [Crop 1], [Crop 2], [Crop 3]
Expected Yield: [Crop 1] - [Yield], [Crop 2] - [Yield], [Crop 3] - [Yield]
Estimated Profit: [Crop 1] - [Profit], [Crop 2] - [Profit], [Crop 3] - [Profit]`,
});

const recommendCropsFlow = ai.defineFlow(
  {
    name: 'recommendCropsFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

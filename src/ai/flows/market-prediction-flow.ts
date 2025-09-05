// src/ai/flows/market-prediction-flow.ts
'use server';

/**
 * @fileOverview An AI agent for predicting market prices and providing sell/hold advice.
 *
 * - predictMarketPrices - A function that handles the market price prediction process.
 * - PredictMarketPricesInput - The input type for the predictMarketPrices function.
 * - PredictMarketPricesOutput - The return type for the predictMarketPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictMarketPricesInputSchema = z.object({
  crop: z.string().describe('The crop for which to predict market prices.'),
  location: z.string().describe('The location (mandi) for which to predict market prices.'),
});
export type PredictMarketPricesInput = z.infer<typeof PredictMarketPricesInputSchema>;

const MarketPredictionSchema = z.object({
  day: z.string().describe('The day for which the price is predicted (e.g., YYYY-MM-DD).'),
  price: z.number().describe('The predicted price per unit (e.g., per kg).'),
  advice: z.enum(['sell', 'hold']).describe('Advice on whether to sell or hold the crop on this day.'),
});

const PredictMarketPricesOutputSchema = z.object({
  predictions: z.array(MarketPredictionSchema).describe('An array of market price predictions for the next 7 days.'),
  summary: z.string().describe('A summary of the market price predictions and overall advice.'),
});
export type PredictMarketPricesOutput = z.infer<typeof PredictMarketPricesOutputSchema>;

export async function predictMarketPrices(input: PredictMarketPricesInput): Promise<PredictMarketPricesOutput> {
  return predictMarketPricesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMarketPricesPrompt',
  input: {schema: PredictMarketPricesInputSchema},
  output: {schema: PredictMarketPricesOutputSchema},
  prompt: `You are an expert in agricultural market analysis. You will provide market price predictions for a given crop and location (mandi) for the next 7 days, along with sell/hold advice for each day.\n\n  Crop: {{{crop}}}\n  Location: {{{location}}}\n\n  Provide the predictions in JSON format. Each prediction should include the day (YYYY-MM-DD), predicted price per unit, and advice ('sell' or 'hold'). Also, include a summary of the predictions and overall advice.\n\n  Today's date is {{currentDate}}.\n  `,
});

const predictMarketPricesFlow = ai.defineFlow(
  {
    name: 'predictMarketPricesFlow',
    inputSchema: PredictMarketPricesInputSchema,
    outputSchema: PredictMarketPricesOutputSchema,
  },
  async input => {
    const currentDate = new Date().toISOString().slice(0, 10);
    const {output} = await prompt({...input, currentDate});
    return output!;
  }
);

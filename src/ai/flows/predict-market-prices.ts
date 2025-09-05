// server/market-predict.ts (or wherever your file is)
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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
  input: { schema: PredictMarketPricesInputSchema },
  output: { schema: PredictMarketPricesOutputSchema },
  prompt: `You are an expert in agricultural market analysis. You will provide market price predictions for a given crop and location (mandi) for the next 7 days, along with sell/hold advice for each day.

  Crop: {{{crop}}}
  Location: {{{location}}}

  Provide the predictions in JSON format. Each prediction should include the day (YYYY-MM-DD), predicted price per unit, and advice ('sell' or 'hold'). Also, include a summary of the predictions and overall advice.

  Today's date is {{currentDate}}.
  `,
});

/**
 * Helper to invoke the prompt in a way compatible with multiple SDK styles.
 * Tries: prompt(...) ; prompt.run(...) ; prompt.invoke(...)
 * Normalizes result: either { output: ... } or direct output.
 */
async function invokePrompt(promptObj: any, payload: any): Promise<any> {
  // Try direct call if promptObj is callable
  try {
    if (typeof promptObj === 'function') {
      const res = await promptObj(payload);
      return res;
    }
  } catch (err) {
    // ignore and try other methods
  }

  // Try .run()
  if (promptObj && typeof promptObj.run === 'function') {
    const res = await promptObj.run(payload);
    return res;
  }

  // Try .invoke()
  if (promptObj && typeof promptObj.invoke === 'function') {
    const res = await promptObj.invoke(payload);
    return res;
  }

  // Try .call() as last resort
  if (promptObj && typeof promptObj.call === 'function') {
    const res = await promptObj.call(payload);
    return res;
  }

  throw new Error('Unable to invoke prompt: no supported invocation method found (tried function/run/invoke/call).');
}

const predictMarketPricesFlow = ai.defineFlow(
  {
    name: 'predictMarketPricesFlow',
    inputSchema: PredictMarketPricesInputSchema,
    outputSchema: PredictMarketPricesOutputSchema,
  },
  async input => {
    const currentDate = new Date().toISOString().slice(0, 10);

    // Invoke the prompt using a helper that handles multiple SDK return shapes
    const rawResult = await invokePrompt(prompt, { ...input, currentDate });

    // Some SDKs return { output: {...} }, others return the output directly.
    const normalizedOutput: PredictMarketPricesOutput =
      (rawResult && rawResult.output) ? rawResult.output : rawResult;

    // Optionally validate/parse with zod to ensure schema compliance (useful in dev)
    const parsed = PredictMarketPricesOutputSchema.parse(normalizedOutput);

    return parsed;
  }
);

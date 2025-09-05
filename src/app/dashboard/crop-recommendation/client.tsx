
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { recommendCrops, type CropRecommendationOutput } from '@/ai/flows/crop-recommendation';
import { Loader2, Trees, DollarSign, Package } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/contexts/language-context';

const formSchema = z.object({
  weatherConditions: z.string().min(1, 'Weather conditions are required.'),
  soilHealth: z.string().min(1, 'Soil health information is required.'),
  farmerLocation: z.string().min(1, 'Location is required.'),
});

export default function CropRecommendationClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CropRecommendationOutput | null>(null);
  const { t } = useLanguage();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weatherConditions: 'Sunny, 28°C, 60% humidity, 5mm rainfall expected',
      soilHealth: 'Loamy soil, pH 6.5, good nitrogen levels',
      farmerLocation: 'Bhubaneswar, Odisha',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    const recommendation = await recommendCrops(values);
    setResult(recommendation);
    setLoading(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('enterDetails')}</CardTitle>
          <CardDescription>{t('enterDetailsDesc')}</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="weatherConditions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('weatherConditions')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sunny, 30°C, 70% humidity" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="soilHealth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('soilHealth')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Loamy soil, pH 6.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="farmerLocation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('location')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Cuttack, Odisha" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('getRecommendation')}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>{t('aiRecommendation')}</CardTitle>
          <CardDescription>{t('aiRecommendationDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-6 w-1/2" />
            </div>
          )}
          {result && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-md"><Trees className="h-6 w-6 text-primary" /></div>
                <div>
                  <h3 className="font-semibold">{t('recommendedCrops')}</h3>
                  <p className="text-muted-foreground">{result.recommendedCrops}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-md"><Package className="h-6 w-6 text-primary" /></div>
                <div>
                  <h3 className="font-semibold">{t('expectedYield')}</h3>
                  <p className="text-muted-foreground">{result.expectedYield}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-md"><DollarSign className="h-6 w-6 text-primary" /></div>
                <div>
                  <h3 className="font-semibold">{t('estimatedProfit')}</h3>
                  <p className="text-muted-foreground">{result.estimatedProfit}</p>
                </div>
              </div>
            </div>
          )}
          {!loading && !result && (
            <p className="text-muted-foreground text-center py-10">
              {t('recommendationsAppearHere')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

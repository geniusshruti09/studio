
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { predictMarketPrices, type PredictMarketPricesOutput } from '@/ai/flows/predict-market-prices';
import { Loader2, BellPlus } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { useLanguage } from '@/contexts/language-context';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  crop: z.string().min(1, 'Crop name is required.'),
  location: z.string().min(1, 'Location is required.'),
});

export default function MarketPredictorClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictMarketPricesOutput | null>(null);
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const chartConfig = {
    price: {
      label: t('priceINR'),
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: 'Tomato',
      location: 'Bhubaneswar Mandi',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const prediction = await predictMarketPrices(values);
      setResult(prediction);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not fetch market predictions. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleGetAlerts = () => {
    const values = form.getValues();
    toast({
      title: 'Alerts Enabled',
      description: `You will now receive notifications for ${values.crop} in ${values.location}.`,
    });
  };

  const formattedData = result?.predictions.map(p => ({
    ...p,
    day: format(new Date(p.day), 'MMM d'),
  }));

  return (
    <div className="space-y-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>{t('getPriceForecast')}</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="crop"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('crop')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Potato" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('mandiLocation')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Cuttack Mandi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex-col sm:flex-row items-start sm:items-center gap-2">
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('predictPrices')}
              </Button>
              <Button type="button" variant="outline" onClick={handleGetAlerts} disabled={!form.formState.isValid}>
                <BellPlus className="mr-2 h-4 w-4" />
                Get Price Alerts
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('sevenDayForecast')}</CardTitle>
          <CardDescription>
            {result ? result.summary : t('predictionsAppearHere')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading && <Skeleton className="h-[250px] w-full" />}
          {result && formattedData && (
            <>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart accessibilityLayer data={formattedData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    width={30}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar dataKey="price" fill="var(--color-price)" radius={8} />
                </BarChart>
              </ChartContainer>

              <div className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('day')}</TableHead>
                      <TableHead className="text-right">{t('predictedPrice')}</TableHead>
                      <TableHead className="text-right">{t('advice')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.predictions.map((p) => (
                      <TableRow key={p.day}>
                        <TableCell className="font-medium">{format(new Date(p.day), 'EEEE, MMM d')}</TableCell>
                        <TableCell className="text-right">₹{p.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={p.advice === 'sell' ? 'default' : 'secondary'} className={p.advice === 'sell' ? 'bg-green-600' : 'bg-amber-500'}>
                            {t(p.advice)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
          {!loading && !result && (
            <div className="flex items-center justify-center h-[250px]">
              <p className="text-muted-foreground">{t('enterCropAndLocation')}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

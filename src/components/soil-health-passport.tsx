
"use client"

import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, LabelList, RadialBar, RadialBarChart } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import { useLanguage } from '@/contexts/language-context';

const chartData = [{ month: 'january', desktop: 78 }];

const chartConfig = {
  desktop: {
    label: 'Soil Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const SoilHealthPassport = () => {
  const { t } = useLanguage();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('soilHealthPassport')}</CardTitle>
        <CardDescription>{t('overallScore')}</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-48"
        >
          <RadialBarChart
            data={chartData}
            startAngle={-90}
            endAngle={270}
            innerRadius="70%"
            outerRadius="110%"
            barSize={20}
          >
            <RadialBar
              dataKey="desktop"
              background={{ fill: 'hsl(var(--muted))' }}
              roundCaps
            >
              <LabelList
                position="center"
                content={({ viewBox }) => (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                    }}
                  >
                    <span className="text-4xl font-bold text-primary">
                      {chartData[0].desktop}
                    </span>
                    <span className="text-sm text-muted-foreground">/ 100</span>
                  </div>
                )}
              />
            </RadialBar>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          {t('tipSoil')}
        </div>
        <div className="leading-none text-muted-foreground">
          {t('basedOnNPK')}
        </div>
      </CardFooter>
    </Card>
  );
};

export default SoilHealthPassport;

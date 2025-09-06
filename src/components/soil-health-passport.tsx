
"use client"

import * as React from 'react';
import { Pie, PieChart, Cell, Tooltip, LabelList } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { useLanguage } from '@/contexts/language-context';

const soilData = [
  { nutrient: 'nitrogen', value: 45, fill: 'hsl(var(--chart-1))' },
  { nutrient: 'phosphorus', value: 25, fill: 'hsl(var(--chart-2))' },
  { nutrient: 'potassium', value: 15, fill: 'hsl(var(--chart-3))' },
  { nutrient: 'organicMatter', value: 15, fill: 'hsl(var(--chart-4))' },
];

const chartConfig = {
  value: {
    label: 'Value',
  },
  nitrogen: {
    label: 'Nitrogen (N)',
    color: 'hsl(var(--chart-1))',
  },
  phosphorus: {
    label: 'Phosphorus (P)',
    color: 'hsl(var(--chart-2))',
  },
  potassium: {
    label: 'Potassium (K)',
    color: 'hsl(var(--chart-3))',
  },
  organicMatter: {
    label: 'Organic Matter',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;


const SoilHealthPassport = () => {
  const { t } = useLanguage();
  const totalValue = React.useMemo(() => {
    return soilData.reduce((acc, curr) => acc + curr.value, 0);
  }, []);

  return (
    <Card>
      <CardHeader className="items-center pb-0">
        <CardTitle>{t('soilHealthPassport')}</CardTitle>
        <CardDescription>{t('basedOnNPK')}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
         <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-48"
        >
          <PieChart>
             <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="nutrient" />}
            />
            <Pie
              data={soilData}
              dataKey="value"
              nameKey="nutrient"
              innerRadius={60}
              strokeWidth={5}
            >
                <LabelList
                    dataKey="nutrient"
                    position="center"
                    content={({ viewBox }) => {
                        if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                            return (
                                <text
                                    x={viewBox.cx}
                                    y={viewBox.cy}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                >
                                    <tspan
                                        x={viewBox.cx}
                                        y={(viewBox.cy || 0) - 10}
                                        className="text-2xl font-bold fill-foreground"
                                    >
                                        Good
                                    </tspan>
                                    <tspan
                                        x={viewBox.cx}
                                        y={(viewBox.cy || 0) + 10}
                                        className="text-sm fill-muted-foreground"
                                    >
                                        Overall Score
                                    </tspan>
                                </text>
                            );
                        }
                    }}
                />
                 {soilData.map((entry) => (
                    <Cell key={`cell-${entry.nutrient}`} fill={entry.fill} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
       <CardFooter className="flex-col gap-2 text-sm pt-4">
        <div className="flex w-full items-center justify-center gap-2 font-medium leading-none">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[--color-nitrogen]"></div>Nitrogen: High</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[--color-phosphorus]"></div>Phosphorus: Good</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[--color-potassium]"></div>Potassium: Low</div>
        </div>
        <div className="leading-none text-muted-foreground">
          {t('tipSoil')}
        </div>
      </CardFooter>
    </Card>
  );
};

export default SoilHealthPassport;

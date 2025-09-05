
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sprout, ScanLine, LineChart, Droplets, Bug } from 'lucide-react';

const actions = [
  {
    title: 'Crop Recommendations',
    href: '/dashboard/crop-recommendation',
    icon: Sprout,
    description: 'AI-driven crop suggestions',
  },
  {
    title: 'Disease Detector',
    href: '/dashboard/disease-detector',
    icon: ScanLine,
    description: 'Identify plant diseases',
  },
  {
    title: 'Market Predictor',
    href: '/dashboard/market-predictor',
    icon: LineChart,
    description: 'Forecast market prices',
  },
  {
    title: 'Smart Irrigation',
    href: '#',
    icon: Droplets,
    description: 'Watering advice (coming soon)',
  },
];

const QuickActions = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {actions.map(({ title, href, icon: Icon, description }) => (
            <Link key={title} href={href} passHref>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg h-full text-center hover:bg-muted/50 transition-colors">
                <Icon className="w-10 h-10 mb-2 text-primary" />
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;

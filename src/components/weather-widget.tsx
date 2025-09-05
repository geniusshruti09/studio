
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Cloud, CloudRain, CloudDrizzle, CloudSun } from 'lucide-react';

const forecast = [
  { day: 'Tue', Icon: CloudSun, temp: '28°' },
  { day: 'Wed', Icon: Sun, temp: '32°' },
  { day: 'Thu', Icon: CloudRain, temp: '25°' },
  { day: 'Fri', Icon: CloudDrizzle, temp: '26°' },
  { day: 'Sat', Icon: Cloud, temp: '29°' },
];

const WeatherWidget = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Weather</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <Sun className="w-16 h-16 text-accent" />
            <div>
              <div className="text-5xl font-bold">30°C</div>
              <div className="text-muted-foreground">Clear Skies</div>
              <div className="text-sm text-muted-foreground">Rainfall Chance: 5%</div>
            </div>
          </div>
          <div className="flex-1 w-full border-t sm:border-t-0 sm:border-l pt-6 sm:pt-0 sm:pl-6">
            <div className="grid grid-cols-5 gap-2 text-center">
              {forecast.map(({ day, Icon, temp }) => (
                <div key={day} className="flex flex-col items-center gap-1">
                  <span className="text-sm font-medium text-muted-foreground">{day}</span>
                  <Icon className="w-8 h-8 text-foreground" />
                  <span className="font-bold">{temp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherWidget;

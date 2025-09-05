
import MarketPredictorClient from './client';

export default function MarketPredictorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          Market Price Predictor
        </h1>
        <p className="text-muted-foreground">
          Get 7-day price forecasts for your crops at local mandis.
        </p>
      </div>
      <MarketPredictorClient />
    </div>
  );
}

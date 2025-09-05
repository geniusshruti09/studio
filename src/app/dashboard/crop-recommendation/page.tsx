
import CropRecommendationClient from './client';

export default function CropRecommendationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          Crop Recommendation
        </h1>
        <p className="text-muted-foreground">
          Get AI-powered recommendations for the best crops to plant.
        </p>
      </div>
      <CropRecommendationClient />
    </div>
  );
}

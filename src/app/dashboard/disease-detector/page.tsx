
import DiseaseDetectorClient from './client';

export default function DiseaseDetectorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          Plant Disease Detector
        </h1>
        <p className="text-muted-foreground">
          Upload a photo of a plant to detect diseases and get cure recommendations.
        </p>
      </div>
      <DiseaseDetectorClient />
    </div>
  );
}


"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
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
import { Label } from '@/components/ui/label';
import { detectPlantDisease, type DetectPlantDiseaseOutput } from '@/ai/flows/detect-plant-disease';
import { Loader2, Upload, Leaf, ShieldPlus, AlertTriangle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';

export default function DiseaseDetectorClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectPlantDiseaseOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) {
      toast({
        variant: 'destructive',
        title: t('noFileSelected'),
        description: t('selectFileToAnalyze'),
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const diagnosis = await detectPlantDisease({ photoDataUri: preview });
      setResult(diagnosis);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: t('analysisFailed'),
        description: t('tryAgain'),
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('uploadPlantPhoto')}</CardTitle>
          <CardDescription>{t('uploadPlantPhotoDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="plant-photo">{t('photo')}</Label>
            <Input id="plant-photo" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
            <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              {t('chooseFile')}
            </Button>
          </div>
          {preview && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
              <Image src={preview} alt="Plant preview" fill className="object-cover" />
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={handleSubmit} disabled={loading || !file}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('detectDisease')}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('aiDiagnosis')}</CardTitle>
          <CardDescription>{t('aiDiagnosisDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-12 w-full" />
            </div>
          )}
          {result && (
            <div className="space-y-4">
              {result.diseaseDetected ? (
                <>
                  <div className="flex items-center gap-3 text-destructive">
                    <div className="p-2 bg-destructive/10 rounded-md"><AlertTriangle className="h-6 w-6" /></div>
                    <div>
                      <h3 className="font-semibold">{t('diseaseDetected')}</h3>
                      <p className="font-bold">{result.diseaseName}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-md"><ShieldPlus className="h-6 w-6 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold">{t('suggestedCure')}</h3>
                      <p className="text-muted-foreground">{result.cure}</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3 text-primary">
                  <div className="p-2 bg-primary/10 rounded-md"><Leaf className="h-6 w-6" /></div>
                  <div>
                    <h3 className="font-semibold">{t('noDiseaseDetected')}</h3>
                    <p className="text-muted-foreground">{t('plantAppearsHealthy')}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          {!loading && !result && (
            <p className="text-muted-foreground text-center py-10">
              {t('diagnosisAppearsHere')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

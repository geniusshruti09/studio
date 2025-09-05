
"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, MapPin, Phone, LogOut } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export default function ProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
       <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          {t('myProfile')}
        </h1>
        <p className="text-muted-foreground">
          {t('manageAccount')}
        </p>
      </div>
      <Card>
        <CardHeader className="items-center text-center">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src="https://picsum.photos/200" alt="Farmer John" data-ai-hint="farmer portrait" />
            <AvatarFallback>FJ</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">Farmer John</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <User className="h-5 w-5 text-muted-foreground" />
            <span>Farmer John</span>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-5 w-5 text-muted-foreground" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <span>Bhubaneswar, Odisha</span>
          </div>
          <Button onClick={handleLogout} variant="outline" className="w-full mt-4">
            <LogOut className="mr-2 h-4 w-4" />
            {t('logout')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

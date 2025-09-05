
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from '@/contexts/language-context';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.902,35.61,44,29.592,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg>
);

const AuthForm = () => {
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending OTP
    setOtpSent(true);
    toast({
      title: t('otpSentTitle'),
      description: t('otpSentDescription'),
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP verification
    toast({
      title: t('loginSuccessTitle'),
      description: t('loginSuccessDescription'),
    });
    router.push('/dashboard');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t('registrationSuccessTitle'),
      description: t('registrationSuccessDescription'),
    });
    router.push('/dashboard');
  };
  
  const handleGoogleSignIn = () => {
    toast({
      title: t('googleSignInTitle'),
    });
    // Simulate Google sign-in
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  return (
    <Card className="w-full max-w-sm shadow-xl bg-card/80 backdrop-blur-sm">
      <Tabs defaultValue="login">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">{t('login')}</TabsTrigger>
          <TabsTrigger value="register">{t('register')}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <form onSubmit={otpSent ? handleLogin : handleSendOtp}>
            <CardContent className="space-y-4 pt-6">
              {!otpSent ? (
                <div className="space-y-2">
                  <Label htmlFor="phone-login">{t('phoneNumber')}</Label>
                  <Input id="phone-login" type="tel" placeholder={t('enterPhoneNumber')} required />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="otp">{t('enterOtp')}</Label>
                  <Input id="otp" type="text" inputMode="numeric" maxLength={4} placeholder="1234" required />
                </div>
              )}
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button type="submit" className="w-full">
                {otpSent ? t('verifyOtp') : t('sendOtp')}
              </Button>
            </CardFooter>
          </form>
        </TabsContent>
        <TabsContent value="register">
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="name">{t('fullName')}</Label>
                <Input id="name" placeholder={t('enterFullName')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone-register">{t('phoneNumber')}</Label>
                <Input id="phone-register" type="tel" placeholder={t('enterPhoneNumber')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">{t('location')}</Label>
                <Input id="location" placeholder={t('enterLocation')} required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">{t('register')}</Button>
            </CardFooter>
          </form>
        </TabsContent>
      </Tabs>
      <div className="relative p-6 pt-0">
        <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">{t('orContinueWith')}</span>
        </div>
      </div>
      <CardFooter>
        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
            <GoogleIcon className="mr-2" /> {t('google')}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuthForm;


"use client";

import React, {useState, useEffect, useRef} from 'react';
import {useRouter} from 'next/navigation';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
  type User,
} from 'firebase/auth';
import {doc, setDoc, getDoc} from 'firebase/firestore';
import {ref, uploadBytes, getDownloadURL} from 'firebase/storage';
import {app, isConfigured, db, storage, auth} from '@/lib/firebase';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardFooter} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {useToast} from '@/hooks/use-toast';
import {useLanguage} from '@/contexts/language-context';
import {Loader2, AlertTriangle, Camera} from 'lucide-react';
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert';
import Image from 'next/image';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="24px"
    height="24px"
    {...props}
  >
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.902,35.61,44,29.592,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

type RegistrationStep = 'phone_input' | 'otp_input' | 'details_input';

const AuthForm = () => {
  const router = useRouter();
  const {toast} = useToast();
  const {t} = useLanguage();
  const [activeTab, setActiveTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Common state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  
  // Login specific state
  const [loginOtpSent, setLoginOtpSent] = useState(false);
  
  // Registration specific state
  const [registrationStep, setRegistrationStep] = useState<RegistrationStep>('phone_input');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [verifiedUser, setVerifiedUser] = useState<User | null>(null);


  useEffect(() => {
    if (typeof window !== 'undefined' && isConfigured && auth && !window.recaptchaVerifier) {
      const recaptchaContainer = document.getElementById('recaptcha-container');
      if (recaptchaContainer) {
        if (recaptchaContainer.innerHTML === '') {
            try {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                    size: 'invisible',
                });
                window.recaptchaVerifier.render().catch(console.error);
            } catch (e) {
                console.error('Recaptcha Verifier error', e);
            }
        }
      }
    }
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setProfilePicture(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const getRecaptchaVerifier = async () => {
    if (window.recaptchaVerifier) {
      return window.recaptchaVerifier;
    }
    const recaptchaContainer = document.getElementById('recaptcha-container');
    if (!recaptchaContainer) {
      throw new Error('Recaptcha container not found');
    }
    const verifier = new RecaptchaVerifier(auth, recaptchaContainer, {
      size: 'invisible',
    });
    window.recaptchaVerifier = verifier;
    await verifier.render();
    return verifier;
  };

  const handleSendOtp = async (e: React.FormEvent, source: 'login' | 'register') => {
    e.preventDefault();
    setLoading(true);

    if (!isConfigured || !auth || !db) {
      toast({variant: 'destructive', title: 'Firebase Not Configured'});
      setLoading(false);
      return;
    }
    
    // Check if user already exists during registration
    if (source === 'register') {
      const userDocRef = doc(db, 'users', `+91${phoneNumber}`); // Assuming UID will be phone number temporarily
      try {
        const userDoc = await getDoc(userDocRef);
        // This check is imperfect as UID is not phone number, but it's a proxy. A better check would involve cloud functions.
        // For now, we'll proceed and let Firestore overwrite.
      } catch (e) { /* ignore */ }
    }


    try {
      const verifier = await getRecaptchaVerifier();
      const formattedPhoneNumber = phoneNumber.startsWith('+91')
        ? phoneNumber
        : `+91${phoneNumber}`;
      const result = await signInWithPhoneNumber(
        auth,
        formattedPhoneNumber,
        verifier
      );
      setConfirmationResult(result);
      if (source === 'login') setLoginOtpSent(true);
      if (source === 'register') setRegistrationStep('otp_input');

      toast({
        title: t('otpSentTitle'),
        description: t('otpSentDescription'),
      });
    } catch (error: any) {
      console.error('Error sending OTP: ', error);
      toast({
        variant: 'destructive',
        title: 'Failed to send OTP',
        description: error.message,
      });
      // Reset reCAPTCHA on failure
      const recaptchaContainer = document.getElementById('recaptcha-container');
      if (recaptchaContainer) {
          recaptchaContainer.innerHTML = '';
          delete window.recaptchaVerifier;
      }

    } finally {
      setLoading(false);
    }
  };

  const handleVerifyLoginOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      toast({
        title: t('loginSuccessTitle'),
        description: t('loginSuccessDescription'),
      });
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Error verifying OTP: ', error);
      toast({
        variant: 'destructive',
        title: 'Failed to verify OTP',
        description: 'The OTP entered is incorrect. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyRegistrationOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    setLoading(true);
    try {
      const userCredential = await confirmationResult.confirm(otp);
      setVerifiedUser(userCredential.user);
      setRegistrationStep('details_input');
      toast({ title: "Phone Verified!", description: "Please complete your profile details." });
    } catch (error: any) {
      console.error('Error verifying registration OTP: ', error);
      toast({ variant: 'destructive', title: 'Verification Failed', description: 'The OTP entered is incorrect.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !storage || !verifiedUser) {
      toast({ variant: 'destructive', title: 'Error', description: 'User verification data not found. Please restart registration.' });
      return;
    }
    setLoading(true);
    try {
      let profilePictureUrl = '';
      if (profilePicture) {
        const storageRef = ref(storage, `profile_pictures/${verifiedUser.uid}`);
        await uploadBytes(storageRef, profilePicture);
        profilePictureUrl = await getDownloadURL(storageRef);
      }

      const userProfile = {
        uid: verifiedUser.uid,
        name: name,
        phoneNumber: verifiedUser.phoneNumber,
        address: address,
        profilePictureUrl: profilePictureUrl,
      };
      await setDoc(doc(db, 'users', verifiedUser.uid), userProfile);

      toast({
        title: t('registrationSuccessTitle'),
        description: t('registrationSuccessDescription'),
      });
      router.push('/dashboard');
    } catch (error: any)
    {
      console.error('Error during final registration step: ', error);
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Could not save your profile. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };


  const handleGoogleSignIn = () => {
    if (!isConfigured) {
      toast({variant: 'destructive', title: 'Firebase Not Configured'});
      return;
    }
    toast({
      title: t('googleSignInTitle'),
    });
    // Simulate Google sign-in
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  if (!isConfigured) {
    return (
      <Card className="w-full max-w-sm shadow-xl bg-card/80 backdrop-blur-sm">
        <CardContent className="pt-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Firebase Not Configured</AlertTitle>
            <AlertDescription>
              Firebase API keys are missing. Please add your Firebase project
              configuration to a <code>.env.local</code> file to enable
              authentication.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const renderLogin = () => (
    <form onSubmit={loginOtpSent ? handleVerifyLoginOtp : (e) => handleSendOtp(e, 'login')}>
      <CardContent className="space-y-4 pt-6">
        {!loginOtpSent ? (
          <div className="space-y-2">
            <Label htmlFor="phone-login">{t('phoneNumber')}</Label>
            <Input
              id="phone-login"
              type="tel"
              placeholder={t('enterPhoneNumber')}
              required
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
            />
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="otp-login">{t('enterOtp')}</Label>
            <Input
              id="otp-login"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              required
              value={otp}
              onChange={e => setOtp(e.target.value)}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <Button type="submit" className="w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin mr-2" />}
          {loginOtpSent ? t('verifyOtp') : t('sendOtp')}
        </Button>
      </CardFooter>
    </form>
  );

  const renderRegistration = () => {
    switch (registrationStep) {
      case 'phone_input':
        return (
          <form onSubmit={(e) => handleSendOtp(e, 'register')}>
            <CardContent className="space-y-4 pt-6">
                <div className="space-y-2">
                  <Label htmlFor="phone-register">{t('phoneNumber')}</Label>
                  <Input
                    id="phone-register"
                    type="tel"
                    placeholder={t('enterPhoneNumber')}
                    required
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                  />
                </div>
            </CardContent>
             <CardFooter>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="animate-spin mr-2" />}
                Verify Phone Number
              </Button>
            </CardFooter>
          </form>
        );
      case 'otp_input':
        return (
           <form onSubmit={handleVerifyRegistrationOtp}>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="otp-register">{t('enterOtp')}</Label>
                <Input
                  id="otp-register"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  required
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="animate-spin mr-2" />}
                Confirm OTP
              </Button>
            </CardFooter>
          </form>
        );
      case 'details_input':
         return (
          <form onSubmit={handleCompleteRegistration}>
            <CardContent className="space-y-4 pt-6">
                <div className="flex flex-col items-center space-y-2">
                  <Label htmlFor="profile-picture-upload" className="cursor-pointer">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center border-2 border-dashed relative">
                      {preview ? (
                        <Image
                          src={preview}
                          alt="Profile preview"
                          fill
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <Camera className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                  </Label>
                  <Input
                    id="profile-picture-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                  />
                  <Button type="button" variant="link" onClick={() => fileInputRef.current?.click()}>
                    Upload Picture
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">{t('fullName')}</Label>
                  <Input
                    id="name"
                    placeholder={t('enterFullName')}
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">{t('location')}</Label>
                  <Input
                    id="address"
                    placeholder={t('enterLocation')}
                    required
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                  />
                </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="animate-spin mr-2" />}
                Complete Registration
              </Button>
            </CardFooter>
          </form>
        );
    }
  }


  return (
    <Card className="w-full max-w-sm shadow-xl bg-card/80 backdrop-blur-sm">
      <div id="recaptcha-container"></div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">{t('login')}</TabsTrigger>
          <TabsTrigger value="register">{t('register')}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          {renderLogin()}
        </TabsContent>
        <TabsContent value="register">
          {renderRegistration()}
        </TabsContent>
      </Tabs>
      <div className="relative p-6 pt-0">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">
            {t('orContinueWith')}
          </span>
        </div>
      </div>
      <CardFooter>
        <Button
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignIn}
        >
          <GoogleIcon className="mr-2" /> {t('google')}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuthForm;

    
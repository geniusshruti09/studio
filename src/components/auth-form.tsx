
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
import {Loader2, AlertTriangle, Camera, TestTube, User as UserIcon} from 'lucide-react';
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert';
import Image from 'next/image';
import { useUser } from '@/contexts/user-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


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
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.902,35.636,44,29.598,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);


const AuthForm = () => {
  const router = useRouter();
  const {toast} = useToast();
  const {t} = useLanguage();
  const {setProfile} = useUser();

  const [activeTab, setActiveTab] = useState('login');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [isOtpSent, setIsOtpSent] = useState(false);
  
  // Registration state
  const [isVerified, setIsVerified] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  // Invisible reCAPTCHA
  useEffect(() => {
    if (!isConfigured || !auth) return;
    if (window.recaptchaVerifier) return;
    
    const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      size: 'invisible',
      callback: (response: any) => {},
    });
    // @ts-ignore
    window.recaptchaVerifier = verifier;
  
  }, []);

   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setProfilePictureFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };


  const handleSendOtp = async () => {
    if (!isConfigured || !auth) return;
    
    // --- TEST MODE ---
    console.warn("--- AUTHENTICATION IN TEST MODE ---");
    setLoading(true);
    // Simulate OTP sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsOtpSent(true);
    setLoading(false);
    toast({
      title: "Test Mode: OTP Sent",
      description: "Enter any 6 digits to continue.",
    });
    // --- END TEST MODE ---
  };

  const handleVerifyLoginOtp = async () => {
    if (!isConfigured || !auth || !db) return;

    // --- TEST MODE ---
    setLoading(true);
    const dummyUser = { uid: `test_${phoneNumber}`, phoneNumber: phoneNumber, email: `${phoneNumber}@test.com` } as User & { phoneNumber: string };
    
    const userDocRef = doc(db, 'users', dummyUser.uid);
    const docSnap = await getDoc(userDocRef);

    if (!docSnap.exists()) {
       toast({
        variant: 'destructive',
        title: 'User not registered',
        description: 'Please register first.',
      });
      setLoading(false);
      return;
    }

    const userProfile = docSnap.data();
    setProfile(userProfile as any); // Set profile in context
    toast({ title: "Test Mode: Login Successful" });
    router.push('/dashboard');
    setLoading(false);
    // --- END TEST MODE ---
  };

  const handleVerifyRegisterOtp = async () => {
    if (!isConfigured || !auth) return;

    // --- TEST MODE ---
    setLoading(true);
    // Simulate OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsVerified(true);
    setLoading(false);
    toast({ title: "Test Mode: Phone Verified", description: "Please complete your profile." });
    // --- END TEST MODE ---
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !storage || !auth) return;

    // --- TEST MODE ---
    setLoading(true);
    const dummyUser = { uid: `test_${phoneNumber}`, phoneNumber: phoneNumber, email: `${phoneNumber}@test.com` } as User & { phoneNumber: string };
    
    let profilePictureUrl = '';
    if (profilePictureFile) {
        try {
            const storageRef = ref(storage, `profile_pictures/${dummyUser.uid}`);
            await uploadBytes(storageRef, profilePictureFile);
            profilePictureUrl = await getDownloadURL(storageRef);
        } catch (error) {
            console.error("Error uploading profile picture: ", error);
            toast({ variant: 'destructive', title: "Upload Failed", description: "Could not upload profile picture." });
            setLoading(false);
            return;
        }
    }
    
    const newUserProfile = {
        uid: dummyUser.uid,
        name: name,
        phoneNumber: dummyUser.phoneNumber,
        address: address,
        profilePictureUrl: profilePictureUrl,
        email: dummyUser.email,
    };
    
    try {
        await setDoc(doc(db, 'users', dummyUser.uid), newUserProfile);
        setProfile(newUserProfile); // Set profile in context
        toast({ title: "Registration Successful", description: "Your account has been created." });
        router.push('/dashboard');
    } catch (error) {
        console.error("Error saving user data: ", error);
        toast({ variant: 'destructive', title: "Registration Failed", description: "Could not save your details." });
    } finally {
        setLoading(false);
    }
    // --- END TEST MODE ---
  };


  const renderLoginTab = () => (
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="login-phone">{t('phoneNumber')}</Label>
        <Input
          id="login-phone"
          type="tel"
          placeholder={t('enterPhoneNumber')}
          value={phoneNumber}
          onChange={e => setPhoneNumber(e.target.value)}
          disabled={isOtpSent}
        />
      </div>
      <Button onClick={handleSendOtp} disabled={loading || isOtpSent} className="w-full">
        {loading ? <Loader2 className="animate-spin" /> : t('sendOtp')}
      </Button>
      {isOtpSent && (
        <div className="space-y-2">
          <Label htmlFor="login-otp">{t('enterOtp')}</Label>
          <Input
            id="login-otp"
            type="text"
            maxLength={6}
            placeholder="______"
            className="text-center tracking-[1em]"
            value={otp}
            onChange={e => setOtp(e.target.value)}
          />
          <Button onClick={handleVerifyLoginOtp} disabled={loading} className="w-full">
            {loading ? <Loader2 className="animate-spin" /> : t('verifyOtp')}
          </Button>
        </div>
      )}
    </CardContent>
  );

  const renderRegisterTab = () => {
    if (!isVerified) {
      return (
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="register-phone">{t('phoneNumber')}</Label>
            <Input
              id="register-phone"
              type="tel"
              placeholder={t('enterPhoneNumber')}
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
              disabled={isOtpSent}
            />
          </div>
          <Button onClick={handleSendOtp} disabled={loading || isOtpSent} className="w-full">
            {loading ? <Loader2 className="animate-spin" /> : t('sendOtp')}
          </Button>
          {isOtpSent && (
            <div className="space-y-2">
              <Label htmlFor="register-otp">{t('enterOtp')}</Label>
              <Input
                id="register-otp"
                type="text"
                maxLength={6}
                placeholder="______"
                className="text-center tracking-[1em]"
                value={otp}
                onChange={e => setOtp(e.target.value)}
              />
              <Button onClick={handleVerifyRegisterOtp} disabled={loading} className="w-full">
                {loading ? <Loader2 className="animate-spin" /> : 'Verify Phone'}
              </Button>
            </div>
          )}
        </CardContent>
      )
    }

    return (
      <CardContent>
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src={preview || undefined} alt="Profile Preview"/>
                <AvatarFallback><UserIcon className="h-12 w-12" /></AvatarFallback>
              </Avatar>
              <Button
                  variant="outline"
                  size="icon"
                  className="absolute bottom-0 right-0 rounded-full h-8 w-8"
                  onClick={() => fileInputRef.current?.click()}
                  type="button"
              >
                  <Camera className="h-4 w-4" />
              </Button>
              <Input id="profile-picture" type="file" accept="image/*" className="hidden" onChange={handleFileChange} ref={fileInputRef} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">{t('fullName')}</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('enterFullName')} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">{t('location')}</Label>
            <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t('enterLocation')} required />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? <Loader2 className="animate-spin" /> : 'Complete Registration'}
          </Button>
        </form>
      </CardContent>
    );
  }

  return (
    <Card>
      <Alert variant="destructive">
          <TestTube className="h-4 w-4" />
          <AlertTitle>Test Mode Active</AlertTitle>
          <AlertDescription>
            Phone authentication is currently disabled. Enter any 6 digits as OTP to proceed.
          </AlertDescription>
      </Alert>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">{t('login')}</TabsTrigger>
          <TabsTrigger value="register">{t('register')}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          {renderLoginTab()}
        </TabsContent>
        <TabsContent value="register">
          {renderRegisterTab()}
        </TabsContent>
      </Tabs>
      <div id="recaptcha-container"></div>
      <CardFooter className="flex-col space-y-2">
        <div className="relative w-full flex items-center">
          <div className="flex-grow border-t border-muted"></div>
          <span className="flex-shrink mx-4 text-xs text-muted-foreground uppercase">{t('orContinueWith')}</span>
          <div className="flex-grow border-t border-muted"></div>
        </div>
        <Button variant="outline" className="w-full" disabled>
           <GoogleIcon className="mr-2" /> {t('google')}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuthForm;

    
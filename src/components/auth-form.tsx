
"use client";

import React, {useState, useRef} from 'react';
import {useRouter} from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  User,
} from 'firebase/auth';
import {doc, setDoc, getDoc} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import {auth, db, storage} from '@/lib/firebase';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardFooter} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {useToast} from '@/hooks/use-toast';
import {useLanguage} from '@/contexts/language-context';
import {Loader2, Camera} from 'lucide-react';
import {useUser, type UserProfile} from '@/contexts/user-context';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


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
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const createProfileIfNotExists = async (user: User, details?: Partial<UserProfile>) => {
    if (!db) return null;
    const userDocRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(userDocRef);

    let userProfile: UserProfile;

    if (!docSnap.exists()) {
      // For Google Sign-In, user.displayName and user.photoURL will be available.
      // For email sign-up, they will come from the 'details' object.
      userProfile = {
        uid: user.uid,
        name: details?.name || user.displayName || 'New Farmer',
        email: user.email || '',
        phoneNumber: details?.phoneNumber || user.phoneNumber || '',
        address: details?.address || '',
        profilePictureUrl: details?.profilePictureUrl || user.photoURL || '',
      };
      await setDoc(userDocRef, userProfile);
    } else {
        userProfile = docSnap.data() as UserProfile;
    }
    setProfile(userProfile);
    return userProfile;
  };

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

  const handleGoogleSignIn = async () => {
    if (!auth || !db) return;
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await createProfileIfNotExists(result.user);
      toast({title: 'Login Successful'});
      router.push('/dashboard');
    } catch (error: any) {
      toast({variant: 'destructive', title: 'Google Sign-In Failed', description: error.message});
    } finally {
      setLoading(false);
    }
  };
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      // The onAuthStateChanged listener in UserProvider will handle the redirect & profile fetching
      await createProfileIfNotExists(result.user);
      toast({title: 'Login Successful'});
      router.push('/dashboard');
    } catch (error: any) {
      toast({variant: 'destructive', title: 'Login Failed', description: error.message});
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !db || !storage) return;
    setLoading(true);
    try {
      // Step 1: Create user in Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Step 2: Upload profile picture if it exists
      let profilePictureUrl = '';
      if (profilePictureFile) {
          const storageRef = ref(storage, `profile_pictures/${user.uid}`);
          await uploadBytes(storageRef, profilePictureFile);
          profilePictureUrl = await getDownloadURL(storageRef);
      }

      // Step 3: Create profile in Firestore
      const profileDetails: Partial<UserProfile> = {
          name,
          email,
          phoneNumber,
          address,
          profilePictureUrl,
      };

      await createProfileIfNotExists(user, profileDetails);
      
      toast({ title: "Registration Successful" });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: 'destructive', title: "Registration Failed", description: error.message });
    } finally {
      setLoading(false);
    }
  };


  const renderLoginTab = () => (
    <form onSubmit={handleLogin}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="login-password">Password</Label>
          <Input id="login-password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? <Loader2 className="animate-spin" /> : t('login')}
        </Button>
      </CardContent>
    </form>
  );

  const renderRegisterTab = () => (
    <form onSubmit={handleRegister}>
      <CardContent className="space-y-4">
         <div className="flex flex-col items-center space-y-2 mb-4">
            <div className="relative">
                <Avatar className="h-24 w-24">
                    <AvatarImage src={preview || undefined} />
                    <AvatarFallback><Camera className="h-10 w-10 text-muted-foreground" /></AvatarFallback>
                </Avatar>
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="absolute bottom-0 right-0 rounded-full h-8 w-8"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <Camera className="h-4 w-4" />
                </Button>
                 <Input id="profile-picture-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} ref={fileInputRef} />
            </div>
            <Label htmlFor="profile-picture-upload" className="text-sm text-muted-foreground cursor-pointer">Upload Picture</Label>
        </div>
         <div className="space-y-2">
            <Label htmlFor="register-name">{t('fullName')}</Label>
            <Input id="register-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('enterFullName')} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-email">Email</Label>
            <Input id="register-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-phone">Phone Number</Label>
            <Input id="register-phone" type="tel" placeholder="Your phone number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
          </div>
           <div className="space-y-2">
            <Label htmlFor="register-address">Address</Label>
            <Input id="register-address" placeholder="Your address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password">Password</Label>
            <Input id="register-password" type="password" placeholder="Create a password (min. 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? <Loader2 className="animate-spin" /> : t('register')}
        </Button>
      </CardContent>
    </form>
  );

  return (
    <Card>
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
      
      <CardFooter className="flex-col space-y-2">
        <div className="relative w-full flex items-center">
          <div className="flex-grow border-t border-muted"></div>
          <span className="flex-shrink mx-4 text-xs text-muted-foreground uppercase">{t('orContinueWith')}</span>
          <div className="flex-grow border-t border-muted"></div>
        </div>
        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={loading}>
           <GoogleIcon className="mr-2" /> {t('google')}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuthForm;

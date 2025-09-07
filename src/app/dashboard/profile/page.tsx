
"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirebaseServices } from '@/lib/firebase';
import { useUser, type UserProfile } from '@/contexts/user-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Mail, MapPin, Phone, LogOut, Edit, Save, Loader2, Camera, Home as HomeIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, profile, loading, setProfile } = useUser();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);


  useEffect(() => {
    if (profile) {
      setFormData({ 
        name: profile.name, 
        address: profile.address,
        phoneNumber: profile.phoneNumber,
        profilePictureUrl: profile.profilePictureUrl
      });
      if (profile.profilePictureUrl) {
        setPreview(profile.profilePictureUrl);
      }
    }
  }, [profile]);


  const handleLogout = async () => {
    const { auth } = await getFirebaseServices();
    if (!auth) return;
    await signOut(auth);
    setProfile(null);
    router.push('/');
  };

  const handleEditToggle = () => {
    if (isEditing) {
        // Reset form data and preview on cancel
        if (profile) {
          setFormData({ 
            name: profile.name, 
            address: profile.address, 
            phoneNumber: profile.phoneNumber,
            profilePictureUrl: profile.profilePictureUrl,
          });
          setPreview(profile.profilePictureUrl || null);
        }
        setProfilePictureFile(null);
    }
    setIsEditing(!isEditing);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({...prev, [id]: value}));
  }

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

  const handleSave = async () => {
    if (!user || !profile) {
        toast({ variant: 'destructive', title: "Save Failed", description: "User session not found." });
        return;
    }
    setIsSaving(true);
    const { db, storage } = await getFirebaseServices();
    try {
        const userDocRef = doc(db, 'users', user.uid);
        
        let newProfilePictureUrl = profile.profilePictureUrl;
        if (profilePictureFile) {
          const storageRef = ref(storage, `profile_pictures/${user.uid}`);
          await uploadBytes(storageRef, profilePictureFile);
          newProfilePictureUrl = await getDownloadURL(storageRef);
        }

        const updatedData: Partial<UserProfile> = {
            name: formData.name,
            address: formData.address,
            phoneNumber: formData.phoneNumber,
            profilePictureUrl: newProfilePictureUrl,
        };

        await updateDoc(userDocRef, updatedData);
        
        // No need to call setProfile, onSnapshot listener in context will do it.
        toast({ title: "Profile Updated", description: "Your details have been saved." });
        setIsEditing(false);
        setProfilePictureFile(null);
    } catch (error) {
        console.error("Error updating profile: ", error);
        toast({ variant: 'destructive', title: "Update Failed", description: "Could not save your details." });
    } finally {
        setIsSaving(false);
    }
  }

  if (loading) {
    return <ProfileSkeleton />;
  }
  
  if (!profile) {
     return (
       <div className="max-w-md mx-auto space-y-6 text-center">
         <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
           {t('myProfile')}
         </h1>
         <p className="text-muted-foreground">{t('manageAccount')}</p>
         <Card>
           <CardContent className="pt-6 text-center">
              <p>Could not load profile. You might be logged out.</p>
              <Button onClick={() => router.push('/')} variant="default" className="w-full mt-4">
                <HomeIcon className="mr-2 h-4 w-4" />
                Go to Homepage
              </Button>
           </CardContent>
         </Card>
       </div>
     );
  }

  const avatarSrc = preview || profile?.profilePictureUrl;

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
            <div className="relative">
                <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={avatarSrc || undefined} alt={profile?.name} />
                    <AvatarFallback><User className="h-10 w-10" /></AvatarFallback>
                </Avatar>
                {isEditing && (
                    <Button
                        variant="outline"
                        size="icon"
                        className="absolute bottom-4 right-0 rounded-full h-8 w-8"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <Camera className="h-4 w-4" />
                    </Button>
                )}
                 <Input id="profile-picture-edit" type="file" accept="image/*" className="hidden" onChange={handleFileChange} ref={fileInputRef} />
            </div>

          {isEditing ? (
            <div className="w-full px-6">
                <Label htmlFor="name" className="sr-only">Name</Label>
                <Input id="name" value={formData.name || ''} onChange={handleInputChange} className="text-2xl font-semibold text-center" />
            </div>
          ) : (
            <CardTitle className="text-2xl">{profile?.name || 'New Farmer'}</CardTitle>
          )}
          
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <Mail className="h-5 w-5 text-muted-foreground mt-1" />
              <span>{profile?.email || 'No email provided'}</span>
            </div>
            {isEditing ? (
                <>
                  <div className="flex items-start gap-4">
                      <Phone className="h-5 w-5 text-muted-foreground mt-2" />
                      <Input id="phoneNumber" value={formData.phoneNumber || ''} onChange={handleInputChange} placeholder="Your phone number" />
                  </div>
                  <div className="flex items-start gap-4">
                      <MapPin className="h-5 w-5 text-muted-foreground mt-2" />
                      <Input id="address" value={formData.address || ''} onChange={handleInputChange} placeholder="Your address" />
                  </div>
                </>
            ) : (
                <>
                  <div className="flex items-start gap-4">
                    <Phone className="h-5 w-5 text-muted-foreground mt-1" />
                    <span>{profile?.phoneNumber || 'No phone number provided'}</span>
                  </div>
                  <div className="flex items-start gap-4">
                      <MapPin className="h-5 w-5 text-muted-foreground mt-1" />
                      <span>{profile?.address || 'No address provided'}</span>
                  </div>
                </>
            )}
        </CardContent>
        <CardFooter className="flex-col gap-2">
            <div className="w-full flex gap-2">
                <Button onClick={handleEditToggle} variant={isEditing ? "secondary" : "default"} className="w-full">
                    {isEditing ? t('cancel') : <><Edit className="mr-2 h-4 w-4" />{t('editProfile')}</>}
                </Button>
                {isEditing && (
                    <Button onClick={handleSave} className="w-full" disabled={isSaving}>
                        {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        {t('saveChanges')}
                    </Button>
                )}
            </div>

            <Button onClick={handleLogout} variant="outline" className="w-full mt-2">
                <LogOut className="mr-2 h-4 w-4" />
                {t('logout')}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}


const ProfileSkeleton = () => {
    const { t } = useLanguage();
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
                    <Skeleton className="h-24 w-24 rounded-full mb-4" />
                    <Skeleton className="h-8 w-40" />
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-5 w-5 rounded" />
                        <Skeleton className="h-5 w-48" />
                    </div>
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-5 w-5 rounded" />
                        <Skeleton className="h-5 w-48" />
                    </div>
                     <div className="flex items-center gap-4">
                        <Skeleton className="h-5 w-5 rounded" />
                        <Skeleton className="h-5 w-48" />
                    </div>
                </CardContent>
                 <CardFooter className="flex-col gap-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full mt-2" />
                </CardFooter>
            </Card>
        </div>
    )
}

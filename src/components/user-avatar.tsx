
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { getFirebaseServices } from '@/lib/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, LogOut } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useUser } from '@/contexts/user-context';

const UserAvatar = () => {
  const router = useRouter();
  const { t } = useLanguage();
  const { profile, setProfile } = useUser();

  const handleLogout = async () => {
    const { auth } = await getFirebaseServices();
    if (!auth) return;
    try {
      await signOut(auth);
      setProfile(null); // This clears the context state and sessionStorage
      router.push('/');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };
  
  const getInitials = (name: string | undefined) => {
    if (!name) return '??';
    const names = name.trim().split(' ');
    if (names.length > 1 && names[1]) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="h-9 w-9">
          <AvatarImage src={profile?.profilePictureUrl || undefined} alt={profile?.name} />
          <AvatarFallback>{getInitials(profile?.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{profile?.name || t('myAccount')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link href="/dashboard/profile" passHref>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>{t('profile')}</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t('logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserAvatar;

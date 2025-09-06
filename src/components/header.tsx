
"use client";

import Link from 'next/link';
import { Bell } from 'lucide-react';

import Logo from './logo';
import LanguageSwitcher from './language-switcher';
import UserAvatar from './user-avatar';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/language-context';
import { useNotificationStore } from '@/hooks/use-notification-store';

const Header = () => {
  const { t } = useLanguage();
  const { toggle } = useNotificationStore();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/dashboard">
          <Logo className="text-xl" />
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <Button variant="ghost" size="icon" onClick={toggle}>
            <Bell className="h-5 w-5" />
            <span className="sr-only">{t('notifications')}</span>
          </Button>
          <UserAvatar />
        </div>
      </div>
    </header>
  );
};

export default Header;

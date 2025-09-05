
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LineChart, Users, User, Sprout } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/dashboard/market-predictor', label: 'Market', icon: LineChart },
  { href: '/dashboard/community', label: 'Community', icon: Users },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
];

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-around">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href === '/dashboard/market-predictor' && pathname === '/dashboard/market');
          return (
            <Link key={href} href={href} className="flex-1">
              <div
                className={cn(
                  'flex flex-col items-center gap-1 text-muted-foreground transition-colors',
                  isActive && 'text-primary'
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

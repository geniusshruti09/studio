
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";
import React from 'react';
import { useLanguage } from "@/contexts/language-context";

const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useLanguage();

  const languages = {
    en: t('english'),
    hi: t('hindi'),
    or: t('odia'),
    te: t('telugu'),
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <span>{languages[language]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => setLanguage("en")}>
          {t('english')}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setLanguage("hi")}>
          {t('hindi')}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setLanguage("or")}>
          {t('odia')}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setLanguage("te")}>
          {t('telugu')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;

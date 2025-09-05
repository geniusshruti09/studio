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

const LanguageSwitcher = () => {
  const [selectedLanguage, setSelectedLanguage] = React.useState("English");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <span>{selectedLanguage}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onSelect={() => setSelectedLanguage("English")}>
          English
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setSelectedLanguage("हिंदी")}>
          हिंदी (Hindi)
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setSelectedLanguage("ଓଡ଼ିଆ")}>
          ଓଡ଼ିଆ (Odia)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;

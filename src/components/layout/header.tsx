
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-colors duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center space-x-2"
        >
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753695972/hitopia-logo-removebg-preview_lewtbb.png"
            alt="Hitopia Logo"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span
            className={cn(
              'font-bold font-headline text-lg',
              isScrolled ? 'text-primary' : 'text-white'
            )}
          >
            Hitopia
          </span>
        </Link>

        <Button
          asChild
          variant={isScrolled ? 'default' : 'outline'}
          className={
            !isScrolled
              ? 'border-white text-white hover:bg-white hover:text-primary'
              : ''
          }
        >
          <Link href="#">Contact Us</Link>
        </Button>
      </div>
    </header>
  );
}

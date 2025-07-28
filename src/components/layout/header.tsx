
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
        'absolute top-0 z-50 w-full transition-colors duration-300 bg-transparent text-foreground mb-16'
      )}
    >
      <div className="container flex h-16 items-center">
        <Link
          href="/"
          className="mr-8 flex items-center space-x-2"
        >
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753695972/hitopia-logo-removebg-preview_lewtbb.png"
            alt="Hitopia Logo"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span className="font-bold font-headline text-lg text-primary">
            Hitopia
          </span>
        </Link>

        <div className="hidden md:flex flex-1 items-center justify-start">
        </div>

        <div className="flex items-center justify-end space-x-2 md:flex-1">
          <div className="hidden md:flex">
            <Button asChild variant="default">
              <Link href="#">Contact Us</Link>
            </Button>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col space-y-4 p-4">
                <Link href="/" className="flex items-center space-x-2 mb-4">
                  <Image
                    src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753695972/hitopia-logo-removebg-preview_lewtbb.png"
                    alt="Hitopia Logo"
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                  <span className="font-bold font-headline text-lg">
                    Hitopia
                  </span>
                </Link>
                <SheetClose asChild>
                  <Button asChild className="mt-4">
                    <Link href="#">Contact Us</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

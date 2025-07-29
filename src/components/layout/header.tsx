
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
  return (
    <header
      className={'absolute top-0 z-50 w-full bg-transparent'}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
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
                className={'font-bold font-headline text-lg text-white'}
            >
                Hitopia
            </span>
            </Link>

            <div className="flex items-center justify-end gap-4">
            <Button
                asChild
                variant={'ghost'}
                className="bg-transparent text-white hover:bg-transparent"
            >
                <Link href="/">Home</Link>
            </Button>
            <Button
                asChild
                variant={'ghost'}
                className="bg-transparent text-white hover:bg-transparent"
            >
                <Link href="/contact">Contact Us</Link>
            </Button>
            </div>
        </div>
      </div>
    </header>
  );
}

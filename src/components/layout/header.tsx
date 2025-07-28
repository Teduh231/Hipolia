
'use client';

import Link from 'next/link';
import { Mountain, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from '@/components/ui/navigation-menu';
import React from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center space-x-2">
          <Mountain className="h-6 w-6 text-primary-foreground" />
          <span className="font-bold font-headline text-lg">Hitopia</span>
        </Link>

        <div className="hidden md:flex flex-1 items-center justify-start">
          <NavigationMenu>
            <NavigationMenuList className="space-x-4">
              <NavigationMenuItem>
                <Link href="/" passHref>
                  <NavigationMenuLink>Home</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
               <NavigationMenuItem>
                <Link href="/#about" passHref>
                  <NavigationMenuLink>About</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
               <NavigationMenuItem>
                <Link href="/#portfolio" passHref>
                  <NavigationMenuLink>Portfolio</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/#services" passHref>
                  <NavigationMenuLink>Services</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center justify-end space-x-2 md:flex-1">
          <div className="hidden md:flex">
             <Button asChild variant="secondary">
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
                  <Mountain className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline text-lg">
                    Hitopia
                  </span>
                </Link>
                <SheetClose asChild>
                  <Link href="/">Home</Link>
                </SheetClose>
                 <SheetClose asChild>
                  <Link href="/#about">About</Link>
                </SheetClose>
                 <SheetClose asChild>
                  <Link href="/#portfolio">Portfolio</Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/#services">Services</Link>
                </SheetClose>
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

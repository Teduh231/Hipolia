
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
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full transition-colors duration-300',
        isScrolled
          ? 'bg-primary text-primary-foreground'
          : 'bg-transparent text-foreground'
      )}
    >
      <div className="container flex h-16 items-center">
        <Link
          href="/"
          className="mr-8 flex items-center space-x-2"
        >
          <Mountain
            className={cn(
              'h-6 w-6',
              isScrolled ? 'text-primary-foreground' : 'text-primary'
            )}
          />
          <span
            className={cn(
              'font-bold font-headline text-lg',
              isScrolled ? 'text-primary-foreground' : 'text-primary'
            )}
          >
            Hitopia
          </span>
        </Link>

        <div className="hidden md:flex flex-1 items-center justify-start">
          <NavigationMenu>
            <NavigationMenuList className="space-x-4">
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), isScrolled
                        ? 'bg-transparent text-primary-foreground hover:bg-primary/80 focus:bg-primary/80'
                        : 'bg-transparent text-foreground hover:bg-accent focus:bg-accent'
                    )}
                  >
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/#about" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), isScrolled
                        ? 'bg-transparent text-primary-foreground hover:bg-primary/80 focus:bg-primary/80'
                        : 'bg-transparent text-foreground hover:bg-accent focus:bg-accent'
                    )}
                  >
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/#portfolio" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), isScrolled
                        ? 'bg-transparent text-primary-foreground hover:bg-primary/80 focus:bg-primary/80'
                        : 'bg-transparent text-foreground hover:bg-accent focus:bg-accent'
                    )}
                  >
                    Portfolio
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/#services" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), isScrolled
                        ? 'bg-transparent text-primary-foreground hover:bg-primary/80 focus:bg-primary/80'
                        : 'bg-transparent text-foreground hover:bg-accent focus:bg-accent'
                    )}
                  >
                    Services
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center justify-end space-x-2 md:flex-1">
          <div className="hidden md:flex">
            <Button
              asChild
              variant={isScrolled ? 'secondary' : 'default'}
            >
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

'use client';

import { Card } from '@/components/ui/card';
import Image from 'next/image';

export function MapView() {
  return (
    <Card className="w-full h-[500px] overflow-hidden rounded-lg shadow-lg">
      <div className="relative w-full h-full flex items-center justify-center bg-muted">
        <Image
          src="https://placehold.co/1200x600"
          alt="A placeholder map view of various destinations"
          fill
          style={{ objectFit: 'cover' }}
          className="opacity-50"
          data-ai-hint="world map"
        />
        <div className="z-10 text-center p-4 rounded-lg bg-background/80">
          <h3 className="text-xl font-semibold">Interactive Map Coming Soon</h3>
          <p className="text-muted-foreground">
            Visualize destinations and plan your routes.
          </p>
        </div>
      </div>
    </Card>
  );
}

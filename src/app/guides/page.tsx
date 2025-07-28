import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const guides = [
  {
    title: "The Ultimate Guide to Italy's Amalfi Coast",
    description:
      'Discover hidden beaches, savor authentic cuisine, and navigate the winding roads of this stunning coastline.',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'amalfi coast',
  },
  {
    title: "A Backpacker's Journey Through Southeast Asia",
    description:
      "From the bustling streets of Bangkok to the serene temples of Angkor Wat, here's how to do it on a budget.",
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'southeast asia',
  },
  {
    title: 'Exploring the Wonders of Patagonia',
    description:
      'A comprehensive guide to hiking glaciers, spotting wildlife, and experiencing the raw beauty of southern Chile and Argentina.',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'patagonia landscape',
  },
];

export default function GuidesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <section className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold font-headline mb-4">
            Curated Travel Guides
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Insider tips and unique experiences from our travel experts to
            inspire your next journey.
          </p>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guides.map(guide => (
            <Card
              key={guide.title}
              className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={guide.image}
                  alt={guide.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="w-full h-full"
                  data-ai-hint={guide['data-ai-hint']}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl">{guide.title}</CardTitle>
                <CardDescription className="text-sm">{guide.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button asChild variant="link" className="p-0 h-auto text-sm">
                  <Link href="#">
                    Read Guide <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        © {new Date().getFullYear()} Hitopia. All rights reserved.
      </footer>
    </div>
  );
}

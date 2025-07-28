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
import { ArrowRight, Instagram, Linkedin } from 'lucide-react';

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
      <footer className="bg-primary text-primary-foreground border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753695972/hitopia-logo-removebg-preview_lewtbb.png"
                  alt="Hitopia Logo"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
                <span className="font-bold font-headline text-lg text-primary-foreground">
                  Hitopia
                </span>
              </Link>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Indonesia</h3>
              <address className="not-italic text-primary-foreground/80">
                <p>Summarecon Bandung</p>
                <p>Jl. Magna Timur No.106 Bandung 40296</p>
                <p>business@hitopia.id</p>
                <p>+62 82117906794</p>
              </address>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Our Services</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Apply for jobs</Link></li>
                <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Looking for candidates</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Follow Us</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground"><Linkedin size={16} /> LinkedIn</Link></li>
                <li><Link href="#" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground"><Instagram size={16} /> Instagram</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-sm text-primary-foreground/60">
            <p>Copyright © {new Date().getFullYear()} HITOPIA. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


'use client';

import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Linkedin, Instagram } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const locations = [
  {
    name: 'Head Office',
    address: 'Summarecon Bandung, 106 Magna Timur Street, Bandung, 40295',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'modern office building',
  },
  {
    name: 'North America - Branch Office',
    address: '166 Geary Str STE 1500 #1368, San Francisco, CA 94108, United States',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'san francisco street',
  },
  {
    name: 'Jakarta - Branch Office',
    address: '13 H. R. Rasuna Said Street, RT.7/RW.2, Kuningan, Setiabudi District, South Jakarta City 12950',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'jakarta skyscraper',
  },
  {
    name: 'Bali - Branch Office',
    address: '88 Sunset Road, Seminyak, Kuta District, Badung Regency, Bali 80361',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'bali office building',
  },
];

export default function ContactPage() {
  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex-col">
        <section
          className="relative flex items-center justify-center w-full py-24 md:py-32"
        >
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753707335/Gemini_Generated_Image_va6lwva6lwva6lwv_xj8x1m.png"
            alt="Contact background"
            fill
            className="object-cover z-0"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <Card className="bg-card/80 backdrop-blur-sm border-white/20 p-6 md:p-8">
                <CardContent className="p-0 space-y-8">
                    <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                            <div className="flex items-center gap-3">
                                <Mail className="w-6 h-6 text-primary" />
                                <div>
                                    <h3 className="font-bold">Email</h3>
                                    <p className="text-sm text-muted-foreground">contact@hitopia.id</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-6 h-6 text-primary" />
                                <div>
                                    <h3 className="font-bold">Whatsapp</h3>
                                    <p className="text-sm text-muted-foreground">+62 82117906794 (chat only)</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-muted-foreground mb-8">
                            Tell us what you need by filling out the form below, and our expert solutions team will get back to you within 1-24 working hours. We're excited to help turn your vision into reality!
                        </p>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Input placeholder="Full Name" />
                                <Input type="email" placeholder="Email" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <Input type="tel" placeholder="Phone Number" />
                                <Input placeholder="Company" />
                            </div>
                            <Select>
                                <SelectTrigger>
                                <SelectValue placeholder="Select inquiry" />
                                </SelectTrigger>
                                <SelectContent>
                                <SelectItem value="staffing">Staffing</SelectItem>
                                <SelectItem value="consultation">Consultation</SelectItem>
                                <SelectItem value="project">Project</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select>
                                <SelectTrigger>
                                <SelectValue placeholder="Select budget" />
                                </SelectTrigger>
                                <SelectContent>
                                <SelectItem value="<5k">{'< $5,000'}</SelectItem>
                                <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                                <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                                <SelectItem value=">50k">{'> $50,000'}</SelectItem>
                                </SelectContent>
                            </Select>
                            <Textarea placeholder="Message" rows={4} />
                            <Button type="submit" size="lg" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </CardContent>
              </Card>
              <div className="space-y-8">
                <div>
                  <p className="text-sm font-semibold tracking-widest uppercase text-accent mb-2">CONTACT US</p>
                  <h2 className="text-3xl md:text-5xl font-bold font-headline text-white">
                    Have an Idea or a Project in Mind? Let's Bring It to Life!
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {locations.map((location) => (
                    <Card key={location.name} className="bg-card/80 backdrop-blur-sm border-white/20 overflow-hidden">
                      <div className="relative h-32 w-full">
                        <Image
                          src={location.image}
                          alt={`Image of ${location.name}`}
                          fill
                          style={{ objectFit: 'cover' }}
                          className="w-full h-full"
                          data-ai-hint={location['data-ai-hint']}
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold mb-1">{location.name}</h3>
                        <p className="text-sm text-muted-foreground">{location.address}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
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

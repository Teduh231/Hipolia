
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Info } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex flex-col">
        <section className="relative -mt-16 flex-grow flex items-center justify-center container mx-auto px-4 min-h-[calc(100vh-4rem)]">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753688968/Gemini_Generated_Image_n4ublvn4ublvn4ub_pqn6od.png"
            alt="Office background"
            fill
            className="object-cover z-0 opacity-20"
          />
          <div className="w-full z-10 text-center">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold font-headline mb-6">
                <span className="text-foreground">Empowering</span>
                <br />
                <span className="text-primary">Your Business</span>
                <br />
                <span className="text-primary">With Top Talent</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground max-w-2xl mx-auto mb-8">
                We're dedicated to empowering your business with the best talent
                in the industry
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Link href="#">Apply for jobs</Link>
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                >
                  <Link href="#">Looking for candidates</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section
          id="about"
          className="bg-background py-16 md:py-24"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Info className="w-6 h-6 text-primary" />
                <p className="text-sm font-semibold tracking-widest uppercase text-primary">
                  About Us
                </p>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">
                Premium on-demand staffing agency!
              </h2>
              <div className="text-lg text-muted-foreground space-y-6">
                <p>
                  The journey towards a brighter future hinges on the visionaries
                  who pioneer, connect, innovate, and revolutionize our world with
                  technology. As committed and proactive partners, we are deeply
                  committed to our values and driven by the desire to catalyze
                  positive transformation for our clients, employees, and
                  communities.
                </p>
                <p>
                  A boundless array of possibilities lies ahead, and we are here to
                  stand shoulder-to-shoulder with you. Whether it's engineering
                  solutions that revolutionize your IT stack, amplify your
                  business, or empower your workforce, we are fully invested in
                  your success. Let us help you navigate the ever-evolving world
                  of IT staffing with confidence and agility.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

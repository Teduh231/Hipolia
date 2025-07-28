import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex flex-col">
        <section className="relative flex-grow flex items-center container mx-auto px-4">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753688968/Gemini_Generated_Image_n4ublvn4ublvn4ub_pqn6od.png"
            alt="Office background"
            fill
            className="object-cover z-0 opacity-20"
          />
          <div className="w-full z-10">
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-7xl font-bold font-headline mb-6">
                <span className="text-foreground">Empowering</span>
                <br />
                <span className="text-primary">Your Business</span>
                <br />
                <span className="text-primary">With Top Talent</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground max-w-2xl mb-8">
                We're dedicated to empowering your business with the best talent
                in the industry
              </p>
              <div className="flex flex-wrap gap-4 mb-16">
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
              <div>
                <p className="text-muted-foreground">Operated By</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="fixed bottom-8 right-8">
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white rounded-full p-4 shadow-lg hover:bg-[#1EBE57] transition-colors"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </a>
      </div>
    </div>
  );
}

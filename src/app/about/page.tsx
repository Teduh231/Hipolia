import { Header } from '@/components/layout/header';
import { Info } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-16 md:py-24">
        <section className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Info className="w-6 h-6 text-primary" />
            <p className="text-sm font-semibold tracking-widest uppercase text-primary">
              About Us
            </p>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-headline mb-6">
            Premium on-demand staffing agency!
          </h1>
          <div className="text-base md:text-lg text-muted-foreground space-y-6">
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
        </section>
      </main>
    </div>
  );
}

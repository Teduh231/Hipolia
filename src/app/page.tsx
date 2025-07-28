import { Header } from '@/components/layout/header';
import { TravelForm } from '@/components/travel/travel-form';
import { MapView } from '@/components/travel/map-view';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
          <Image
            src="https://placehold.co/1920x1080"
            alt="Beautiful travel landscape"
            fill={true}
            style={{ objectFit: 'cover' }}
            className="brightness-50"
            data-ai-hint="travel landscape"
            priority
          />
          <div className="relative z-10 p-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4">
              Discover Your Next Destination
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              Hitopia's AI crafts personalized travel plans, turning your dream
              vacation into reality.
            </p>
          </div>
        </section>

        <section id="ai-planner" className="py-16 md:py-24 container">
          <TravelForm />
        </section>

        <section className="py-16 md:py-24 bg-secondary">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">
                Why Choose Hitopia?
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                We combine cutting-edge AI with expert travel knowledge to create
                unforgettable journeys.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Personalized by AI</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Our GenAI tool analyzes your desires to suggest
                    destinations perfectly suited to you.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Curated Guides</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Explore our expert-written guides for insider tips and
                    unique experiences.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Visual Exploration</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Use our interactive map to visualize your next adventure and
                    discover nearby attractions.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 container">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
            Explore on the Map
          </h2>
          <MapView />
        </section>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t bg-secondary">
        © {new Date().getFullYear()} Hitopia. All rights reserved.
      </footer>
    </div>
  );
}

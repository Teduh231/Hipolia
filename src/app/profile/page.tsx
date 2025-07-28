import { Header } from '@/components/layout/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Heart, Settings } from 'lucide-react';
import { DestinationCard } from '@/components/travel/destination-card';

const savedDestinations = [
  {
    name: 'Reykjavik, Iceland',
    description:
      'Land of fire and ice, with stunning northern lights and geothermal spas.',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'reykjavik iceland',
  },
  {
    name: 'Queenstown, New Zealand',
    description:
      'The adventure capital of the world, offering everything from bungee jumping to serene lake cruises.',
    image: 'https://placehold.co/600x400',
    'data-ai-hint': 'queenstown new zealand',
  },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <Card className="overflow-hidden">
          <CardHeader className="p-0">
            <div className="relative h-36 md:h-48 bg-gradient-to-r from-primary to-accent">
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex items-end space-x-4">
                <Avatar className="h-20 w-20 md:h-24 md:w-24 border-4 border-background">
                  <AvatarImage src="https://placehold.co/100x100" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white shadow-sm font-headline">
                    Jane Doe
                  </h1>
                  <p className="text-xs md:text-sm text-primary-foreground/80">
                    Member since 2023
                  </p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4 md:p-6 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="md:col-span-1 space-y-6">
                <Card>
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Settings className="w-5 h-5" /> Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 flex flex-wrap gap-2">
                    <Badge variant="secondary">Beach</Badge>
                    <Badge variant="secondary">Hiking</Badge>
                    <Badge variant="secondary">Foodie</Badge>
                    <Badge variant="secondary">Relaxation</Badge>
                    <Badge variant="secondary">Budget-conscious</Badge>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="p-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MapPin className="w-5 h-5" /> Past Trips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>Spain - 2023</li>
                      <li>Thailand - 2022</li>
                      <li>Mexico - 2021</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <div className="md:col-span-2">
                <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 mb-4 font-headline">
                  <Heart className="w-6 h-6 text-destructive" /> Saved
                  Destinations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedDestinations.map(dest => (
                    <DestinationCard key={dest.name} {...dest} rating={5} />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

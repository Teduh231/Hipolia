import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Star } from 'lucide-react';

type DestinationCardProps = {
  name: string;
  description: string;
  image: string;
  'data-ai-hint': string;
  rating?: number;
};

export function DestinationCard({
  name,
  description,
  image,
  'data-ai-hint': dataAiHint,
  rating = 4.5,
}: DestinationCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image
            src={image}
            alt={`Image of ${name}`}
            fill
            style={{ objectFit: 'cover' }}
            className="w-full h-full"
            data-ai-hint={dataAiHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex flex-col flex-grow">
        <CardTitle className="mb-2 font-headline">{name}</CardTitle>
        <CardDescription className="flex-grow">{description}</CardDescription>
        <div className="flex items-center mt-4">
          <div className="flex items-center text-accent">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(rating)
                    ? 'fill-current'
                    : 'fill-muted stroke-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-muted-foreground">
            {rating} (mock reviews)
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

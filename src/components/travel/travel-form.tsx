'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { getTravelRecommendations } from '@/lib/actions';
import { DestinationCard } from './destination-card';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  preferences: z.string().min(10, {
    message: 'Please describe your travel preferences in at least 10 characters.',
  }),
  trendingDestinations: z.string().optional(),
});

type Destination = {
  name: string;
  description: string;
  reason: string;
};

export function TravelForm() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Destination[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferences: '',
      trendingDestinations: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setRecommendations([]);

    try {
      const result = await getTravelRecommendations(values);
      if (result.recommendations) {
        setRecommendations(result.recommendations);
      } else if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Card className="max-w-4xl mx-auto shadow-lg border-2 border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl md:text-3xl">
            Let's Plan Your Perfect Trip
          </CardTitle>
          <CardDescription>
            Tell our AI about your dream vacation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are you looking for in a trip?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'A relaxing beach vacation with my family, interested in good food and some light hiking. Budget is moderate.'"
                        {...field}
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="trendingDestinations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Any trending destinations you're curious about? (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Portugal, South Korea'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-center">
                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? 'Generating Ideas...' : 'Get Recommendations'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {recommendations.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">
            Your Personalised Itinerary Ideas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map(dest => (
              <DestinationCard
                key={dest.name}
                name={dest.name}
                description={dest.reason}
                image={`https://placehold.co/600x400`}
                data-ai-hint={dest.name.split(',')[0]}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// src/ai/flows/generate-travel-recommendations.ts
'use server';
/**
 * @fileOverview AI-powered travel recommendation agent.
 *
 * - generateTravelRecommendations - A function that takes user preferences and returns personalized travel recommendations.
 * - GenerateTravelRecommendationsInput - The input type for the generateTravelRecommendations function.
 * - GenerateTravelRecommendationsOutput - The return type for the generateTravelRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTravelRecommendationsInputSchema = z.object({
  preferences: z
    .string()
    .describe(
      'A detailed description of the users travel preferences, including preferred travel style, budget, interests, and desired activities.'
    ),
  trendingDestinations: z
    .string()
    .optional()
    .describe(
      'Optional: A list of trending destinations to consider, which can help to guide recommendations towards popular or topical locations.'
    ),
});
export type GenerateTravelRecommendationsInput = z.infer<
  typeof GenerateTravelRecommendationsInputSchema
>;

const GenerateTravelRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized travel recommendations, including destination names, brief descriptions, and reasons why they match the users preferences.'
    ),
});
export type GenerateTravelRecommendationsOutput = z.infer<
  typeof GenerateTravelRecommendationsOutputSchema
>;

export async function generateTravelRecommendations(
  input: GenerateTravelRecommendationsInput
): Promise<GenerateTravelRecommendationsOutput> {
  return generateTravelRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTravelRecommendationsPrompt',
  input: {schema: GenerateTravelRecommendationsInputSchema},
  output: {schema: GenerateTravelRecommendationsOutputSchema},
  prompt: `You are an expert travel advisor, skilled at matching users with their ideal travel destinations.

Based on the users stated preferences and interests, suggest several destinations that they would enjoy.

Incorporate data from travel blogs, weather conditions, and cultural events to make the recommendations as relevant and appealing as possible.

Preferences: {{{preferences}}}
Trending Destinations: {{{trendingDestinations}}}

Provide a detailed list of personalized travel recommendations, including destination names, brief descriptions, and specific reasons why they align with the users preferences.`,
});

const generateTravelRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateTravelRecommendationsFlow',
    inputSchema: GenerateTravelRecommendationsInputSchema,
    outputSchema: GenerateTravelRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

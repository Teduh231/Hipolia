'use server';

import {
  generateTravelRecommendations,
  GenerateTravelRecommendationsInput,
} from '@/ai/flows/generate-travel-recommendations';

type Destination = {
  name: string;
  description: string;
  reason: string;
};

function parseRecommendations(text: string): Destination[] {
  const destinations: Destination[] = [];
  const recommendationBlocks = text.split(/\n\s*\d+\.\s*\*\*/).filter(block => block.trim());

  if (recommendationBlocks.length > 1 || text.startsWith('1. **')) {
    // Handling case where split happens before the first item
    if (text.startsWith('1. **')) {
      recommendationBlocks.unshift(text.split(/\n\s*\d+\.\s*\*\*/)[0].replace('1. **', ''));
    }
    
    for (const block of recommendationBlocks) {
      let currentBlock = block;
      // If the block doesn't start with the delimiter, add it back for consistent parsing
      if (!block.startsWith('**') && block.includes('**:')) {
         currentBlock = `**${block}`;
      }

      const nameMatch = currentBlock.match(/^(.*?)\*\*:/);
      const name = nameMatch ? nameMatch[1].trim() : 'Unknown Destination';

      const descriptionMatch = currentBlock.match(/Description:\s*(.*?)(?=\s*Reason:|$)/s);
      const reasonMatch = currentBlock.match(/Reason:\s*(.*)/s);
      
      let description = descriptionMatch ? descriptionMatch[1].trim() : '';
      const reason = reasonMatch ? reasonMatch[1].trim() : '';
      
      if (!description) {
        const contentAfterName = currentBlock.substring(currentBlock.indexOf('**:') + 3).trim();
        description = contentAfterName;
      }

      destinations.push({
        name,
        description: description || 'No description provided.',
        reason: reason || description || 'No reason provided.',
      });
    }
  } else {
    // Fallback for simpler formats or if the main parsing fails
     const simpleParts = text.split('\n\n').filter(p => p.trim());
      for (const part of simpleParts) {
          const lines = part.split('\n');
          if (lines.length > 0) {
              const name = lines[0].replace(/[\d.]/g, '').replace(/\*/g, '').trim();
              const reason = lines.slice(1).join(' ');
              if (name) {
                destinations.push({name, description: reason, reason });
              }
          }
      }
  }
  
  return destinations;
}

export async function getTravelRecommendations(
  input: GenerateTravelRecommendationsInput
) {
  try {
    const result = await generateTravelRecommendations(input);
    const parsedRecommendations = parseRecommendations(result.recommendations);

    if (parsedRecommendations.length === 0 && result.recommendations) {
      return {
        recommendations: [
          {
            name: 'AI Response',
            description: result.recommendations,
            reason:
              'Could not parse the AI response into distinct items. Here is the raw output.',
          },
        ],
      };
    }

    return { recommendations: parsedRecommendations };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate recommendations from the AI. Please try again later.' };
  }
}

'use server';

/**
 * @fileOverview Suggests initial ticket prices based on event details.
 *
 * - suggestTicketPrices - A function that suggests ticket prices.
 * - SuggestTicketPricesInput - The input type for the suggestTicketPrices function.
 * - SuggestTicketPricesOutput - The return type for the suggestTicketPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTicketPricesInputSchema = z.object({
  eventType: z.string().describe('The type of event (e.g., concert, conference, workshop).'),
  venueSize: z.string().describe('The size of the venue (e.g., small, medium, large).'),
  targetAudience: z.string().describe('The target audience for the event (e.g., students, professionals, families).'),
});
export type SuggestTicketPricesInput = z.infer<typeof SuggestTicketPricesInputSchema>;

const SuggestTicketPricesOutputSchema = z.object({
  suggestedPriceRange: z
    .string()
    .describe('A suggested price range for tickets, based on the event details.'),
  reasoning: z.string().describe('The reasoning behind the suggested price range.'),
});
export type SuggestTicketPricesOutput = z.infer<typeof SuggestTicketPricesOutputSchema>;

export async function suggestTicketPrices(input: SuggestTicketPricesInput): Promise<SuggestTicketPricesOutput> {
  return suggestTicketPricesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTicketPricesPrompt',
  input: {schema: SuggestTicketPricesInputSchema},
  output: {schema: SuggestTicketPricesOutputSchema},
  prompt: `You are an experienced event pricing consultant.

Based on the event type, venue size, and target audience, suggest a reasonable ticket price range.
Explain your reasoning.

Event Type: {{{eventType}}}
Venue Size: {{{venueSize}}}
Target Audience: {{{targetAudience}}}

Respond with the suggested price range, and the reasoning behind it.
`,
});

const suggestTicketPricesFlow = ai.defineFlow(
  {
    name: 'suggestTicketPricesFlow',
    inputSchema: SuggestTicketPricesInputSchema,
    outputSchema: SuggestTicketPricesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

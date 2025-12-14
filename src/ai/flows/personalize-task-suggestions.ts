'use server';
/**
 * @fileOverview A flow for personalizing task suggestions based on user input.
 *
 * - personalizeTaskSuggestions - A function that takes user input and returns personalized task suggestions.
 * - PersonalizeTaskSuggestionsInput - The input type for the personalizeTaskSuggestions function.
 * - PersonalizeTaskSuggestionsOutput - The return type for the personalizeTaskSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeTaskSuggestionsInputSchema = z.object({
  eventGoals: z.string().describe('The goals of the event.'),
  targetAudience: z.string().describe('The target audience for the event.'),
  budget: z.string().describe('The budget for the event.'),
  existingTasks: z.array(z.string()).describe('The existing tasks in the checklist.'),
});
export type PersonalizeTaskSuggestionsInput = z.infer<typeof PersonalizeTaskSuggestionsInputSchema>;

const PersonalizeTaskSuggestionsOutputSchema = z.object({
  suggestedTasks: z.array(z.string()).describe('The personalized task suggestions.'),
});
export type PersonalizeTaskSuggestionsOutput = z.infer<typeof PersonalizeTaskSuggestionsOutputSchema>;

export async function personalizeTaskSuggestions(input: PersonalizeTaskSuggestionsInput): Promise<PersonalizeTaskSuggestionsOutput> {
  return personalizeTaskSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeTaskSuggestionsPrompt',
  input: {schema: PersonalizeTaskSuggestionsInputSchema},
  output: {schema: PersonalizeTaskSuggestionsOutputSchema},
  prompt: `Based on the event goals, target audience, and budget, suggest tasks that should be added to the checklist.

Event Goals: {{{eventGoals}}}
Target Audience: {{{targetAudience}}}
Budget: {{{budget}}}
Existing Tasks: {{{existingTasks}}}

Suggest tasks that are relevant to the event goals, target audience, and budget. Consider tasks that might be valuable to the user based on their input. Return only a list of suggested tasks. Do not repeat any of the existing tasks.
`, 
});

const personalizeTaskSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizeTaskSuggestionsFlow',
    inputSchema: PersonalizeTaskSuggestionsInputSchema,
    outputSchema: PersonalizeTaskSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

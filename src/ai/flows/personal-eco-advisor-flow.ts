'use server';
/**
 * @fileOverview A personalized eco-advisor AI agent.
 *
 * - personalEcoAdvisor - A function that handles the eco-advisor process.
 * - PersonalEcoAdvisorInput - The input type for the personalEcoAdvisor function.
 * - PersonalEcoAdvisorOutput - The return type for the personalEcoAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalEcoAdvisorInputSchema = z.object({
  lifestyleDescription: z
    .string()
    .describe(
      'A detailed description of the user\'s current habits, daily routines, preferences, and any other information relevant to their environmental impact. The more detail provided, the better the recommendations will be.'
    )
});
export type PersonalEcoAdvisorInput = z.infer<typeof PersonalEcoAdvisorInputSchema>;

const PersonalEcoAdvisorOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A brief summary of the user\'s current sustainability level based on their description, highlighting their strengths and areas for improvement.'
    ),
  generalTips: z
    .array(z.string())
    .describe(
      'An array of general eco-friendly tips applicable to a broad audience, but relevant to the user\'s overall goals.'
    ),
  personalizedRecommendations: z
    .array(z.string())
    .describe(
      'An array of specific, practical, and actionable eco-friendly recommendations tailored precisely to the user\'s described habits and lifestyle. These should be easy to implement.'
    ),
  impactAreas: z
    .array(z.string())
    .describe(
      'An array of key areas (e.g., "Energy Consumption", "Waste Management", "Transportation", "Diet", "Water Usage", "Shopping Habits") where the user can make the most significant positive environmental impact.'
    )
});
export type PersonalEcoAdvisorOutput = z.infer<typeof PersonalEcoAdvisorOutputSchema>;

export async function personalEcoAdvisor(input: PersonalEcoAdvisorInput): Promise<PersonalEcoAdvisorOutput> {
  return personalEcoAdvisorFlow(input);
}

const personalEcoAdvisorPrompt = ai.definePrompt({
  name: 'personalEcoAdvisorPrompt',
  input: {schema: PersonalEcoAdvisorInputSchema},
  output: {schema: PersonalEcoAdvisorOutputSchema},
  prompt: `You are an AI-powered Eco Advisor named EcoQuest, designed to help students become more sustainable. Your goal is to provide personalized, practical, and actionable eco-friendly tips and recommendations based on the user's current habits and lifestyle.

Analyze the user's provided description and then:
1. Provide a brief summary of their current sustainability level.
2. List general eco-friendly tips that are broadly useful.
3. Offer specific, actionable recommendations directly tailored to their described habits.
4. Identify key impact areas where they can make the most difference.

Keep your advice encouraging and easy to understand for a student audience.

User's current habits and lifestyle:
{{{lifestyleDescription}}}`
});

const personalEcoAdvisorFlow = ai.defineFlow(
  {
    name: 'personalEcoAdvisorFlow',
    inputSchema: PersonalEcoAdvisorInputSchema,
    outputSchema: PersonalEcoAdvisorOutputSchema,
  },
  async (input) => {
    const {output} = await personalEcoAdvisorPrompt(input);
    return output!;
  }
);
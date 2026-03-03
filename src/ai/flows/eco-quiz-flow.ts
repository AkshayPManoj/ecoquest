'use server';
/**
 * @fileOverview AI flow for the Eco Personality Quiz.
 *
 * - determineEcoPersonality - Analyzes quiz answers to assign a personality type.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizInputSchema = z.object({
  answers: z.array(z.string()).describe('List of answers to the personality questions.'),
  preferences: z.string().describe('User stated preferences or general vibe.'),
});
export type QuizInput = z.infer<typeof QuizInputSchema>;

const QuizOutputSchema = z.object({
  personalityName: z.string().describe('The name of the eco personality (e.g. Carbon Ninja).'),
  description: z.string().describe('A fun, Gen-Z friendly description of this personality.'),
  strengths: z.array(z.string()).describe('Key eco-strengths of this type.'),
  personalizedMissions: z.array(z.string()).describe('Recommended missions for this specific type.'),
  avatarStyle: z.string().describe('Description of the ideal avatar outfit for this type.'),
});
export type QuizOutput = z.infer<typeof QuizOutputSchema>;

export async function determineEcoPersonality(input: QuizInput): Promise<QuizOutput> {
  return ecoQuizFlow(input);
}

const quizPrompt = ai.definePrompt({
  name: 'ecoQuizPrompt',
  input: { schema: QuizInputSchema },
  output: { schema: QuizOutputSchema },
  prompt: `You are the EcoQuest Personality Oracle. Based on the user's quiz answers and vibes, determine their Eco Personality.

Personalities should be cool and high-status, such as:
- Plastic Slayer
- Carbon Ninja
- Nature Lover
- Climate Warrior
- Tech Saver
- Minimalist Hero

User Vibe: {{{preferences}}}
Answers: 
{{#each answers}}
- {{{this}}}
{{/each}}

Provide a detailed, encouraging, and "cool" breakdown of their type.`,
});

const ecoQuizFlow = ai.defineFlow(
  {
    name: 'ecoQuizFlow',
    inputSchema: QuizInputSchema,
    outputSchema: QuizOutputSchema,
  },
  async (input) => {
    const { output } = await quizPrompt(input);
    return output!;
  }
);

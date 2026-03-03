'use server';
/**
 * @fileOverview A personalized eco-coach AI agent.
 *
 * - personalEcoAdvisor - Generates a 4-week personalized lifestyle roadmap.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalEcoAdvisorInputSchema = z.object({
  lifestyleDescription: z
    .string()
    .describe(
      'A detailed description of the user\'s current habits and daily routines.'
    )
});
export type PersonalEcoAdvisorInput = z.infer<typeof PersonalEcoAdvisorInputSchema>;

const RoadmapStepSchema = z.object({
  week: z.number(),
  focus: z.string(),
  tasks: z.array(z.string()),
  impact: z.string(),
});

const PersonalEcoAdvisorOutputSchema = z.object({
  summary: z.string().describe('Sustainability level summary.'),
  identityScores: z.object({
    transport: z.number(),
    food: z.number(),
    plastic: z.number(),
    energy: z.number(),
    water: z.number(),
  }),
  roadmap: z.array(RoadmapStepSchema).describe('A 4-week step-by-step roadmap.'),
  nextBigMilestone: z.string(),
});
export type PersonalEcoAdvisorOutput = z.infer<typeof PersonalEcoAdvisorOutputSchema>;

export async function personalEcoAdvisor(input: PersonalEcoAdvisorInput): Promise<PersonalEcoAdvisorOutput> {
  return personalEcoAdvisorFlow(input);
}

const personalEcoAdvisorPrompt = ai.definePrompt({
  name: 'personalEcoAdvisorPrompt',
  input: {schema: PersonalEcoAdvisorInputSchema},
  output: {schema: PersonalEcoAdvisorOutputSchema},
  prompt: `You are the EcoQuest AI Coach. Your goal is to help students transition to a 100% green lifestyle.

Analyze the user's lifestyle and:
1. Assign Eco Identity Scores (0-100) for Transport, Food, Plastic, Energy, and Water.
2. Create a specific, actionable 4-week Roadmap. Each week should focus on one habit change.
3. Provide a motivating summary.

User Description: {{{lifestyleDescription}}}`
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

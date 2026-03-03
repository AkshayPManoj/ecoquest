'use server';
/**
 * @fileOverview AI flow for verifying eco-friendly actions through photos.
 *
 * - verifyEcoAction - A function that analyzes a photo to confirm an eco-action.
 * - VerifyEcoActionInput - The input type (photo data URI and action type).
 * - VerifyEcoActionOutput - The verification result and detected details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VerifyEcoActionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the eco-action, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  actionType: z.enum(['reusable_bottle', 'planting', 'recycling', 'transport']).describe('The type of action to verify'),
});
export type VerifyEcoActionInput = z.infer<typeof VerifyEcoActionInputSchema>;

const VerifyEcoActionOutputSchema = z.object({
  verified: z.boolean().describe('Whether the action in the photo matches the actionType.'),
  confidence: z.number().describe('Confidence score from 0 to 1.'),
  analysis: z.string().describe('Brief explanation of what was detected in the photo.'),
  co2Saved: z.number().optional().describe('Estimated CO2 saved by this action in kg.'),
});
export type VerifyEcoActionOutput = z.infer<typeof VerifyEcoActionOutputSchema>;

export async function verifyEcoAction(input: VerifyEcoActionInput): Promise<VerifyEcoActionOutput> {
  return verifyEcoActionFlow(input);
}

const verificationPrompt = ai.definePrompt({
  name: 'verificationPrompt',
  input: { schema: VerifyEcoActionInputSchema },
  output: { schema: VerifyEcoActionOutputSchema },
  prompt: `You are an AI Eco-Validator. Your job is to analyze photos submitted by students to verify their sustainability actions.

Action Type to Verify: {{{actionType}}}
Photo: {{media url=photoDataUri}}

Instructions:
1. Determine if the photo clearly shows the requested action (e.g., if action is 'reusable_bottle', look for a non-disposable water bottle).
2. Provide a confidence score.
3. Briefly describe what you see.
4. Estimate the CO2 impact based on standard sustainability metrics for that specific action.

Be strict but fair. If the photo is blurry or unrelated, set verified to false.`,
});

const verifyEcoActionFlow = ai.defineFlow(
  {
    name: 'verifyEcoActionFlow',
    inputSchema: VerifyEcoActionInputSchema,
    outputSchema: VerifyEcoActionOutputSchema,
  },
  async (input) => {
    const { output } = await verificationPrompt(input);
    return output!;
  }
);

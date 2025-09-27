'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-based validation of uploaded media.
 *
 * The flow analyzes images/videos for potential issues like missing assets or inconsistencies.
 * - aiValidationFlags - A function that handles the AI validation process.
 * - AIValidationFlagsInput - The input type for the aiValidationFlags function.
 * - AIValidationFlagsOutput - The return type for the aiValidationFlags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIValidationFlagsInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A photo or video of an asset, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  assetDetails: z.string().describe('The details of the asset.'),
  loanId: z.string().describe('The ID of the loan associated with the asset.'),
});
export type AIValidationFlagsInput = z.infer<typeof AIValidationFlagsInputSchema>;

const AIValidationFlagsOutputSchema = z.object({
  flags: z
    .array(z.string())
    .describe('A list of flags raised by the AI validation process.'),
  comments: z
    .string()
    .describe('AI generated comments about the media and potential issues.'),
});
export type AIValidationFlagsOutput = z.infer<typeof AIValidationFlagsOutputSchema>;

export async function aiValidationFlags(input: AIValidationFlagsInput): Promise<AIValidationFlagsOutput> {
  return aiValidationFlagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiValidationFlagsPrompt',
  input: {schema: AIValidationFlagsInputSchema},
  output: {schema: AIValidationFlagsOutputSchema},
  prompt: `You are an AI assistant specializing in validating assets purchased with loans.

You will receive an image or video of an asset, along with its details and the associated loan ID. Your task is to analyze the media and identify any potential issues or inconsistencies.

Based on your analysis, generate a list of flags and comments.

Example Flags:
- Missing Asset: The asset is not visible in the media.
- Inconsistent Details: The asset details do not match the media.
- Poor Quality: The media quality is too poor to validate the asset.
- Asset is damaged.

Consider these criteria when generating comments:
- Does the media show the expected asset?
- Do the asset details match what is shown in the media?
- Is the media clear enough to make a validation?

Asset Details: {{{assetDetails}}}
Loan ID: {{{loanId}}}
Media: {{media url=mediaDataUri}}

Flags:
Comments:`, // Ensure the model outputs a structured format for Flags and Comments.
});

const aiValidationFlagsFlow = ai.defineFlow(
  {
    name: 'aiValidationFlagsFlow',
    inputSchema: AIValidationFlagsInputSchema,
    outputSchema: AIValidationFlagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview Sets up alerts for specific keywords or threat trends using GenAI.
 *
 * - setAlertsForKeywords - A function that handles the process of setting up alerts.
 * - SetAlertsForKeywordsInput - The input type for the setAlertsForKeywords function.
 * - SetAlertsForKeywordsOutput - The return type for the setAlertsForKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SetAlertsForKeywordsInputSchema = z.object({
  keywords: z
    .array(z.string())
    .describe('An array of keywords to set alerts for.'),
  userEmail: z.string().email().describe('The email address of the user.'),
  alertFrequency: z
    .enum(['realtime', 'daily', 'weekly'])
    .describe('The frequency of the alerts.'),
});
export type SetAlertsForKeywordsInput = z.infer<typeof SetAlertsForKeywordsInputSchema>;

const SetAlertsForKeywordsOutputSchema = z.object({
  success: z.boolean().describe('Whether the alerts were set up successfully.'),
  message: z.string().describe('A message indicating the status of the alert setup.'),
});
export type SetAlertsForKeywordsOutput = z.infer<typeof SetAlertsForKeywordsOutputSchema>;

export async function setAlertsForKeywords(
  input: SetAlertsForKeywordsInput
): Promise<SetAlertsForKeywordsOutput> {
  return setAlertsForKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'setAlertsForKeywordsPrompt',
  input: {schema: SetAlertsForKeywordsInputSchema},
  output: {schema: SetAlertsForKeywordsOutputSchema},
  prompt: `You are an alert system that configures alerts for users based on their preferences.

  The user wants to set up alerts for the following keywords: {{keywords}}.
  The user's email is: {{userEmail}}.
  The alert frequency is: {{alertFrequency}}.

  Based on this information, set up the alerts and return a success message.
  Make sure that the alerts are configured to send notifications to the user's email address.
  Return the output in the format specified by the SetAlertsForKeywordsOutputSchema.
`,
});

const setAlertsForKeywordsFlow = ai.defineFlow(
  {
    name: 'setAlertsForKeywordsFlow',
    inputSchema: SetAlertsForKeywordsInputSchema,
    outputSchema: SetAlertsForKeywordsOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (error: any) {
      console.error('Error setting up alerts:', error);
      return {
        success: false,
        message: `Failed to set up alerts: ${error.message || 'Unknown error'}`,
      };
    }
  }
);

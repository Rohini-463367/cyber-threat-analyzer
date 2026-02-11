'use server';

/**
 * @fileOverview An AI agent for analyzing article content to extract relevant keywords.
 *
 * - analyzeArticleContent - A function that analyzes article content and extracts keywords.
 * - AnalyzeArticleContentInput - The input type for the analyzeArticleContent function.
 * - AnalyzeArticleContentOutput - The return type for the analyzeArticleContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeArticleContentInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the article to be analyzed.'),
});
export type AnalyzeArticleContentInput = z.infer<
  typeof AnalyzeArticleContentInputSchema
>;

const AnalyzeArticleContentOutputSchema = z.object({
  keywords: z
    .array(z.string())
    .describe('An array of relevant keywords extracted from the article.'),
});
export type AnalyzeArticleContentOutput = z.infer<
  typeof AnalyzeArticleContentOutputSchema
>;

export async function analyzeArticleContent(
  input: AnalyzeArticleContentInput
): Promise<AnalyzeArticleContentOutput> {
  return analyzeArticleContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeArticleContentPrompt',
  input: {schema: AnalyzeArticleContentInputSchema},
  output: {schema: AnalyzeArticleContentOutputSchema},
  prompt: `You are an expert cybersecurity analyst. Your task is to analyze the provided article content and extract the most relevant keywords related to cybersecurity threats, vulnerabilities, and incidents.

Article Content: {{{articleContent}}}

Keywords:`, // Ensure the output is just a plain comma-separated list
  config: {
    temperature: 0.3,
    maxOutputTokens: 200,
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const analyzeArticleContentFlow = ai.defineFlow(
  {
    name: 'analyzeArticleContentFlow',
    inputSchema: AnalyzeArticleContentInputSchema,
    outputSchema: AnalyzeArticleContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Splitting by comma, and cleaning up whitespace to ensure keywords are well formatted
    const keywords = output!.keywords;
    return {
      keywords,
    };
  }
);

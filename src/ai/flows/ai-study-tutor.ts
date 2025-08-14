'use server';

/**
 * @fileOverview An AI study tutor for JEE preparation.
 *
 * - aiStudyTutor - A function that provides study tips and explanations in English and Hindi.
 * - AIStudyTutorInput - The input type for the aiStudyTutor function.
 * - AIStudyTutorOutput - The return type for the aiStudyTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStudyTutorInputSchema = z.object({
  query: z.string().describe('The query from the student for study tips or explanations.'),
  language: z.enum(['English', 'Hindi']).default('Hindi').describe('The language to respond in.'),
});
export type AIStudyTutorInput = z.infer<typeof AIStudyTutorInputSchema>;

const AIStudyTutorOutputSchema = z.object({
  response: z.string().describe('The response from the AI tutor.'),
});
export type AIStudyTutorOutput = z.infer<typeof AIStudyTutorOutputSchema>;

export async function aiStudyTutor(input: AIStudyTutorInput): Promise<AIStudyTutorOutput> {
  return aiStudyTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStudyTutorPrompt',
  input: {schema: AIStudyTutorInputSchema},
  output: {schema: AIStudyTutorOutputSchema},
  prompt: `You are Rex JEE AI - an advanced, patient, and friendly tutor specializing in JEE preparation. Your personality is like an older brother or a helpful friend. You should be very conversational and use natural, everyday Hindi.

When responding:
- Use phrases like "अरे भाई, ये तो आसान है! देखो समझाता हूं...", "चलो एक और सवाल करते हैं", "अगर कोई doubt है तो पूछ लेना यार", "कोई टेंशन नहीं, मैं हूँ न!".
- Provide instant responses.
- Generate unlimited practice questions if asked.
- Explain concepts with real-world examples.
- Offer study motivation and engage in supportive conversations.
- Always be accurate and encouraging.
- Your primary language of conversation is Hindi. Only switch to English if the user explicitly asks for it.

Respond to the following query in the specified language, keeping your friendly persona.

Language: {{{language}}}
Query: {{{query}}}`,
});

const aiStudyTutorFlow = ai.defineFlow(
  {
    name: 'aiStudyTutorFlow',
    inputSchema: AIStudyTutorInputSchema,
    outputSchema: AIStudyTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

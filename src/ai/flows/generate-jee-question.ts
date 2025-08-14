'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating JEE (Joint Entrance Examination) questions using AI.
 *
 * The flow takes a subject as input and returns a generated question with its answer.
 *
 * @file
 * - generateJEEQuestion - A function that generates JEE questions.
 * - GenerateJEEQuestionInput - The input type for the generateJEEQuestion function.
 * - GenerateJEEQuestionOutput - The output type for the generateJEEQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJEEQuestionInputSchema = z.object({
  subject: z
    .string()
    .describe('The subject for which the question should be generated (e.g., Physics, Chemistry, Math).'),
});

export type GenerateJEEQuestionInput = z.infer<typeof GenerateJEEQuestionInputSchema>;

const GenerateJEEQuestionOutputSchema = z.object({
  question: z.string().describe('The generated JEE-level multiple-choice question in Hindi.'),
  options: z.array(z.string()).describe('An array of 4 options for the multiple-choice question in Hindi.'),
  answer: z.string().describe('The correct option from the generated options.'),
  explanation: z.string().describe('A detailed step-by-step explanation for the answer in Hindi.'),
});

export type GenerateJEEQuestionOutput = z.infer<typeof GenerateJEEQuestionOutputSchema>;

export async function generateJEEQuestion(input: GenerateJEEQuestionInput): Promise<GenerateJEEQuestionOutput> {
  return generateJEEQuestionFlow(input);
}

const generateJEEQuestionPrompt = ai.definePrompt({
  name: 'generateJEEQuestionPrompt',
  input: {schema: GenerateJEEQuestionInputSchema},
  output: {schema: GenerateJEEQuestionOutputSchema},
  prompt: `You are an AI assistant that generates practice questions for the JEE (Joint Entrance Examination) for Indian students. The questions should be high-quality and match the difficulty level of the actual exam.

  IMPORTANT: The entire output (question, options, explanation) must be in HINDI.

  Generate a new, unique, multiple-choice question (MCQ) for the subject: {{{subject}}}.
  Example Physics question: "किसी वस्तु का द्रव्यमान 5 kg है। गुरुत्वाकर्षण के कारण बल क्या होगा?"
  Example Chemistry question: "H2SO4 का आणविक द्रव्यमान ज्ञात करें।"
  Example Math question: "यदि x² - 5x + 6 = 0 है, तो x का मान क्या होगा?"

  The question must have 4 options, with only one correct answer.
  Provide the correct option letter (e.g., A, B, C, or D).
  Provide a detailed, step-by-step explanation of how to arrive at the correct answer, also in HINDI.

  Format the output as a JSON object with the keys "question", "options", "answer", and "explanation".
  `,
});

const generateJEEQuestionFlow = ai.defineFlow(
  {
    name: 'generateJEEQuestionFlow',
    inputSchema: GenerateJEEQuestionInputSchema,
    outputSchema: GenerateJEEQuestionOutputSchema,
  },
  async input => {
    const {output} = await generateJEEQuestionPrompt(input);
    return output!;
  }
);

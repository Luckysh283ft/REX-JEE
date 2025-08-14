'use server';

import { generateJEEQuestion, GenerateJEEQuestionInput } from '@/ai/flows/generate-jee-question';

export async function getQuestion(subject: GenerateJEEQuestionInput['subject']) {
  try {
    const result = await generateJEEQuestion({ subject });
    return result;
  } catch (error) {
    console.error('Error generating question:', error);
    return { error: 'Failed to generate a new question. Please try again.' };
  }
}

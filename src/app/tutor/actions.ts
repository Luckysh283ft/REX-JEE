'use server';

import { aiStudyTutor, AIStudyTutorInput } from '@/ai/flows/ai-study-tutor';

export async function askTutor(query: string, language: AIStudyTutorInput['language']) {
  try {
    const { response } = await aiStudyTutor({ query, language });
    return { response };
  } catch (error) {
    console.error('Error with AI Tutor:', error);
    return { error: 'The AI tutor is currently unavailable. Please try again later.' };
  }
}

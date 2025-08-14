export interface Question {
  id: number;
  questionText: string;
  options: string[];
  answerText: string;
  explanation: string;
  subject: string;
  userResult?: 'correct' | 'incorrect' | 'unanswered';
  userSelectedOption?: string;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

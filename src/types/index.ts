// Exam Paper Types
export interface ExamPaper {
  id: string;
  name: string;
  subject: string;
  year: number;
  questions: Question[];
  createdAt: Date;
  source: 'google-drive' | 'generated';
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer' | 'long-answer' | 'numerical';
  question: string;
  latex?: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  marks: number;
  topic?: string;
}

export interface UserAnswer {
  questionId: string;
  answer: string;
  isCorrect?: boolean;
  timeSpent?: number;
}

export interface PracticeSession {
  id: string;
  paperId: string;
  startTime: Date;
  endTime?: Date;
  answers: UserAnswer[];
  score?: number;
  totalMarks: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  paperCount: number;
  color: string;
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime: string;
  size?: string;
}

export interface GeneratedPaper {
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionCount: number;
  questions: Question[];
}

export interface UserProgress {
  totalQuestionsSolved: number;
  correctAnswers: number;
  accuracy: number;
  studyTime: number;
  subjectProgress: SubjectProgress[];
}

export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  questionsSolved: number;
  accuracy: number;
  lastStudied: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
}

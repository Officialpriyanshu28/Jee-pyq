export enum SubscriptionTier {
  FREE = 'free',
  BASIC = 'basic',
  PRO = 'pro',
  ELITE = 'elite'
}

export enum UserRole {
  STUDENT = 'student',
  ADMIN = 'admin'
}

export enum TestType {
  FULL = 'full_syllabus',
  CHAPTER = 'chapter_wise',
  TOPIC = 'topic',
  PYQ = 'pyq'
}

export enum QuestionType {
  SINGLE_CORRECT = 'single_correct',
  MULTI_CORRECT = 'multi_correct',
  INTEGER = 'integer',
  MATCH = 'match',
  ASSERTION_REASON = 'assertion_reason'
}

export enum MistakeCategory {
  CALCULATION = 'calculation',
  CONCEPTUAL = 'conceptual',
  GUESSED = 'guessed',
  TIME_PRESSURE = 'time_pressure',
  READING_ERROR = 'reading_error'
}

export interface UserStats {
  overallAccuracy: number;
  totalTestsTaken: number;
  averageSpeed: number;
  subjectPerformance: {
    physics: number;
    chemistry: number;
    maths: number;
  };
  topicPerformance: Record<string, number>;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  plan: SubscriptionTier;
  targetYear: number;
  classLevel: string;
  examTarget: string;
  xp: number;
  level: number;
  stats: UserStats;
  streak: number;
  weakTopics: string[];
  strongTopics: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  subject: 'physics' | 'chemistry' | 'maths';
  examType: 'jee_main' | 'jee_advanced';
  year: number;
  shift?: string;
  chapter: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionType: QuestionType;
  questionText: string;
  options?: string[];
  correctAnswer: string;
  solution: string;
  concept?: string;
  shortTrick?: string;
  averageTime?: number;
  marks: number;
  negativeMarks: number;
  tags: string[];
  isPYQ: boolean;
  sourceInfo?: string;
  createdAt: string;
}

export interface Attempt {
  attemptId: string;
  uid: string;
  testId: string;
  score: number;
  accuracy: number;
  timeTaken: number; // in seconds
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  createdAt: string;
  aiFeedback?: string;
}

export interface AttemptResponse {
  attemptId: string;
  questionId: string;
  selectedAnswer?: string;
  isCorrect: boolean;
  timeTaken: number;
  markedForReview: boolean;
}

export interface TestMetadata {
  id: string;
  title: string;
  type: TestType;
  duration: number; // minutes
  totalQuestions: number;
  difficulty: 'easy' | 'medium' | 'hard';
  description?: string;
  totalMarks?: number;
  subject?: string;
  sections?: { name: string; numQuestions: number }[];
  questionIds?: string[]; // Array of question IDs
  createdAt?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

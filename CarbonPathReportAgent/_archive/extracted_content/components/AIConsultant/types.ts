// types.ts

export interface UserProfile {
  topic: string;
  role: string;
  experience: string;
  goal: string; // Optional, user-defined goal
  depth: string; // 'basic' | 'standard' | 'detailed'
}

export interface SurveyQuestion {
  questionText: string;
  options: string[];
}

export interface SurveyAnswer {
  question: string;
  answer: string;
}

export interface PromptOption {
  value: string;
  explanation: string;
}

export interface ApplicationPrompt {
  questionText: string;
  options: PromptOption[];
  allowCustomInput: boolean;
}

// Represents a user's answer to a single interaction block's prompt
export interface ApplicationAnswer {
  questionText: string;
  selectedOption: string;
  customText?: string;
}

// Represents all answers for a single unit
export interface UnitAnswers {
  chapterIndex: number; // Deprecated but kept for compatibility if needed
  unitIndex: number;    // Deprecated
  nodeId?: string;      // New ID-based tracking
  nodeTitle?: string;
  answers: ApplicationAnswer[];
}


export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface LearningFocus {
  title: string;
  content: string;
}

export interface InteractionBlock {
  learningFocus: LearningFocus[];
  prompt: ApplicationPrompt;
  glossary?: GlossaryEntry[];
}

export interface ContentOutline {
  learningFocus: {
    title: string;
    points: string[];
  }[];
  prompt: {
    type: 'strategic' | 'procedural' | 'knowledge-check';
    question: string;
  };
}

export interface CourseNode {
  id: string;
  title: string;
  description?: string;
  type: 'chapter' | 'section' | 'unit';
  children?: CourseNode[];
  isUnlocked: boolean;
  isCompleted: boolean;
  interactionBlocks?: InteractionBlock[]; // Content, loaded lazily
}

export type Course = CourseNode[];

export interface CurrentPosition {
  activeNodeId: string;
  path: string[]; // Array of IDs leading to the current node
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  isLoading?: boolean;
}

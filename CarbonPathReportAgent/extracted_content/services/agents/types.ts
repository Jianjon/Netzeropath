
export interface UserProfile {
    name?: string;
    industry: string;
    revenue?: string;
    employees?: number;
    regions?: string[];
    description?: string;
    valueChain?: string[];
    [key: string]: any;
}

export interface LearningContext {
    userProfile: UserProfile;
    completedUnits: CompletedUnit[];
    chatHistory: ChatMessage[];
    tags: string[]; // e.g., "has_iso_14064", "manufacturing", "no_dedicated_team"
    curriculum?: LearningCurriculum;
}

export interface CompletedUnit {
    unitId: string;
    title: string;
    answers: QuestionAnswer[];
    timestamp: Date;
}

export interface QuestionAnswer {
    questionId: string;
    questionText: string;
    selectedOptions: string[]; // Values of selected options
    userNote?: string; // Optional text input
    companyFeedback?: string; // Optional enterprise feedback
}

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// --- Question Schema ---

export interface ContextualQuestion {
    id: string;
    questionText: string; // Traditional Chinese
    type: 'single' | 'multiple' | 'text';
    options: QuestionOption[];
    allowUnknown?: boolean;
    allowCustomInput?: boolean;
    contextHint?: string; // "Based on your previous answer..."
    feedbackCollection?: {
        enabled: boolean;
        purpose: 'pain_points' | 'current_practice' | 'company_status';
        prompt: string;
        fieldName: string;
    };
}

export interface QuestionOption {
    value: string;
    label: string;
    explanation?: string; // "💡 Why this matters..."
    followUp?: string;
}

// --- Content Schema (Notion Style) ---

export interface LearningUnit {
    id: string;
    title: string;
    learningObjectives: string[];
    content: LearningUnitContent; // The generated markdown content
    question: ContextualQuestion; // The assessment/context gathering question
}

export interface LearningUnitContent {
    markdown: string; // The main content in Notion-style markdown
    mermaidDiagrams?: {
        id: string;
        code: string;
        caption?: string;
    }[];
}

// --- Agent Types ---

export interface AgentResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    metadata?: any;
}

export interface LearningSetup {
    industry: string; // SASB Industry
    sector: string;   // SASB Sector
    companySize: 'small' | 'medium' | 'large';
    role: string;     // Free text
    knowledgeLevel: {
        esg: number;       // 1-5
        carbon: number;    // 1-5
        reporting: number; // 1-5
    };
    learningPreferences: {
        focusAreas: string[]; // IDs of selected modules/sub-modules
        learningGoals: string[]; // Pre-defined goals
        customGoal?: string;     // User defined goal
        learningDepth: 'conceptual' | 'general' | 'industry_specific'; // 概念理解 | 通用知識 | 產業應用
    };
    companyContext: {
        hasESGReport: boolean;
        hasCarbonInventory: boolean;
        hasNetZeroTarget: boolean;
        mainChallenges: string[];
    };
}

export interface ModuleNode {
    id: string;
    title: string;
    description?: string;
    children?: ModuleNode[];
}

export interface CurriculumUnit {
    unitId: string;
    title: string;
    learningObjectives: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    estimatedMinutes: number;
    prerequisites: string[];
    tags: string[];
}

export interface CurriculumModule {
    moduleId: string;
    moduleName: string;
    description?: string;
    units: CurriculumUnit[];
}

export interface LearningCurriculum {
    id: string;
    title: string;
    description: string;
    totalUnits: number;
    estimatedHours: number;
    modules: CurriculumModule[];
}

export interface LearningProgress {
    userId: string;
    curriculumId: string;
    completedUnits: string[];
    currentUnitId: string | null;
    tags: string[];
    totalTimeMinutes: number;
    correctRate: number;
    lastUpdated: Date;
}

export interface CompanyFeedback {
    userId: string;
    companyId?: string;
    industry: string;
    feedbackType: 'pain_points' | 'current_practice' | 'company_status';
    fieldName: string;
    content: string;
    unitId: string;
    questionId: string;
    collectedAt: Date;
}

export interface FeedbackCollection {
    enabled: boolean;
    purpose: 'pain_points' | 'current_practice' | 'company_status';
    prompt: string;
    fieldName: string;
}

export interface EnhancedQuestionOption {
    value: string;
    label: string;
    explanation: string;
    isCorrect: boolean;
}

export interface EnhancedQuestion {
    id: string;
    questionText: string;
    type: 'single' | 'multiple';
    options: EnhancedQuestionOption[];
    feedbackCollection?: FeedbackCollection;
}

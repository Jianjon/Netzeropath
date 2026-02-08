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
        companyName?: string;
        industry?: string;
        hasSustainabilityReport?: boolean;
        currentChallenges?: string[];
    };
    dynamicAnswers: Record<string, string | string[]>;
    richProfile?: {
        companyName: string;
        companyNameEn?: string;
        businessDescription: string;
        foundedYear?: number;
        employeeRange?: string;
        revenueRange?: string;
        stockCode?: string;
        sasbSector?: string;
        sasbIndustry?: string;
        productCategories: string[];
        esgStatus?: {
            hasSustainabilityReport?: boolean;
            hasCarbonInventory?: boolean;
            hasNetZeroTarget?: boolean;
            hasEsgDepartment?: boolean;
            mainChallenges?: string[];
        };
        energyProfile?: {
            hasHighEnergyProcess?: boolean;
            mainEnergyTypes?: string[];
            hasRenewableEnergy?: boolean;
        };
        tags?: string[];
        mainEnergyTypes?: string[];
        hasRenewableEnergy?: boolean;
        hasOwnFleet?: boolean;
        valueChainPosition?: string[];
        productionMode?: string;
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

export interface ContentRating {
    unitId: string;
    userId: string;
    curriculumId: string;
    unitTopic: string;

    // Content quality ratings
    ratings: {
        clarity: number;        // 1-5: Content clarity
        relevance: number;      // 1-5: Relevance to work
        depth: number;          // 1-5: Appropriate depth
        usefulness: number;     // 1-5: Practical usefulness
    };

    // Optional text feedback
    feedback?: string;

    // User contributed case study
    userCase?: {
        title: string;
        description: string;
        outcome: string;
        canShareWithOthers: boolean;
        approvedForSharing?: boolean;
    };

    // Metadata
    industry: string;
    knowledgeLevel: number;
    createdAt: Date;
}

export interface QualityMetrics {
    unitTopic: string;
    avgRatings: {
        clarity: number;
        relevance: number;
        depth: number;
        usefulness: number;
    };
    totalRatings: number;
    lowRatingCount: number;
    needsImprovement: boolean;
    lastUpdated: Date;
}

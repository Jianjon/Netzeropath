/**
 * Zustand Store - Project State Management
 * 
 * Manages project-level state including module progress,
 * shared context between modules, and project metadata.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type {
    ModuleId,
    CompanyProfile,
    SASBClassification,
    MaterialTopic,
    SASBDisclosure,
    TCFDDisclosure,
    CompanyFinancials,
} from '@/types';


import type { S2ClimateDisclosure } from '@/agents/m4/types';
import type {
    S1GovernanceDisclosure,
    S1StrategyDisclosure,
    S1RiskManagementDisclosure,
    S1MetricsDisclosure,
    S1TargetsDisclosure
} from '@/agents/m2/types';
import type { ScenarioAnalysisDetail, FinancialLinkage } from '@/types';

// ============================================================================
// Types
// ============================================================================

export interface ModuleProgressState {
    status: 'not-started' | 'in-progress' | 'completed';
    currentStep: number;
    completedSteps: string[];
    completion: number; // 0-100
    lastUpdated: Date;
}

export interface SharedContext {
    // From M0 - Company Profile
    companyProfile?: CompanyProfile;

    // From M0/M1 - SASB Classification
    sasbClassification?: SASBClassification & { confirmed: boolean };

    // From M1 - Material Topics
    materialTopics?: (MaterialTopic & {
        financialMateriality: number;
        impactMateriality: number;
        priority: 'high' | 'medium' | 'low';
    })[];

    // From M1 - SASB Disclosures
    sasbDisclosures?: Record<string, SASBDisclosure>;

    // From M3 - TCFD Risks (G1 Fix: Added likelihood/impact/timeHorizon)
    identifiedRisks?: {
        id: string;
        text: string;
        category: string;
        priority: number;
        likelihood: number;
        impact: number;
        timeHorizon: 'short' | 'medium' | 'long';
        description?: string;
        mitigationStrategies?: any[];
    }[];

    // From M3 - Scenario Analyses (G3 Fix: Use typed structure)
    scenarioAnalyses?: {
        riskId: string;
        scenarios: ScenarioAnalysisDetail['scenarios'];
    }[];

    // From M2/M3 - TCFD Disclosure
    tcfdDisclosure?: TCFDDisclosure;


    // From M2 - IFRS S1 Disclosure (Detailed)
    s1Disclosure?: {
        governance: S1GovernanceDisclosure;
        strategy: S1StrategyDisclosure;
        riskManagement: S1RiskManagementDisclosure;
        metrics: S1MetricsDisclosure;
        targets: S1TargetsDisclosure;
    };

    // From M4 - IFRS S2 Disclosure (Extended)
    s2Disclosure?: S2ClimateDisclosure & {
        scenarioAnalysisDetail?: ScenarioAnalysisDetail;
    };

    // From M4 - Financial Connectivity
    financialLinkages?: Record<string, FinancialLinkage>;

    // From Phase 3 - Quantitative Data
    companyFinancials?: CompanyFinancials;
}

export interface ProjectState {
    // Project Identity
    project: {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
    } | null;

    // Module Progress
    moduleProgress: Record<ModuleId, ModuleProgressState>;

    // Shared Context
    sharedContext: SharedContext;

    // UI State
    activeModule: ModuleId | null;
    unsavedChanges: boolean;
    isLoading: boolean;
}

export interface ProjectActions {
    // Project Management
    initProject: (id: string, name: string) => void;
    clearProject: () => void;

    // Module Progress
    setModuleStatus: (moduleId: ModuleId, status: ModuleProgressState['status']) => void;
    setModuleStep: (moduleId: ModuleId, step: number) => void;
    completeStep: (moduleId: ModuleId, stepId: string) => void;
    setModuleCompletion: (moduleId: ModuleId, completion: number) => void;

    // Shared Context
    updateSharedContext: <K extends keyof SharedContext>(
        key: K,
        value: SharedContext[K]
    ) => void;
    setCompanyProfile: (profile: CompanyProfile) => void;
    setSASBClassification: (classification: SASBClassification, confirmed: boolean) => void;
    setMaterialTopics: (topics: SharedContext['materialTopics']) => void;
    setSASBDisclosure: (topicCode: string, disclosure: SASBDisclosure) => void;
    setTCFDDisclosure: (disclosure: TCFDDisclosure) => void;
    setS1Disclosure: (disclosure: any) => void;
    setS2Disclosure: (disclosure: S2ClimateDisclosure) => void;
    setCompanyFinancials: (financials: CompanyFinancials) => void;

    // UI
    setActiveModule: (moduleId: ModuleId | null) => void;
    setUnsavedChanges: (hasChanges: boolean) => void;
}

// ============================================================================
// Initial State
// ============================================================================

const initialModuleProgress: Record<ModuleId, ModuleProgressState> = {
    'company-profile': {
        status: 'not-started',
        currentStep: 0,
        completedSteps: [],
        completion: 0,
        lastUpdated: new Date(),
    },
    'sasb': {
        status: 'not-started',
        currentStep: 0,
        completedSteps: [],
        completion: 0,
        lastUpdated: new Date(),
    },
    's1': {
        status: 'not-started',
        currentStep: 0,
        completedSteps: [],
        completion: 0,
        lastUpdated: new Date(),
    },
    'tcfd': {
        status: 'not-started',
        currentStep: 0,
        completedSteps: [],
        completion: 0,
        lastUpdated: new Date(),
    },
    's2': {
        status: 'not-started',
        currentStep: 0,
        completedSteps: [],
        completion: 0,
        lastUpdated: new Date(),
    },
};

// ============================================================================
// Store
// ============================================================================

export const useProjectStore = create<ProjectState & ProjectActions>()(
    persist(
        immer((set) => ({
            // Initial State
            project: null,
            moduleProgress: initialModuleProgress,
            sharedContext: {},
            activeModule: null,
            unsavedChanges: false,
            isLoading: false,

            // Project Management
            initProject: (id, name) =>
                set((state) => {
                    state.project = {
                        id,
                        name,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    };
                    state.moduleProgress = { ...initialModuleProgress };
                    state.sharedContext = {};
                }),

            clearProject: () =>
                set((state) => {
                    state.project = null;
                    state.moduleProgress = { ...initialModuleProgress };
                    state.sharedContext = {};
                    state.activeModule = null;
                }),

            // Module Progress
            setModuleStatus: (moduleId, status) =>
                set((state) => {
                    if (state.moduleProgress[moduleId]) {
                        state.moduleProgress[moduleId].status = status;
                        state.moduleProgress[moduleId].lastUpdated = new Date();
                    }
                }),

            setModuleStep: (moduleId, step) =>
                set((state) => {
                    if (state.moduleProgress[moduleId]) {
                        state.moduleProgress[moduleId].currentStep = step;
                        state.moduleProgress[moduleId].lastUpdated = new Date();
                    }
                }),

            completeStep: (moduleId, stepId) =>
                set((state) => {
                    if (state.moduleProgress[moduleId]) {
                        if (!state.moduleProgress[moduleId].completedSteps.includes(stepId)) {
                            state.moduleProgress[moduleId].completedSteps.push(stepId);
                        }
                        state.moduleProgress[moduleId].lastUpdated = new Date();
                    }
                }),

            setModuleCompletion: (moduleId, completion) =>
                set((state) => {
                    if (state.moduleProgress[moduleId]) {
                        state.moduleProgress[moduleId].completion = completion;
                        state.moduleProgress[moduleId].lastUpdated = new Date();
                    }
                }),

            // Shared Context
            updateSharedContext: (key, value) =>
                set((state) => {
                    state.sharedContext[key] = value;
                    state.unsavedChanges = true;
                    if (state.project) {
                        state.project.updatedAt = new Date();
                    }
                }),

            setCompanyProfile: (profile) =>
                set((state) => {
                    state.sharedContext.companyProfile = profile;
                    state.unsavedChanges = true;
                }),

            setSASBClassification: (classification, confirmed) =>
                set((state) => {
                    state.sharedContext.sasbClassification = { ...classification, confirmed };
                    state.unsavedChanges = true;
                }),

            setMaterialTopics: (topics) =>
                set((state) => {
                    state.sharedContext.materialTopics = topics;
                    state.unsavedChanges = true;
                }),

            setSASBDisclosure: (topicCode, disclosure) =>
                set((state) => {
                    if (!state.sharedContext.sasbDisclosures) {
                        state.sharedContext.sasbDisclosures = {};
                    }
                    state.sharedContext.sasbDisclosures[topicCode] = disclosure;
                    state.unsavedChanges = true;
                }),

            setTCFDDisclosure: (disclosure) =>
                set((state) => {
                    state.sharedContext.tcfdDisclosure = disclosure;
                    state.unsavedChanges = true;
                }),
            setS1Disclosure: (disclosure) =>
                set((state) => {
                    state.sharedContext.s1Disclosure = disclosure;
                    state.unsavedChanges = true;
                }),
            setS2Disclosure: (disclosure) =>
                set((state) => {
                    state.sharedContext.s2Disclosure = disclosure;
                    state.unsavedChanges = true;
                }),

            setCompanyFinancials: (financials) =>
                set((state) => {
                    state.sharedContext.companyFinancials = financials;
                    state.unsavedChanges = true;
                }),

            // UI
            setActiveModule: (moduleId) =>
                set((state) => {
                    state.activeModule = moduleId;
                }),

            setUnsavedChanges: (hasChanges) =>
                set((state) => {
                    state.unsavedChanges = hasChanges;
                }),
        })),
        {
            name: 'netzeropath-project',
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useProjectStore;

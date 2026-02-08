import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import tcfdService from '../services/TCFDService';

// Import types from backend
interface ProjectContext {
    projectId: string;
    companyProfile: {
        name: string;
        industry: string;
        region: string;
        revenueScale: string;
        description?: string;
    };
    orgStructure: {
        highestGovernanceBody: string;
        climateCommittee: string;
        responsibleOfficer: string;
        existingPolicies: string[];
    };
    assetList: Array<{
        id: string;
        name: string;
        category: string;
        location: { lat?: number; lng?: number; address?: string };
        valueEstimate: string;
    }>;
    ghgInventory: {
        baseYear: string;
        scope1: number;
        scope2: number;
        scope3?: number;
    };
    riskManagement: {
        riskScale: string;
        existingCategories: string[];
    };
    userExpertise: 'Novice' | 'Intermediate' | 'Expert';
}

interface TCFDState {
    currentStep: number;
    projectContext: ProjectContext | null;
    governanceOutput: any | null;
    riskLibrary: any | null;
    materialityAssessment: any | null;
    scenarioResults: any | null;
    metricsOutput: any | null;
    riskProcessOutput: any | null;
    finalReport: any | null;
    isLoading: boolean;
    isSaving: boolean;
    lastSaved: Date | null;
}

interface TCFDContextType extends TCFDState {
    setStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    updateProjectContext: (data: Partial<ProjectContext>) => void;
    saveAgentOutput: (agentName: string, output: any) => void;
    autoSave: () => Promise<void>;
    manualSave: () => Promise<void>;
    loadProject: (projectId: string) => Promise<void>;
}

const TCFDContext = createContext<TCFDContextType | undefined>(undefined);

export const useTCFD = () => {
    const context = useContext(TCFDContext);
    if (!context) {
        throw new Error('useTCFD must be used within TCFDProvider');
    }
    return context;
};

interface TCFDProviderProps {
    children: React.ReactNode;
    projectId?: string;
}

export const TCFDProvider: React.FC<TCFDProviderProps> = ({ children, projectId }) => {
    const [state, setState] = useState<TCFDState>({
        currentStep: 0,
        projectContext: null,
        governanceOutput: null,
        riskLibrary: null,
        materialityAssessment: null,
        scenarioResults: null,
        metricsOutput: null,
        riskProcessOutput: null,
        finalReport: null,
        isLoading: false,
        isSaving: false,
        lastSaved: null,
    });

    // Auto-save timer
    const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);

    // Auto-save on state change (debounced)
    useEffect(() => {
        if (autoSaveTimer) {
            clearTimeout(autoSaveTimer);
        }

        const timer = setTimeout(() => {
            autoSave();
        }, 2000); // 2 seconds delay

        setAutoSaveTimer(timer);

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [state.projectContext, state.currentStep]);

    const setStep = useCallback((step: number) => {
        setState((prev) => ({ ...prev, currentStep: step }));
    }, []);

    const nextStep = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentStep: Math.min(prev.currentStep + 1, 7),
        }));
    }, []);

    const prevStep = useCallback(() => {
        setState((prev) => ({
            ...prev,
            currentStep: Math.max(prev.currentStep - 1, 0),
        }));
    }, []);

    const updateProjectContext = useCallback((data: Partial<ProjectContext>) => {
        setState((prev) => ({
            ...prev,
            projectContext: prev.projectContext
                ? { ...prev.projectContext, ...data }
                : (data as ProjectContext),
        }));
    }, []);

    const saveAgentOutput = useCallback((key: string, output: any) => {
        setState((prev) => {
            const newState = { ...prev };

            // Map simple keys to state keys
            switch (key) {
                case 'governanceOutput': newState.governanceOutput = output; break;
                case 'riskLibrary': newState.riskLibrary = output; break;
                case 'materiality': newState.materialityAssessment = output; break;
                case 'scenarios': newState.scenarioResults = output; break;
                case 'metrics': newState.metricsOutput = output; break;
                case 'riskProcess': newState.riskProcessOutput = output; break;
                case 'report': newState.finalReport = output; break;
                default:
                    // Fallback for direct matches
                    if (key in newState) {
                        (newState as any)[key] = output;
                    }
            }
            return newState;
        });
    }, []);

    const autoSave = useCallback(async () => {
        if (!state.projectContext?.projectId) return;

        try {
            // Only save if there are changes (in a real app we'd diff state)
            // For now, we just save the current context
            console.log('Auto-saving...', state.projectContext);
            await tcfdService.updateProjectContext(state.projectContext.projectId, state.projectContext);

            setState((prev) => ({ ...prev, lastSaved: new Date() }));
        } catch (error) {
            console.error('Auto-save failed:', error);
        }
    }, [state.projectContext]);

    const manualSave = useCallback(async () => {
        if (!state.projectContext?.projectId) return;

        setState((prev) => ({ ...prev, isSaving: true }));

        try {
            console.log('Manual saving...', state.projectContext);
            await tcfdService.updateProjectContext(state.projectContext.projectId, state.projectContext);

            setState((prev) => ({
                ...prev,
                isSaving: false,
                lastSaved: new Date(),
            }));
        } catch (error) {
            console.error('Manual save failed:', error);
            setState((prev) => ({ ...prev, isSaving: false }));
        }
    }, [state.projectContext]);

    const loadProject = useCallback(async (projectId: string) => {
        setState((prev) => ({ ...prev, isLoading: true }));

        try {
            console.log('Loading project:', projectId);

            // 1. Load Project Context
            const project = await tcfdService.getProjectContext(projectId);

            // 2. Load All Agent Outputs
            const outputs = await tcfdService.getAllOutputs(projectId);

            setState((prev) => ({
                ...prev,
                projectContext: project,
                governanceOutput: outputs.governance,
                riskLibrary: outputs.riskLibrary,
                materialityAssessment: outputs.materiality,
                scenarioResults: outputs.scenarios,
                metricsOutput: outputs.metrics,
                riskProcessOutput: outputs.riskProcess,
                finalReport: outputs.report,
                isLoading: false,
            }));
        } catch (error) {
            console.error('Failed to load project:', error);
            setState((prev) => ({ ...prev, isLoading: false }));
        }
    }, []);

    // Load project on mount if projectId provided
    useEffect(() => {
        if (projectId) {
            loadProject(projectId);
        }
    }, [projectId, loadProject]);

    const value: TCFDContextType = {
        ...state,
        setStep,
        nextStep,
        prevStep,
        updateProjectContext,
        saveAgentOutput,
        autoSave,
        manualSave,
        loadProject,
    };

    return <TCFDContext.Provider value={value}>{children}</TCFDContext.Provider>;
};

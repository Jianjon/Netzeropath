import React, { createContext, useContext, useState, useCallback } from 'react';
import { ESGReportData } from '../../backend/src/types/ESGReportSchema';
import { materialityService } from '../services/MaterialityService';
// For now, defining types locally to avoid cross-project import issues in frontend

// --- Types ---

export interface MaterialityProjectContext {
    companyName: string;
    industry: string;
    region: string;
    businessModel: string;
    sustainabilityGoals: string[];
}

export interface MaterialityState {
    currentStep: number;
    projectContext: MaterialityProjectContext | null;

    // Agent Outputs
    industryAnalysis: {
        recommended_issues: any[]; // Replace with specific type
    } | null;

    stakeholderEngagement: {
        stakeholder_groups: any[];
        question_bank: any[];
    } | null;

    impactAssessment: {
        impact_assessment: any[];
    } | null;

    doubleMateriality: {
        double_materiality_matrix: any[];
    } | null;

    governanceReview: {
        board_briefing: any;
        locked_material_topics: string[];
    } | null;

    finalReport: any | null; // ESGReportData

    isLoading: boolean;
    error: string | null;
}

interface MaterialityContextType extends MaterialityState {
    setStep: (step: number) => void;
    updateProjectContext: (data: Partial<MaterialityProjectContext>) => void;
    triggerAgent: (agentName: string, task: string, payload?: any) => Promise<void>;
    loadProject: (projectId: string) => Promise<void>;
}

const MaterialityContext = createContext<MaterialityContextType | undefined>(undefined);

export const useMateriality = () => {
    const context = useContext(MaterialityContext);
    if (!context) {
        throw new Error('useMateriality must be used within MaterialityProvider');
    }
    return context;
};

export const MaterialityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<MaterialityState>({
        currentStep: 0,
        projectContext: null,
        industryAnalysis: null,
        stakeholderEngagement: null,
        impactAssessment: null,
        doubleMateriality: null,
        governanceReview: null,
        finalReport: null,
        isLoading: false,
        error: null
    });

    const setStep = useCallback((step: number) => {
        setState(prev => ({ ...prev, currentStep: step }));
    }, []);

    const updateProjectContext = useCallback((data: Partial<MaterialityProjectContext>) => {
        setState(prev => ({
            ...prev,
            projectContext: prev.projectContext ? { ...prev.projectContext, ...data } : data as MaterialityProjectContext
        }));
    }, []);

    const triggerAgent = useCallback(async (agentName: string, task: string, payload?: any) => {
        setState(prev => ({ ...prev, isLoading: true, error: null }));

        try {
            console.log(`Triggering ${agentName} for task ${task}...`, payload);

            // Call backend via service
            const response = await materialityService.triggerAgent(agentName, task, {
                projectContext: state.projectContext,
                ...payload
            });

            console.log(`${agentName} completed. Response:`, response);

            // Update state based on agent response
            const insight = response.content.insight_payload;

            setState(prev => {
                const newState = { ...prev };

                switch (agentName) {
                    case 'IndustryAnalystAgent':
                        newState.industryAnalysis = insight;
                        break;
                    case 'StakeholderAgent':
                        if (task === 'IdentifyStakeholders') {
                            newState.stakeholderEngagement = {
                                ...prev.stakeholderEngagement,
                                stakeholder_groups: insight,
                                question_bank: prev.stakeholderEngagement?.question_bank || []
                            };
                        } else if (task === 'DesignAssessment') {
                            newState.stakeholderEngagement = {
                                ...prev.stakeholderEngagement,
                                stakeholder_groups: prev.stakeholderEngagement?.stakeholder_groups || [],
                                question_bank: insight
                            };
                        }
                        break;
                    case 'ImpactAnalyzerAgent':
                        newState.impactAssessment = { impact_assessment: insight };
                        break;
                    case 'DoubleMaterialityAgent':
                        newState.doubleMateriality = { double_materiality_matrix: insight };
                        break;
                    case 'GovernanceAgent':
                        newState.governanceReview = {
                            ...prev.governanceReview,
                            board_briefing: insight.board_briefing,
                            locked_material_topics: insight.locked_material_topics
                        };
                        break;
                    case 'ReportRefinerAgent':
                        newState.finalReport = insight;
                        break;
                }
                return newState;
            });

        } catch (err: any) {
            console.error(`Error triggering ${agentName}:`, err);
            setState(prev => ({ ...prev, error: err.message || 'Agent execution failed' }));
        } finally {
            setState(prev => ({ ...prev, isLoading: false }));
        }

    }, [state.projectContext]);

    const loadProject = useCallback(async (projectId: string) => {
        setState(prev => ({ ...prev, isLoading: true, error: null }));
        try {
            // 1. Try to load existing materiality state
            const savedState = await materialityService.loadState(projectId);
            if (savedState) {
                setState(savedState);
                return;
            }

            // 2. If no state, load project context to initialize
            const projectData = await materialityService.getProject(projectId);
            if (projectData) {
                setState(prev => ({
                    ...prev,
                    projectContext: {
                        companyName: projectData.companyProfile.name,
                        industry: projectData.companyProfile.industry,
                        region: projectData.companyProfile.region,
                        businessModel: projectData.businessModel || '',
                        sustainabilityGoals: projectData.sustainabilityGoals || []
                    }
                }));
            }
        } catch (err: any) {
            console.error('Error loading project:', err);
            setState(prev => ({ ...prev, error: 'Failed to load project data' }));
        } finally {
            setState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const value = {
        ...state,
        setStep,
        updateProjectContext,
        triggerAgent,
        loadProject
    };

    return (
        <MaterialityContext.Provider value={value}>
            {children}
        </MaterialityContext.Provider>
    );
};

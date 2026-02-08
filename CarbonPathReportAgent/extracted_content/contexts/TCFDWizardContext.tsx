import React, { createContext, useContext, useState, useEffect } from 'react';
import { TCFDReportOrchestrator } from '../services/agents/TCFDReportOrchestrator';

// Define types based on TCFDSimulator state
export interface TCFDState {
    profile: any;
    richProfile?: any; // Imported from Project Nexus
    riskList: any[];
    opportunityList: any[];
    riskAssessment: any;
    scenarios: any[];
    report: string;

    // Step 2 State
    masterList: NestedRiskSelection;
    userSelection: NestedRiskSelection;
    customInputs: Record<string, string>;

    // Step 3 State
    analysisScores: Record<string, { likelihood?: number; impact?: number }>;
    riskThresholds: { likelihood: number; impact: number };
    opportunityThresholds: { likelihood: number; impact: number };

    // Step 4 State
    scenarioAnalysisResults: Record<string, any[]>;

    // Step 5 State
    strategies: any[];

    // Step 6 State
    kpis: any[];
}

// Interfaces for Step 2
export interface TransitionRiskCategory {
    policyAndLegal: string[];
    technology: string[];
    market: string[];
    reputation: string[];
}

export interface PhysicalRiskCategory {
    acute: string[];
    chronic: string[];
}

export interface OpportunityCategory {
    resourceEfficiency: string[];
    energySource: string[];
    productsAndServices: string[];
    markets: string[];
    resilience: string[];
}

export interface NestedRiskSelection {
    transitionRisks: TransitionRiskCategory;
    physicalRisks: PhysicalRiskCategory;
    opportunities: OpportunityCategory;
}

export const emptyNestedSelection: NestedRiskSelection = {
    transitionRisks: { policyAndLegal: [], technology: [], market: [], reputation: [] },
    physicalRisks: { acute: [], chronic: [] },
    opportunities: { resourceEfficiency: [], energySource: [], productsAndServices: [], markets: [], resilience: [] },
};

interface TCFDWizardContextType {
    currentStep: number;
    setCurrentStep: (step: number) => void;
    data: TCFDState;
    updateData: (key: keyof TCFDState, value: any) => void;
    saveProgress: () => void;
    agentService?: any; // Replace 'any' with TCFDAgentService type if available
    orchestrator?: TCFDReportOrchestrator; // Add Orchestrator
    messages: { role: 'user' | 'assistant', content: string, agentId?: any }[];
    setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'assistant', content: string, agentId?: any }[]>>;
}

const TCFDWizardContext = createContext<TCFDWizardContextType | undefined>(undefined);

export const TCFDWizardProvider: React.FC<{
    children: React.ReactNode;
    initialProfile?: any;
    agentService?: any;
}> = ({
    children,
    initialProfile,
    agentService
}) => {
        const [currentStep, setCurrentStep] = useState(1);
        const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, agentId?: any }[]>([]);
        const [data, setData] = useState<TCFDState>({
            profile: initialProfile || {},
            riskList: [],
            opportunityList: [],
            riskAssessment: {},
            scenarios: [],
            report: '',
            masterList: emptyNestedSelection,
            userSelection: emptyNestedSelection,
            customInputs: {},
            analysisScores: {},
            riskThresholds: { likelihood: 3, impact: 3 },
            opportunityThresholds: { likelihood: 3, impact: 3 },
            scenarioAnalysisResults: {},
            strategies: [],
            kpis: [],
        });

        // Initialize Orchestrator
        const [orchestrator, setOrchestrator] = useState<TCFDReportOrchestrator | undefined>(undefined);

        useEffect(() => {
            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
            if (apiKey) {
                const orch = new TCFDReportOrchestrator(apiKey, {
                    profile: data.profile,
                    currentStep,
                    stepData: data
                });
                setOrchestrator(orch);
            }
        }, []); // Run once on mount, or update when key changes.
        // Note: Orchestrator updates its own context via updateContext, so we don't need to recreate it on every data change.

        // Sync data to Orchestrator when data changes
        useEffect(() => {
            if (orchestrator) {
                orchestrator.updateContext({
                    profile: data.profile,
                    currentStep,
                    stepData: data
                });
            }
        }, [data, currentStep, orchestrator]);

        // Load from localStorage on mount
        useEffect(() => {
            const savedData = localStorage.getItem('tcfd_wizard_data');
            if (savedData) {
                try {
                    const parsed = JSON.parse(savedData);
                    setData(prev => ({ ...prev, ...parsed }));
                } catch (e) {
                    console.error('Failed to load saved TCFD data', e);
                }
            }
        }, []);

        // Update data helper
        const updateData = (key: keyof TCFDState, value: any) => {
            setData(prev => {
                const newData = { ...prev, [key]: value };
                // Auto-save on update
                localStorage.setItem('tcfd_wizard_data', JSON.stringify(newData));
                return newData;
            });
        };

        const saveProgress = () => {
            localStorage.setItem('tcfd_wizard_data', JSON.stringify(data));
        };

        return (
            <TCFDWizardContext.Provider value={{
                currentStep,
                setCurrentStep,
                data,
                updateData,
                saveProgress,
                agentService,
                orchestrator,
                messages,
                setMessages
            }}>
                {children}
            </TCFDWizardContext.Provider>
        );
    };

export const useTCFDWizard = () => {
    const context = useContext(TCFDWizardContext);
    if (context === undefined) {
        throw new Error('useTCFDWizard must be used within a TCFDWizardProvider');
    }
    return context;
};

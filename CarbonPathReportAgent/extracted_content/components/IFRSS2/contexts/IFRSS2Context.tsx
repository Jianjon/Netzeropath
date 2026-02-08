import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { IFRSS2AgentService } from '../../../services/IFRSS2AgentService';
import { projectService } from '../../../services/database/projectService';
import type {
    AssetFinancialData,
    FinancialImpactCalculation,
    StrategyCost
} from '../../TCFDSimulator';

// Initialize Agent Service
export const ifrsS2AgentService = new IFRSS2AgentService(import.meta.env.VITE_GOOGLE_API_KEY || '');

interface IFRSS2State {
    currentProjectId: string | null;
    projects: any[];
    currentStep: number;
    isLoading: boolean;
    tcfdData: any;
    carbonData: any;
    selectedRisks: string[];
    assetFinancialData: Record<string, AssetFinancialData>;
    financialImpacts: Record<string, any>;
    strategyCosts: Record<string, StrategyCost[]>;
    netImpacts: FinancialImpactCalculation[];
    valueChainAnalysis: any;
    reportData: any;
}

interface IFRSS2ContextType extends IFRSS2State {
    setCurrentProjectId: (id: string | null) => void;
    setProjects: React.Dispatch<React.SetStateAction<any[]>>;
    setCurrentStep: (step: number) => void;
    setIsLoading: (loading: boolean) => void;
    setTcfdData: (data: any) => void;
    setCarbonData: (data: any) => void;
    setSelectedRisks: React.Dispatch<React.SetStateAction<string[]>>;
    setAssetFinancialData: React.Dispatch<React.SetStateAction<Record<string, AssetFinancialData>>>;
    setFinancialImpacts: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    setStrategyCosts: React.Dispatch<React.SetStateAction<Record<string, StrategyCost[]>>>;
    setNetImpacts: React.Dispatch<React.SetStateAction<FinancialImpactCalculation[]>>;
    setValueChainAnalysis: (data: any) => void;
    setReportData: (data: any) => void;

    // Actions
    loadProjects: () => Promise<void>;
    createProject: (name: string) => Promise<void>;
    saveProjectData: () => Promise<void>;
    resetData: () => void;

    // Chat State
    messages: { role: 'user' | 'assistant', content: string, agentId?: any }[];
    setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'assistant', content: string, agentId?: any }[]>>;
}

const IFRSS2Context = createContext<IFRSS2ContextType | undefined>(undefined);

export const IFRSS2Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // State
    const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
    const [projects, setProjects] = useState<any[]>([]);
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [tcfdData, setTcfdData] = useState<any>(null);
    const [carbonData, setCarbonData] = useState<any>(null);
    const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
    const [assetFinancialData, setAssetFinancialData] = useState<Record<string, AssetFinancialData>>({});
    const [financialImpacts, setFinancialImpacts] = useState<Record<string, any>>({});
    const [strategyCosts, setStrategyCosts] = useState<Record<string, StrategyCost[]>>({});
    const [netImpacts, setNetImpacts] = useState<FinancialImpactCalculation[]>([]);
    const [valueChainAnalysis, setValueChainAnalysis] = useState<any>(null);
    const [reportData, setReportData] = useState<any>(null);

    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, agentId?: any }[]>([]);

    // Load projects on mount
    useEffect(() => {
        loadProjects();
    }, []);

    // Load project data when ID changes
    useEffect(() => {
        if (currentProjectId) {
            loadProjectData(currentProjectId);
        }
    }, [currentProjectId]);

    // Auto-save
    useEffect(() => {
        if (currentProjectId) {
            const timer = setTimeout(() => {
                saveProjectData();
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [currentStep, selectedRisks, assetFinancialData, financialImpacts, strategyCosts, valueChainAnalysis, reportData, currentProjectId]);

    const loadProjects = async () => {
        try {
            const data = await projectService.getProjects();
            setProjects(data || []);
            if (data && data.length > 0 && !currentProjectId) {
                setCurrentProjectId(data[0].id!);
            }
        } catch (error) {
            console.error('Failed to load projects:', error);
        }
    };

    const loadProjectData = async (projectId: string) => {
        try {
            setIsLoading(true);
            const ifrsData = await projectService.getIFRSData(projectId);
            if (ifrsData) {
                setCurrentStep(ifrsData.currentStep || 1);
                setSelectedRisks(ifrsData.selectedRisks || []);
                setAssetFinancialData(ifrsData.assetFinancialData || {});
                setFinancialImpacts(ifrsData.financialImpacts || {});
                setStrategyCosts(ifrsData.strategyCosts || {});
                setNetImpacts(ifrsData.netImpacts || []);
                setValueChainAnalysis(ifrsData.valueChainAnalysis);
                setReportData(ifrsData.reportData);
            }

            const tcfdDataRecord = await projectService.getTCFDData(projectId);
            if (tcfdDataRecord) {
                setTcfdData(tcfdDataRecord.data);
            }
        } catch (error) {
            console.error('Failed to load project data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveProjectData = async () => {
        if (!currentProjectId) return;
        try {
            await projectService.saveIFRSData(currentProjectId, {
                currentStep,
                selectedRisks,
                assetFinancialData,
                financialImpacts,
                strategyCosts,
                netImpacts,
                valueChainAnalysis,
                reportData
            });

            if (tcfdData) {
                await projectService.saveTCFDData(currentProjectId, tcfdData);
            }
        } catch (error) {
            console.error('Failed to save project data:', error);
        }
    };

    const createProject = async (name: string) => {
        try {
            setIsLoading(true);
            const newProject = await projectService.createProject({
                name,
                industry: tcfdData?.profile?.industry || 'Unknown'
            });
            setProjects(prev => [newProject, ...prev]);
            setCurrentProjectId(newProject.id!);
            resetData();
        } catch (error) {
            console.error('Failed to create project:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const resetData = () => {
        setTcfdData(null);
        setSelectedRisks([]);
        setAssetFinancialData({});
        setFinancialImpacts({});
        setStrategyCosts({});
        setNetImpacts([]);
        setValueChainAnalysis(null);
        setReportData(null);
        setCurrentStep(1);
    };

    return (
        <IFRSS2Context.Provider value={{
            currentProjectId,
            projects,
            currentStep,
            isLoading,
            tcfdData,
            carbonData,
            selectedRisks,
            assetFinancialData,
            financialImpacts,
            strategyCosts,
            netImpacts,
            valueChainAnalysis,
            reportData,
            setCurrentProjectId,
            setProjects,
            setCurrentStep,
            setIsLoading,
            setTcfdData,
            setCarbonData,
            setSelectedRisks,
            setAssetFinancialData,
            setFinancialImpacts,
            setStrategyCosts,
            setNetImpacts,
            setValueChainAnalysis,
            setReportData,
            loadProjects,
            createProject,
            saveProjectData,
            resetData,
            messages,
            setMessages
        }}>
            {children}
        </IFRSS2Context.Provider>
    );
};

export const useIFRSS2 = () => {
    const context = useContext(IFRSS2Context);
    if (context === undefined) {
        throw new Error('useIFRSS2 must be used within an IFRSS2Provider');
    }
    return context;
};

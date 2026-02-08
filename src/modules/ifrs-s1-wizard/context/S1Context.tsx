import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UnknownItem } from '../../../contexts/ModuleContext';

// ===== Types =====

export interface S1ImportedTopic {
    id: string;
    source: 'M1' | 'M3' | 'Custom';
    topic: string;
    description: string;
}

export interface S1Risk {
    id: string;
    topicId: string; // Ref to ImportedTopic
    type: 'risk' | 'opportunity';
    name: string;
    description: string;
    timeHorizon: 'short' | 'medium' | 'long';
    likelihood: number; // 1-5
    impact: number;     // 1-5
    isMaterial: boolean;
}

export interface S1Strategy {
    id: string;
    riskId: string;
    description: string;
    financialImpact: string;
    resilienceAnalysis: string;
}

export interface S1Metric {
    id: string;
    name: string;
    category: string;
    unit: string;
    value: string | number | null;
    target: string;
    baseline: string;
}

export interface Traceable<T> {
    value: T;
    source: 'user_input' | 'ai_suggest_accepted' | 'imported';
    userVerified: boolean;
    reasoning?: string;
    lastUpdated?: number;
}

export interface S1Data {
    // Step 1
    importedTopics: S1ImportedTopic[];

    // Step 2
    governance: {
        boardOversight: Traceable<string>;
        managementRole: Traceable<string>;
    };

    // Step 3 & 4
    risks: S1Risk[];

    // Step 5
    strategies: S1Strategy[];

    // Step 6
    metrics: S1Metric[];

    // Step 7
    riskManagement: {
        identifyProcess: string;
        monitorProcess: string;
        integration: string;
    };

    // Step 8
    generatedReport: string;

    unknownItems: UnknownItem[];
}

const defaultData: S1Data = {
    importedTopics: [],
    governance: {
        boardOversight: { value: '', source: 'user_input', userVerified: false },
        managementRole: { value: '', source: 'user_input', userVerified: false }
    },
    risks: [],
    strategies: [],
    metrics: [],
    riskManagement: { identifyProcess: '', monitorProcess: '', integration: '' },
    generatedReport: '',
    unknownItems: [],
};

// ===== Context =====

interface S1ContextValue {
    data: S1Data;

    // Actions
    setImportedTopics: (topics: S1ImportedTopic[]) => void;
    updateGovernance: (gov: Partial<S1Data['governance']>) => void;

    addRisk: (risk: S1Risk) => void;
    updateRisk: (id: string, updates: Partial<S1Risk>) => void;
    removeRisk: (id: string) => void;

    addStrategy: (strategy: S1Strategy) => void;
    updateStrategy: (id: string, updates: Partial<S1Strategy>) => void;
    removeStrategy: (id: string) => void;

    addMetric: (metric: S1Metric) => void;
    updateMetric: (id: string, updates: Partial<S1Metric>) => void;
    removeMetric: (id: string) => void;

    updateRiskManagement: (rm: Partial<S1Data['riskManagement']>) => void;

    setGeneratedReport: (report: string) => void;

    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;
}

const S1Context = createContext<S1ContextValue | undefined>(undefined);

// ===== Provider =====

export const S1Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [data, setData] = useState<S1Data>(defaultData);

    const setImportedTopics = useCallback((topics: S1ImportedTopic[]) => {
        setData(prev => ({ ...prev, importedTopics: topics }));
    }, []);

    const updateGovernance = useCallback((gov: Partial<S1Data['governance']>) => {
        setData(prev => ({ ...prev, governance: { ...prev.governance, ...gov } }));
    }, []);

    const addRisk = useCallback((risk: S1Risk) => {
        setData(prev => ({ ...prev, risks: [...prev.risks, risk] }));
    }, []);

    const updateRisk = useCallback((id: string, updates: Partial<S1Risk>) => {
        setData(prev => ({
            ...prev,
            risks: prev.risks.map(r => r.id === id ? { ...r, ...updates } : r),
        }));
    }, []);

    const removeRisk = useCallback((id: string) => {
        setData(prev => ({ ...prev, risks: prev.risks.filter(r => r.id !== id) }));
    }, []);

    const addStrategy = useCallback((strategy: S1Strategy) => {
        setData(prev => ({ ...prev, strategies: [...prev.strategies, strategy] }));
    }, []);

    const updateStrategy = useCallback((id: string, updates: Partial<S1Strategy>) => {
        setData(prev => ({
            ...prev,
            strategies: prev.strategies.map(s => s.id === id ? { ...s, ...updates } : s),
        }));
    }, []);

    const removeStrategy = useCallback((id: string) => {
        setData(prev => ({ ...prev, strategies: prev.strategies.filter(s => s.id !== id) }));
    }, []);

    const addMetric = useCallback((metric: S1Metric) => {
        setData(prev => ({ ...prev, metrics: [...prev.metrics, metric] }));
    }, []);

    const updateMetric = useCallback((id: string, updates: Partial<S1Metric>) => {
        setData(prev => ({
            ...prev,
            metrics: prev.metrics.map(m => m.id === id ? { ...m, ...updates } : m),
        }));
    }, []);

    const removeMetric = useCallback((id: string) => {
        setData(prev => ({ ...prev, metrics: prev.metrics.filter(m => m.id !== id) }));
    }, []);

    const updateRiskManagement = useCallback((rm: Partial<S1Data['riskManagement']>) => {
        setData(prev => ({ ...prev, riskManagement: { ...prev.riskManagement, ...rm } }));
    }, []);

    const setGeneratedReport = useCallback((report: string) => {
        setData(prev => ({ ...prev, generatedReport: report }));
    }, []);

    const addUnknownItem = useCallback((item: Omit<UnknownItem, 'id' | 'timestamp'>) => {
        const newItem: UnknownItem = {
            ...item,
            id: `unknown-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
        };
        setData(prev => ({ ...prev, unknownItems: [...prev.unknownItems, newItem] }));
    }, []);

    const removeUnknownItem = useCallback((id: string) => {
        setData(prev => ({ ...prev, unknownItems: prev.unknownItems.filter(u => u.id !== id) }));
    }, []);

    return (
        <S1Context.Provider value={{
            data,
            setImportedTopics,
            updateGovernance,
            addRisk,
            updateRisk,
            removeRisk,
            addStrategy,
            updateStrategy,
            removeStrategy,
            addMetric,
            updateMetric,
            removeMetric,
            updateRiskManagement,
            setGeneratedReport,
            addUnknownItem,
            removeUnknownItem,
        }}>
            {children}
        </S1Context.Provider>
    );
};

export const useS1 = () => {
    const context = useContext(S1Context);
    if (!context) {
        throw new Error('useS1 must be used within a S1Provider');
    }
    return context;
};

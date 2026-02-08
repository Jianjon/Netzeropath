import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UnknownItem } from '../../../contexts/ModuleContext';
// Agent Types
import type { IndustryBenchmark } from '../../../agents/m1/types';
import type { DisclosureContent } from '../../../agents/m1/types';

// ===== Types =====

export interface SASBIndustry {
    sector: string;
    industry: string;
    code: string;
    description: string;
}

export interface SASBTopic {
    id: string;
    code: string;
    name: string;
    nameTW?: string; // Added from Agent
    description: string;
    isMaterial: boolean;
    relevance?: 'high' | 'medium' | 'low' | 'not-applicable'; // Agent output
    priority: 'high' | 'medium' | 'low';
    // Traceability
    source?: 'user_input' | 'ai_suggest_accepted' | 'imported';
    userVerified?: boolean;
    reasoning?: string;
}

export interface SASBMetric {
    id: string;
    topicId: string;
    code: string;
    description: string;
    category: 'quantitative' | 'qualitative';
    unit: string;
    value: string | number | null;
    year: number;
    response?: string; // For qualitative
    // Data Collection & Quality (Step 5)
    dataQuality?: 'high' | 'medium' | 'low';
    owner?: string; // e.g., "HR", "IT", "Operations"
    verificationStatus?: 'unverified' | 'self-assessed' | 'third-party-verified';
    notes?: string;
}

export interface SASBActivityMetric {
    id: string;
    code: string;
    description: string;
    unit: string;
    value: number | null;
}

export interface SASBData {
    industryInfo: SASBIndustry | null;
    topics: SASBTopic[];
    metrics: SASBMetric[];
    activityMetrics: SASBActivityMetric[];
    generatedReport: string;
    unknownItems: UnknownItem[];
    // Agent Outputs
    benchmarks: IndustryBenchmark[];
    disclosureDrafts: Record<string, DisclosureContent>; // Keyed by topic code
}

const defaultData: SASBData = {
    industryInfo: null,
    topics: [],
    metrics: [],
    activityMetrics: [],
    generatedReport: '',
    unknownItems: [],
    benchmarks: [],
    disclosureDrafts: {},
};

// ===== Context =====

interface SASBContextValue {
    data: SASBData;

    // Industry
    setIndustryInfo: (info: SASBIndustry) => void;

    // Topics
    addTopic: (topic: SASBTopic) => void;
    updateTopic: (id: string, updates: Partial<SASBTopic>) => void;
    removeTopic: (id: string) => void;
    setTopics: (topics: SASBTopic[]) => void;

    // Metrics
    updateMetric: (id: string, updates: Partial<SASBMetric>) => void;
    setMetrics: (metrics: SASBMetric[]) => void;

    // Activity Metrics
    updateActivityMetric: (id: string, updates: Partial<SASBActivityMetric>) => void;
    setActivityMetrics: (metrics: SASBActivityMetric[]) => void;

    // Report
    setGeneratedReport: (report: string) => void;

    // Agent Data Setters
    setBenchmarks: (benchmarks: IndustryBenchmark[]) => void;
    setDisclosureDraft: (topicCode: string, draft: DisclosureContent) => void;

    // Unknown
    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;

    resetSASB: () => void;
}

const SASBContext = createContext<SASBContextValue | undefined>(undefined);

// ===== Provider =====

export const SASBProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [data, setData] = useState<SASBData>(defaultData);

    const setIndustryInfo = useCallback((info: SASBIndustry) => {
        setData(prev => ({ ...prev, industryInfo: info }));
    }, []);

    const addTopic = useCallback((topic: SASBTopic) => {
        setData(prev => ({ ...prev, topics: [...prev.topics, topic] }));
    }, []);

    const updateTopic = useCallback((id: string, updates: Partial<SASBTopic>) => {
        setData(prev => ({
            ...prev,
            topics: prev.topics.map(t => t.id === id ? { ...t, ...updates } : t),
        }));
    }, []);

    const removeTopic = useCallback((id: string) => {
        setData(prev => ({ ...prev, topics: prev.topics.filter(t => t.id !== id) }));
    }, []);

    const setTopics = useCallback((topics: SASBTopic[]) => {
        setData(prev => ({ ...prev, topics }));
    }, []);

    const updateMetric = useCallback((id: string, updates: Partial<SASBMetric>) => {
        setData(prev => ({
            ...prev,
            metrics: prev.metrics.map(m => m.id === id ? { ...m, ...updates } : m),
        }));
    }, []);

    const setMetrics = useCallback((metrics: SASBMetric[]) => {
        setData(prev => ({ ...prev, metrics }));
    }, []);

    const updateActivityMetric = useCallback((id: string, updates: Partial<SASBActivityMetric>) => {
        setData(prev => ({
            ...prev,
            activityMetrics: prev.activityMetrics.map(m => m.id === id ? { ...m, ...updates } : m),
        }));
    }, []);

    const setActivityMetrics = useCallback((metrics: SASBActivityMetric[]) => {
        setData(prev => ({ ...prev, activityMetrics: metrics }));
    }, []);

    const setGeneratedReport = useCallback((report: string) => {
        setData(prev => ({ ...prev, generatedReport: report }));
    }, []);

    const setBenchmarks = useCallback((benchmarks: IndustryBenchmark[]) => {
        setData(prev => ({ ...prev, benchmarks }));
    }, []);

    const setDisclosureDraft = useCallback((topicCode: string, draft: DisclosureContent) => {
        setData(prev => ({
            ...prev,
            disclosureDrafts: {
                ...prev.disclosureDrafts,
                [topicCode]: draft
            }
        }));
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

    const resetSASB = useCallback(() => {
        setData(defaultData);
    }, []);

    return (
        <SASBContext.Provider value={{
            data,
            setIndustryInfo,
            addTopic,
            updateTopic,
            removeTopic,
            setTopics,
            updateMetric,
            setMetrics,
            updateActivityMetric,
            setActivityMetrics,
            setGeneratedReport,
            setBenchmarks,
            setDisclosureDraft,
            addUnknownItem,
            removeUnknownItem,
            resetSASB,
        }}>
            {children}
        </SASBContext.Provider>
    );
};

export const useSASB = () => {
    const context = useContext(SASBContext);
    if (!context) {
        throw new Error('useSASB must be used within a SASBProvider');
    }
    return context;
};

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

// ===== Shared Types (aligning with TCFD where possible) =====

export interface ImportedProfile {
    companyName: string;
    industry: string;
    region: string[];
    sasbSectors: string[];
    sasbIndustries: string[];
    governance: {
        boardOversight: string;
        sustainabilityCommittee: string;
        sustainabilityRole: string;
        reportingFrequency: string;
    };
    materialTopics: { topic: string; relevance: string }[];
    isImported: boolean;
}

// ===== TNFD Specific Types =====

export interface TNFDGovernance {
    boardOversight: string;
    managementRole: string;
    humanRightsPolicy: string; // Specific to TNFD
    indigenousPeoplesPolicy: string; // Specific to TNFD
}

export interface NatureLocation {
    id: string;
    siteName: string;
    coordinates?: string;
    biomes: string[];
    priority: 'high' | 'medium' | 'low';
    justification: string;
    biodiversityMetrics?: {
        speciesRichness?: string;
        protectedAreaProximity?: string;
        waterStressLevel?: string;
    };
    nearbyAssets?: string[];
}

export interface NexusAnalysis {
    locationId: string;
    riskId: string;
    interactionDescription: string;
    compoundedRiskLevel: 'high' | 'medium' | 'low';
}

export interface ImpactDependency {
    id: string;
    category: 'dependency' | 'impact';
    description: string;
    relatedAssets: string[]; // e.g., "Water"
    magnitude: 'high' | 'medium' | 'low';
}

export interface NatureRisk {
    id: string;
    type: 'physical' | 'transition';
    description: string;
    timeHorizon: 'short' | 'medium' | 'long';
    financialImpact: string; // Description found in "Assess"
    impactScore?: number; // 1-5
    likelihoodScore?: number; // 1-5
    materiality: 'high' | 'medium' | 'low';
}

export interface NatureScenario {
    id: string;
    name: string; // e.g. "Paris Agreement (1.5°C) + Nature Positive"
    description: string;
    resilienceAnalysis: string;
}

export interface NatureMetric {
    id: string;
    category: 'driver' | 'state' | 'service'; // TNFD metric categories
    name: string; // e.g. "Land use change"
    value: string;
    unit: string;
    target?: string;
    baseline?: string;
}

export interface NatureStrategy {
    riskId: string;
    type: 'avoid' | 'reduce' | 'restore' | 'regenerate' | 'transform';
    action: string;
    resourceAllocation?: string;
}

// ===== Main Data Structure =====

export interface TNFDData {
    // Step 0: Import
    importedProfile: ImportedProfile;

    // Step 1: Governance
    governance: TNFDGovernance;

    // Step 2: Locate & Evaluate (L+E)
    locations: NatureLocation[];
    nexusAnalysis: NexusAnalysis[];
    impacts: ImpactDependency[]; // Dependencies & Impacts

    // Step 3: Assess (A) (Materiality)
    risks: NatureRisk[]; // With materiality scores

    // Step 4: Scenarios
    scenarios: NatureScenario[];

    // Step 5: Metrics & Targets
    metrics: NatureMetric[];

    // Step 6: Strategy (P - Prepare)
    strategies: NatureStrategy[];

    // Step 7: Report
    disclosureDraft: string;
}

const defaultTNFDData: TNFDData = {
    importedProfile: {
        companyName: '',
        industry: '',
        region: [],
        sasbSectors: [],
        sasbIndustries: [],
        governance: {
            boardOversight: '',
            sustainabilityCommittee: '',
            sustainabilityRole: '',
            reportingFrequency: '',
        },
        materialTopics: [],
        isImported: false,
    },
    governance: {
        boardOversight: '',
        managementRole: '',
        humanRightsPolicy: '',
        indigenousPeoplesPolicy: '',
    },
    locations: [],
    nexusAnalysis: [],
    impacts: [],
    risks: [],
    scenarios: [],
    metrics: [],
    strategies: [],
    disclosureDraft: '',
};

interface TNFDContextType {
    data: TNFDData;
    setData: React.Dispatch<React.SetStateAction<TNFDData>>;

    // Updates
    setImportedProfile: (profile: ImportedProfile) => void;
    updateGovernance: (field: keyof TNFDGovernance, value: string) => void;

    // L+E
    addLocation: (location: NatureLocation) => void;
    updateLocation: (id: string, updates: Partial<NatureLocation>) => void;
    setNexusAnalysis: (analysis: NexusAnalysis[]) => void;
    setImpacts: (impacts: ImpactDependency[]) => void;

    // Assess
    setRisks: (risks: NatureRisk[]) => void;
    updateRisk: (id: string, updates: Partial<NatureRisk>) => void;

    // Scenarios
    addScenario: (scenario: NatureScenario) => void;

    // Metrics
    addMetric: (metric: NatureMetric) => void;

    // Strategy
    setStrategies: (strategies: NatureStrategy[]) => void;

    // Report
    setDisclosureDraft: (draft: string) => void;
}

const TNFDContext = createContext<TNFDContextType | undefined>(undefined);

export function TNFDProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<TNFDData>(defaultTNFDData);

    const setImportedProfile = useCallback((profile: ImportedProfile) => {
        setData(prev => ({ ...prev, importedProfile: { ...profile, isImported: true } }));
    }, []);

    const updateGovernance = useCallback((field: keyof TNFDGovernance, value: string) => {
        setData(prev => ({
            ...prev,
            governance: { ...prev.governance, [field]: value }
        }));
    }, []);

    const addLocation = useCallback((location: NatureLocation) => {
        setData(prev => ({
            ...prev,
            locations: [...prev.locations, location]
        }));
    }, []);

    const updateLocation = useCallback((id: string, updates: Partial<NatureLocation>) => {
        setData(prev => ({
            ...prev,
            locations: prev.locations.map(loc => loc.id === id ? { ...loc, ...updates } : loc)
        }));
    }, []);

    const setNexusAnalysis = useCallback((analysis: NexusAnalysis[]) => {
        setData(prev => ({ ...prev, nexusAnalysis: analysis }));
    }, []);

    const setImpacts = useCallback((impacts: ImpactDependency[]) => {
        setData(prev => ({ ...prev, impacts }));
    }, []);

    const setRisks = useCallback((risks: NatureRisk[]) => {
        setData(prev => ({ ...prev, risks }));
    }, []);

    const updateRisk = useCallback((id: string, updates: Partial<NatureRisk>) => {
        setData(prev => ({
            ...prev,
            risks: prev.risks.map(r => r.id === id ? { ...r, ...updates } : r)
        }));
    }, []);

    const addScenario = useCallback((scenario: NatureScenario) => {
        setData(prev => ({ ...prev, scenarios: [...prev.scenarios, scenario] }));
    }, []);

    const addMetric = useCallback((metric: NatureMetric) => {
        setData(prev => ({ ...prev, metrics: [...prev.metrics, metric] }));
    }, []);

    const setStrategies = useCallback((strategies: NatureStrategy[]) => {
        setData(prev => ({ ...prev, strategies }));
    }, []);

    const setDisclosureDraft = useCallback((disclosureDraft: string) => {
        setData(prev => ({ ...prev, disclosureDraft }));
    }, []);

    return (
        <TNFDContext.Provider value={{
            data, setData,
            setImportedProfile, updateGovernance,
            addLocation, updateLocation, setNexusAnalysis, setImpacts,
            setRisks, updateRisk,
            addScenario,
            addMetric,
            setStrategies,
            setDisclosureDraft
        }}>
            {children}
        </TNFDContext.Provider>
    );
}

export function useTNFD() {
    const context = useContext(TNFDContext);
    if (!context) throw new Error('useTNFD must be used within a TNFDProvider');
    return context;
}

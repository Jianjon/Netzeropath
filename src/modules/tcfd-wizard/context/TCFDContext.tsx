import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UnknownItem } from '../../../contexts/ModuleContext';

// ===== Risk Types =====
export interface ClimateRisk {
    id: string;
    type: 'transition' | 'physical';
    category: string; // policy, market, technology, reputation | acute, chronic
    name: string;
    description: string;
    likelihood: number; // 1-5
    impact: number; // 1-5
    timeHorizon: 'short' | 'medium' | 'long';
    source: 'ai' | 'user';
    userVerified?: boolean;
    reasoning?: string;
}

export interface ClimateOpportunity {
    id: string;
    category: string; // resource_efficiency, energy_source, products, markets, resilience
    name: string;
    description: string;
    likelihood: number;
    impact: number;
    source: 'ai' | 'user';
    userVerified?: boolean;
    reasoning?: string;
}

export interface AssetMapping {
    riskId: string;
    assetType: 'facility' | 'product_line' | 'supplier';
    assetName: string;
    impactDescription: string;
}

export interface ScenarioResult {
    scenarioName: string;
    temperature: string;
    businessImpact: string;
    financialImplication: string;
    strategicResponse: string;
    financialImpactScore: number; // -5 to +5
}

export interface GHGData {
    scope1: number | null;
    scope2: number | null;
    scope3: number | null;
    intensity: number | null;
    baseYear: number | null;
}

export interface ClimateTarget {
    id: string;
    metric: string;
    targetValue: string;
    targetYear: number;
    baseline: string;
    source: 'ai' | 'user';
}

// ===== Imported Profile (from M0/M1) =====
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

// ===== Main TCFD Data =====
export interface TCFDData {
    // Step 0: Imported from M0/M1
    importedProfile: ImportedProfile;

    // Step 1: Governance
    tcfdGovernance: {
        boardClimateOversight: string;
        managementClimateRole: string;
        climateReportingProcess: string;
    };

    // Step 2: Risks & Opportunities
    transitionRisks: ClimateRisk[];
    physicalRisks: ClimateRisk[];
    opportunities: ClimateOpportunity[];

    // Step 3: Materiality & Asset Mapping
    riskThreshold: { likelihood: number; impact: number };
    opportunityThreshold: { likelihood: number; impact: number };
    assetMappings: AssetMapping[];

    // Step 4: Scenario Analysis
    scenarios: {
        lowCarbon: ScenarioResult | null;
        highCarbon: ScenarioResult | null;
    };

    // Step 5: Metrics
    ghgEmissions: GHGData;
    targets: ClimateTarget[];

    // Step 6: Risk Management
    riskManagement: {
        ermIntegration: boolean;
        reviewFrequency: string;
        materialityThreshold: string;
        identificationProcess: string;
    };

    // Step 7: Report
    generatedReport: string;
    refinedReport: string;

    // Gap Tracking
    unknownItems: UnknownItem[];
}

const defaultTCFDData: TCFDData = {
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
    tcfdGovernance: {
        boardClimateOversight: '',
        managementClimateRole: '',
        climateReportingProcess: '',
    },
    transitionRisks: [],
    physicalRisks: [],
    opportunities: [],
    riskThreshold: { likelihood: 3.5, impact: 3.5 },
    opportunityThreshold: { likelihood: 3.0, impact: 3.0 },
    assetMappings: [],
    scenarios: {
        lowCarbon: null,
        highCarbon: null,
    },
    ghgEmissions: {
        scope1: null,
        scope2: null,
        scope3: null,
        intensity: null,
        baseYear: null,
    },
    targets: [],
    riskManagement: {
        ermIntegration: false,
        reviewFrequency: '',
        materialityThreshold: '',
        identificationProcess: '',
    },
    generatedReport: '',
    refinedReport: '',
    unknownItems: [],
};

// ===== Context Interface =====
interface TCFDContextValue {
    data: TCFDData;
    setImportedProfile: (profile: ImportedProfile) => void;
    updateGovernance: (field: keyof TCFDData['tcfdGovernance'], value: string) => void;
    addRisk: (risk: ClimateRisk) => void;
    removeRisk: (id: string) => void;
    addOpportunity: (opp: ClimateOpportunity) => void;
    removeOpportunity: (id: string) => void;
    updateRiskThreshold: (threshold: TCFDData['riskThreshold']) => void;
    addAssetMapping: (mapping: AssetMapping) => void;
    setScenarioResult: (scenario: 'lowCarbon' | 'highCarbon', result: ScenarioResult) => void;
    updateGHG: (field: keyof GHGData, value: number | null) => void;
    addTarget: (target: ClimateTarget) => void;
    updateRiskManagement: (field: keyof TCFDData['riskManagement'], value: any) => void;
    setGeneratedReport: (report: string) => void;
    setRefinedReport: (report: string) => void;
    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;
    resetTCFD: () => void;
}

const TCFDContext = createContext<TCFDContextValue | undefined>(undefined);

// ===== Provider =====
interface TCFDProviderProps {
    children: ReactNode;
    initialData?: Partial<TCFDData>;
}

export const TCFDProvider: React.FC<TCFDProviderProps> = ({ children, initialData }) => {
    const [data, setData] = useState<TCFDData>({ ...defaultTCFDData, ...initialData });

    const setImportedProfile = useCallback((profile: ImportedProfile) => {
        setData(prev => ({ ...prev, importedProfile: { ...profile, isImported: true } }));
    }, []);

    const updateGovernance = useCallback((field: keyof TCFDData['tcfdGovernance'], value: string) => {
        setData(prev => ({
            ...prev,
            tcfdGovernance: { ...prev.tcfdGovernance, [field]: value },
        }));
    }, []);

    const addRisk = useCallback((risk: ClimateRisk) => {
        setData(prev => ({
            ...prev,
            [risk.type === 'transition' ? 'transitionRisks' : 'physicalRisks']:
                [...prev[risk.type === 'transition' ? 'transitionRisks' : 'physicalRisks'], risk],
        }));
    }, []);

    const removeRisk = useCallback((id: string) => {
        setData(prev => ({
            ...prev,
            transitionRisks: prev.transitionRisks.filter(r => r.id !== id),
            physicalRisks: prev.physicalRisks.filter(r => r.id !== id),
        }));
    }, []);

    const addOpportunity = useCallback((opp: ClimateOpportunity) => {
        setData(prev => ({ ...prev, opportunities: [...prev.opportunities, opp] }));
    }, []);

    const removeOpportunity = useCallback((id: string) => {
        setData(prev => ({ ...prev, opportunities: prev.opportunities.filter(o => o.id !== id) }));
    }, []);

    const updateRiskThreshold = useCallback((threshold: TCFDData['riskThreshold']) => {
        setData(prev => ({ ...prev, riskThreshold: threshold }));
    }, []);

    const addAssetMapping = useCallback((mapping: AssetMapping) => {
        setData(prev => ({ ...prev, assetMappings: [...prev.assetMappings, mapping] }));
    }, []);

    const setScenarioResult = useCallback((scenario: 'lowCarbon' | 'highCarbon', result: ScenarioResult) => {
        setData(prev => ({ ...prev, scenarios: { ...prev.scenarios, [scenario]: result } }));
    }, []);

    const updateGHG = useCallback((field: keyof GHGData, value: number | null) => {
        setData(prev => ({ ...prev, ghgEmissions: { ...prev.ghgEmissions, [field]: value } }));
    }, []);

    const addTarget = useCallback((target: ClimateTarget) => {
        setData(prev => ({ ...prev, targets: [...prev.targets, target] }));
    }, []);

    const updateRiskManagement = useCallback((field: keyof TCFDData['riskManagement'], value: any) => {
        setData(prev => ({ ...prev, riskManagement: { ...prev.riskManagement, [field]: value } }));
    }, []);

    const setGeneratedReport = useCallback((report: string) => {
        setData(prev => ({ ...prev, generatedReport: report }));
    }, []);

    const setRefinedReport = useCallback((report: string) => {
        setData(prev => ({ ...prev, refinedReport: report }));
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
        setData(prev => ({ ...prev, unknownItems: prev.unknownItems.filter(i => i.id !== id) }));
    }, []);

    const resetTCFD = useCallback(() => {
        setData(defaultTCFDData);
    }, []);

    return (
        <TCFDContext.Provider
            value={{
                data,
                setImportedProfile,
                updateGovernance,
                addRisk,
                removeRisk,
                addOpportunity,
                removeOpportunity,
                updateRiskThreshold,
                addAssetMapping,
                setScenarioResult,
                updateGHG,
                addTarget,
                updateRiskManagement,
                setGeneratedReport,
                setRefinedReport,
                addUnknownItem,
                removeUnknownItem,
                resetTCFD,
            }}
        >
            {children}
        </TCFDContext.Provider>
    );
};

// ===== Hook =====
export const useTCFD = (): TCFDContextValue => {
    const context = useContext(TCFDContext);
    if (!context) {
        throw new Error('useTCFD must be used within a TCFDProvider');
    }
    return context;
};

export default TCFDContext;

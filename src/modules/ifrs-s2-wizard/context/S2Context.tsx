import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UnknownItem } from '../../../contexts/ModuleContext';

// Import types from TCFD module
import type { ClimateRisk, ClimateOpportunity, ScenarioResult, GHGData } from '../../tcfd-wizard/context/TCFDContext';

// ===== Asset Financial Data =====
export interface AssetFinancialData {
    id: string;
    assetName: string;
    assetType: 'facility' | 'equipment' | 'inventory' | 'other';
    bookValue: number;
    annualRevenue: number;
    location: string;
    exposedRiskIds: string[];
}

// ===== Financial Impact =====
export interface FinancialImpact {
    id: string;
    riskId: string;
    riskName: string;
    impactType: 'revenue_loss' | 'cost_increase' | 'asset_impairment';
    annualImpact: number;
    cumulativeImpact: number;
    timeHorizon: 'short' | 'medium' | 'long';
    scenarioType: 'lowCarbon' | 'highCarbon';
    assumptions: string;
}

// ===== Strategy Cost =====
export interface StrategyCost {
    id: string;
    riskId: string;
    strategyType: 'mitigation' | 'adaptation';
    strategyName: string;
    description: string;
    upfrontCost: number;
    annualCost: number;
    paybackYears: number;
    source: 'ai' | 'user';
}

// ===== Net Impact =====
export interface NetImpactResult {
    scenarioType: 'lowCarbon' | 'highCarbon';
    totalRiskImpact: number;
    totalOpportunityBenefit: number;
    totalStrategyCost: number;
    netImpact: number;
    npvAtDiscountRate: number;
}

// ===== Value Chain Item =====
export interface ValueChainItem {
    id: string;
    type: 'upstream' | 'downstream';
    entityName: string;
    relationship: 'supplier' | 'customer' | 'logistics';
    climateImpact: string;
    financialRelevance: 'high' | 'medium' | 'low';
    mitigationAction: string;
}

// ===== Imported TCFD Data =====
export interface ImportedTCFD {
    transitionRisks: ClimateRisk[];
    physicalRisks: ClimateRisk[];
    opportunities: ClimateOpportunity[];
    scenarios: {
        lowCarbon: ScenarioResult | null;
        highCarbon: ScenarioResult | null;
    };
    ghgEmissions: GHGData;
    targets: any[]; // Extended from TCFD
    riskManagement: any; // Extended from TCFD
    importedProfile: any; // Extended from M0
    tcfdGovernance: any; // Extended from M1
    companyName: string;
    industry: string;
    isImported: boolean;
}

// ===== Imported TNFD Data (M4+) =====
export interface NatureRisk {
    id: string;
    type: 'physical' | 'transition';
    description: string;
    financialImpact: string;
}

export interface ImportedTNFD {
    risks: NatureRisk[];
    impacts: any[]; // refined type if needed
    isImported: boolean;
}

// ===== Main S2 Data =====
export interface S2Data {
    // Step 0: Imported from M3 TCFD
    importedTCFD: ImportedTCFD;
    importedTNFD?: ImportedTNFD; // Optional M4+

    // Step 1: Asset Financial Data
    companyFinancials: CompanyFinancials; // NEW
    assets: AssetFinancialData[];

    // Step 2: Financial Impacts
    financialImpacts: FinancialImpact[];

    // Step 3: Strategy Costs
    strategyCosts: StrategyCost[];

    // Step 4: Opportunities (NEW)
    s2Opportunities: S2Opportunity[];

    // Step 5: Carbon Credit & Transition (NEW)
    carbonCreditPlan: CarbonCreditPlan;

    // Step 6: Net Impacts (Renumbered from 4)
    netImpacts: NetImpactResult[];
    discountRate: number;

    // Step 7: Value Chain (Renumbered from 5)
    valueChainItems: ValueChainItem[];

    // Step 6: Report
    generatedReport: string;

    // Gap Tracking
    unknownItems: UnknownItem[];
}

// ===== Company Financial Status (NEW) =====
export interface CompanyFinancials {
    annualRevenue: number;
    ebitda: number;
    capexBudget: number;
    riskAppetite: 'conservative' | 'moderate' | 'aggressive';
}

// ===== Climate Opportunity Valuation (NEW) =====
export interface S2Opportunity {
    id: string;
    opportunityName: string;
    type: 'resource_efficiency' | 'energy_source' | 'products_services';
    potentialRevenue: number;
    costSavings: number;
    investmentRequired: number;
    roi: number;
}

// ===== Carbon Credit & Transition Plan (NEW) =====
export interface CarbonCreditPlan {
    requiredOffsets: number; // tonnes CO2e
    purchasedCredits: number;
    averageCostPerCredit: number;
    totalCost: number;
    transitionBudget: number; // Funds allocated for internal transition
}

const defaultS2Data: S2Data = {
    importedTCFD: {
        transitionRisks: [],
        physicalRisks: [],
        opportunities: [],
        scenarios: { lowCarbon: null, highCarbon: null },
        ghgEmissions: { scope1: null, scope2: null, scope3: null, intensity: null, baseYear: null },
        targets: [],
        riskManagement: {},
        importedProfile: { governance: {} },
        tcfdGovernance: {},
        companyName: '',
        industry: '',
        isImported: false,
    },
    // Financial Status (Default)
    companyFinancials: {
        annualRevenue: 0,
        ebitda: 0,
        capexBudget: 0,
        riskAppetite: 'moderate',
    },
    assets: [],
    financialImpacts: [],
    strategyCosts: [],
    // Opportunities
    s2Opportunities: [],
    // Carbon Credit
    carbonCreditPlan: {
        requiredOffsets: 0,
        purchasedCredits: 0,
        averageCostPerCredit: 0,
        totalCost: 0,
        transitionBudget: 0,
    },
    netImpacts: [],
    discountRate: 0.08,
    valueChainItems: [],
    generatedReport: '',
    unknownItems: [],
};

// ===== Context Interface =====
interface S2ContextValue {
    data: S2Data;
    setImportedTCFD: (tcfd: ImportedTCFD) => void;
    setImportedTNFD: (tnfd: ImportedTNFD) => void;

    // Assets & Financials
    updateCompanyFinancials: (data: Partial<CompanyFinancials>) => void; // NEW
    addAsset: (asset: AssetFinancialData) => void;
    updateAsset: (id: string, updates: Partial<AssetFinancialData>) => void;
    removeAsset: (id: string) => void;

    // Financial Impacts
    addFinancialImpact: (impact: FinancialImpact) => void;
    removeFinancialImpact: (id: string) => void;

    // Strategy Costs
    addStrategyCost: (cost: StrategyCost) => void;
    removeStrategyCost: (id: string) => void;

    // Opportunities (NEW)
    addOpportunity: (opp: S2Opportunity) => void;
    removeOpportunity: (id: string) => void;

    // Carbon Credit (NEW)
    updateCarbonCreditPlan: (plan: Partial<CarbonCreditPlan>) => void;

    // Net Impacts
    calculateNetImpacts: () => void;
    setDiscountRate: (rate: number) => void;

    // Value Chain
    addValueChainItem: (item: ValueChainItem) => void;
    removeValueChainItem: (id: string) => void;

    // Report
    setGeneratedReport: (report: string) => void;

    // Unknown Items
    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;

    // Reset
    resetS2: () => void;
}

const S2Context = createContext<S2ContextValue | undefined>(undefined);

// ===== Provider =====
interface S2ProviderProps {
    children: ReactNode;
    initialData?: Partial<S2Data>;
}

export const S2Provider: React.FC<S2ProviderProps> = ({ children, initialData }) => {
    const [data, setData] = useState<S2Data>({ ...defaultS2Data, ...initialData });

    const setImportedTCFD = useCallback((tcfd: ImportedTCFD) => {
        setData(prev => ({ ...prev, importedTCFD: { ...tcfd, isImported: true } }));
    }, []);

    const setImportedTNFD = useCallback((tnfd: ImportedTNFD) => {
        setData(prev => ({ ...prev, importedTNFD: { ...tnfd, isImported: true } }));
    }, []);

    // Asset operations
    const addAsset = useCallback((asset: AssetFinancialData) => {
        setData(prev => ({ ...prev, assets: [...prev.assets, asset] }));
    }, []);

    const updateAsset = useCallback((id: string, updates: Partial<AssetFinancialData>) => {
        setData(prev => ({
            ...prev,
            assets: prev.assets.map(a => a.id === id ? { ...a, ...updates } : a),
        }));
    }, []);

    const removeAsset = useCallback((id: string) => {
        setData(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== id) }));
    }, []);

    // Financial Impact operations
    const addFinancialImpact = useCallback((impact: FinancialImpact) => {
        setData(prev => ({ ...prev, financialImpacts: [...prev.financialImpacts, impact] }));
    }, []);

    const removeFinancialImpact = useCallback((id: string) => {
        setData(prev => ({ ...prev, financialImpacts: prev.financialImpacts.filter(i => i.id !== id) }));
    }, []);

    // Strategy Cost operations
    const addStrategyCost = useCallback((cost: StrategyCost) => {
        setData(prev => ({ ...prev, strategyCosts: [...prev.strategyCosts, cost] }));
    }, []);

    const removeStrategyCost = useCallback((id: string) => {
        setData(prev => ({ ...prev, strategyCosts: prev.strategyCosts.filter(c => c.id !== id) }));
    }, []);

    // Net Impact calculation
    const calculateNetImpacts = useCallback(() => {
        const scenarios: ('lowCarbon' | 'highCarbon')[] = ['lowCarbon', 'highCarbon'];
        const results: NetImpactResult[] = scenarios.map(scenario => {
            const riskImpacts = data.financialImpacts
                .filter(i => i.scenarioType === scenario)
                .reduce((sum, i) => sum + i.annualImpact, 0);

            const strategyCost = data.strategyCosts.reduce(
                (sum, c) => sum + c.upfrontCost + (c.annualCost * 5),
                0
            );

            // Simple NPV calculation (5 year horizon)
            const r = data.discountRate;
            let npv = -strategyCost;
            const annualBenefit = -riskImpacts / 5; // Assume benefit = avoided risk
            for (let t = 1; t <= 5; t++) {
                npv += annualBenefit / Math.pow(1 + r, t);
            }

            return {
                scenarioType: scenario,
                totalRiskImpact: riskImpacts,
                totalOpportunityBenefit: 0, // TODO: Calculate from opportunities
                totalStrategyCost: strategyCost,
                netImpact: riskImpacts - strategyCost,
                npvAtDiscountRate: npv,
            };
        });
        setData(prev => ({ ...prev, netImpacts: results }));
    }, [data.financialImpacts, data.strategyCosts, data.discountRate]);

    const setDiscountRate = useCallback((rate: number) => {
        setData(prev => ({ ...prev, discountRate: rate }));
    }, []);

    // Value Chain operations
    const addValueChainItem = useCallback((item: ValueChainItem) => {
        setData(prev => ({ ...prev, valueChainItems: [...prev.valueChainItems, item] }));
    }, []);

    const removeValueChainItem = useCallback((id: string) => {
        setData(prev => ({ ...prev, valueChainItems: prev.valueChainItems.filter(v => v.id !== id) }));
    }, []);

    // Report
    const setGeneratedReport = useCallback((report: string) => {
        setData(prev => ({ ...prev, generatedReport: report }));
    }, []);

    // Unknown Items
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

    // Annual Financials
    const updateCompanyFinancials = useCallback((financials: Partial<CompanyFinancials>) => {
        setData(prev => ({ ...prev, companyFinancials: { ...prev.companyFinancials, ...financials } }));
    }, []);

    // Opportunities
    const addOpportunity = useCallback((opp: S2Opportunity) => {
        setData(prev => ({ ...prev, s2Opportunities: [...prev.s2Opportunities, opp] }));
    }, []);

    const removeOpportunity = useCallback((id: string) => {
        setData(prev => ({ ...prev, s2Opportunities: prev.s2Opportunities.filter(o => o.id !== id) }));
    }, []);

    // Carbon Credit Plan
    const updateCarbonCreditPlan = useCallback((plan: Partial<CarbonCreditPlan>) => {
        setData(prev => ({ ...prev, carbonCreditPlan: { ...prev.carbonCreditPlan, ...plan } }));
    }, []);

    // Reset
    const resetS2 = useCallback(() => {
        setData(defaultS2Data);
    }, []);

    return (
        <S2Context.Provider
            value={{
                data,
                setImportedTCFD,
                setImportedTNFD,
                addAsset,
                updateAsset,
                removeAsset,
                updateCompanyFinancials, // NEW
                addFinancialImpact,
                removeFinancialImpact,
                addStrategyCost,
                removeStrategyCost,
                addOpportunity, // NEW
                removeOpportunity, // NEW
                updateCarbonCreditPlan, // NEW
                calculateNetImpacts,
                setDiscountRate,
                addValueChainItem,
                removeValueChainItem,
                setGeneratedReport,
                addUnknownItem,
                removeUnknownItem,
                resetS2,
            }}
        >
            {children}
        </S2Context.Provider>
    );
};

// ===== Hook =====
export const useS2 = (): S2ContextValue => {
    const context = useContext(S2Context);
    if (!context) {
        throw new Error('useS2 must be used within an S2Provider');
    }
    return context;
};

export default S2Context;

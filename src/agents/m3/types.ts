
export interface ClimateScenario {
    id: string;
    name: string;
    source: 'IEA' | 'NGFS' | 'IPCC' | 'custom';
    type: 'transition' | 'physical' | 'combined';
    temperatureOutcome: '1.5C' | '2C' | '3C' | '4C+';
    timeHorizon: number;
    keyAssumptions: {
        carbonPrice?: { year: number; value: number; currency: string }[];
        energyMix?: { source: string; percentage: number }[];
        policyStringency?: 'high' | 'medium' | 'low';
    };
}

export interface ScenarioAnalysisResult {
    scenarioId: string;
    riskId: string;
    financialImpact: {
        category: 'revenue' | 'costs' | 'assets' | 'capital';
        estimatedImpact: { low: number; mid: number; high: number };
        currency: string;
        timeframe: string;
    }[];
    strategicImplications: string[];
    adaptationOptions: string[];
}

export interface TCFDDisclosure {
    governance: {
        boardOversight: string;
        managementRole: string;
    };
    strategy: {
        risksAndOpportunities: string;
        businessImpact: string;
        resilience: string;
    };
    riskManagement: {
        identification: string;
        assessment: string;
        integration: string;
    };
    metricsAndTargets: {
        metrics: string;
        scope12Emissions: string;
        scope3Emissions: string;
        targets: string;
    };
}

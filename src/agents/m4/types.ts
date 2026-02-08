export interface ClimateRisk {
    id: string;
    type: 'physical' | 'transition';
    category: string;
    description: string;
    timeHorizon: 'short' | 'medium' | 'long';
    likelihood: string;
    impact: string;
    financialImpact?: string;
}

export interface ClimateOpportunity {
    id: string;
    type: string;
    description: string;
    timeHorizon: 'short' | 'medium' | 'long';
    potentialFinancialImpact?: string;
}

export interface GHGInventory {
    reportingYear: number;
    organizationalBoundary: 'operational-control' | 'financial-control' | 'equity-share';
    scope1: {
        total: number;
        unit: 'tCO2e';
        bySource: { source: string; emissions: number; methodology: string }[];
        biogenic?: number;
    };
    scope2: {
        locationBased: number;
        marketBased: number;
        unit: 'tCO2e';
        electricityUsage: { amount: number; unit: string };
        emissionFactor: { value: number; source: string };
    };
    scope3: {
        total: number;
        unit: 'tCO2e';
        byCategory: {
            category: number;
            name: string;
            emissions: number;
            methodology: string;
            dataQuality: 'primary' | 'secondary' | 'estimated';
        }[];
        includedCategories: number[];
        excludedCategories: { category: number; reason: string }[];
    };
    intensityMetrics: { metric: string; value: number; unit: string; denominator: string }[];
}

export interface TransitionPlan {
    overview: {
        netZeroTarget: { year: number; scope: string };
        interimTargets: { year: number; reduction: number; baseline: number }[];
        strategicApproach: string;
    };
    decarbonizationLevers: {
        lever: string;
        description: string;
        expectedReduction: number;
        timeline: string;
        investment: string;
        status: 'planned' | 'in-progress' | 'completed';
    }[];
    financialPlanning: {
        totalInvestment: string;
        annualBudget: string;
        fundingSources: string[];
        roi: string;
    };
    governance: { accountability: string; incentives: string; monitoring: string };
    assumptions: string[];
    risks: string[];
}

export interface S2ClimateDisclosure {
    governance: {
        boardOversight: {
            responsibility: string;
            frequency: string;
            informationProvided: string[];
            decisionsMade: string[];
        };
        managementRole: {
            positions: string[];
            responsibilities: string[];
            reportingMechanism: string;
        };
    };
    strategy: {
        risksAndOpportunities: {
            climateRisks: ClimateRisk[];
            climateOpportunities: ClimateOpportunity[];
        };
        businessImpact: { current: string; anticipated: string; financialEffects: string };
        resilience: { scenarioAnalysis: string; responseStrategies: string };
        transitionPlan: TransitionPlan;
    };
    riskManagement: {
        identification: string;
        assessment: string;
        prioritization: string;
        monitoring: string;
        integration: string;
    };
    metricsAndTargets: {
        ghgInventory: GHGInventory;
        climateRelatedMetrics: { category: string; metrics: { name: string; value: unknown; unit: string }[] }[];
        targets: {
            metric: string;
            targetValue: unknown;
            targetYear: number;
            baselineYear: number;
            baselineValue: unknown;
            progress: number;
            validatedBy?: string;
        }[];
    };
}

export interface TCFDData {
    governance: {
        boardOversight: string;
        managementRole: string;
    };
    strategy: {
        risks: Array<{
            id: string;
            description: string;
            impact: string;
            timeframe: 'short' | 'medium' | 'long';
        }>;
        opportunities: Array<{
            id: string;
            description: string;
            impact: string;
        }>;
    };
    metrics: {
        scope1: number;
        scope2: number;
        scope3: number;
        otherMetrics: Record<string, any>;
    };
}

export interface SASBData {
    industry: string;
    topics: Array<{
        code: string;
        name: string;
        accountingMetrics: Array<{
            code: string;
            value: string | number;
            unit: string;
        }>;
    }>;
}

export interface IFRSS2Data {
    governance: {
        bodyInfo: string;
        managementResponsibility: string;
    };
    strategy: {
        climateRisks: Array<{
            id: string;
            description: string;
            financialImpact: string;
            timeHorizon: string;
        }>;
        climateOpportunities: Array<{
            id: string;
            description: string;
        }>;
    };
    metrics: {
        ghgEmissions: {
            scope1: number;
            scope2: number;
            scope3: number;
        };
        industryMetrics: Array<{
            code: string;
            value: string | number;
            category: string;
        }>;
    };
}

export interface IFRSS1Data {
    governance: {
        bodyInfo: string;
        managementResponsibility: string;
    };
    strategy: {
        risks: Array<{
            id: string;
            description: string;
            timeHorizon: string;
            financialEffects: string;
        }>;
        opportunities: Array<{
            id: string;
            description: string;
        }>;
    };
    riskManagement: {
        processes: string[]; // Inferred processes
    };
    metricsAndTargets: {
        metrics: Array<{
            code: string;
            value: string | number;
            unit: string;
            category: string; // e.g. 'Social Capital'
        }>;
    };
}

export interface MappingResult {
    source: 'TCFD' | 'SASB';
    target: 'IFRS_S2' | 'IFRS_S1';
    mappedData: Partial<IFRSS2Data> | Partial<IFRSS1Data>;
    confidence: number;
    gaps: string[];
}

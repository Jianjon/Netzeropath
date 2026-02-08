
// Basic types reused from TNFDContext for consistency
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

export interface NatureLocationInput {
    locations: {
        id: string;
        name: string;
        address?: string; // Optional geo-coding input
        coordinates?: string;
        activityType: string; // e.g., "Manufacturing", "Mining"
    }[];
    sector: string;
}

export interface NatureLocationOutput {
    screenedLocations: NatureLocation[];
    summary: string;
    methodologyUsed: string; // e.g., "TNFD LEAP + ENCORE + RAG Search"
}

export interface ClimateRiskInput {
    id: string;
    description: string;
    type: 'physical' | 'transition';
}

export interface NatureClimateNexusInput {
    locations: NatureLocation[];
    climateRisks: ClimateRiskInput[]; // From TCFD module
}

export interface NatureClimateNexusOutput {
    nexusAnalysis: {
        locationId: string;
        riskId: string;
        interactionDescription: string; // How climate risk exacerbates nature risk
        compoundedRiskLevel: 'high' | 'medium' | 'low';
    }[];
    summary: string;
}

export interface ImpactDependencyInput {
    locationId: string;
    biomes: string[];
    sector: string;
}

export interface ImpactDependencyOutput {
    dependencies: {
        asset: string; // e.g. "Groundwater"
        description: string;
        magnitude: 'high' | 'medium' | 'low';
    }[];
    impacts: {
        driver: string; // e.g. "Water Usage"
        description: string;
        magnitude: 'high' | 'medium' | 'low';
    }[];
    summary: string;
}

export interface NatureFinancialRiskInput {
    dependencies: ImpactDependencyOutput['dependencies'];
    impacts: ImpactDependencyOutput['impacts'];
    sector: string;
}

export interface NatureFinancialRiskOutput {
    risks: {
        id: string;
        category: 'physical' | 'transition';
        description: string;
        financialImpact: string; // "Revenue" | "Cost" | "Asset Value"
        potentialAmount?: string; // e.g. "USD 1M - 5M"
    }[];
    opportunities: {
        id: string;
        description: string;
        financialBenefit: string;
    }[];
    summary: string;
}

export interface NatureStrategyInput {
    risks: NatureFinancialRiskOutput['risks'];
    opportunities: NatureFinancialRiskOutput['opportunities'];
    sector: string;
}

export interface NatureStrategyOutput {
    strategies: {
        id: string;
        riskId: string; // Linked Risk
        type: 'avoid' | 'reduce' | 'restore' | 'regenerate' | 'transform'; // AR3T framework
        action: string;
        target: string; // e.g., "Zero deforestation by 2030"
    }[];
    summary: string;
}

export interface TNFDReportInput {
    locations: NatureLocation[];
    nexusAnalysis: NatureClimateNexusOutput['nexusAnalysis'];
    dependencies: ImpactDependencyOutput['dependencies'];
    impacts: ImpactDependencyOutput['impacts'];
    risks: NatureFinancialRiskOutput['risks'];
    opportunities: NatureFinancialRiskOutput['opportunities'];
    strategies: NatureStrategyOutput['strategies'];
    sector: string;
}

export interface TNFDReportOutput {
    governance: string;
    strategy: string;
    riskManagement: string;
    metricsAndTargets: string;
    executiveSummary: string;
    markdownReport: string;
}






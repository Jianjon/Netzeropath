export type ModuleType = 'PROJECT_NEXUS' | 'CARBON_MGMT' | 'ESG_REPORT' | 'IFRS_S1' | 'TCFD_S2' | 'AI_LEARNING' | 'CARBON_SCOPE_1_2' | 'CARBON_SCOPE_3' | 'CARBON_MANAGEMENT_PROCEDURES' | 'IFRS_S2' | 'ESG_MATERIALITY';

export interface ActivityLogItem {
    id: string;
    moduleId: ModuleType;
    timestamp: Date;
    title: string; // e.g., "Completed Scope 1 Inventory"
    description: string; // e.g., "Total emissions: 1,200 tCO2e"
    tags: string[]; // e.g., ["ghg", "milestone", "risk"]
    dataSnapshot?: any; // Optional: snapshot of key data for quick reference
    linkTo?: string; // Internal link to the specific module page
    importance: 'low' | 'medium' | 'high'; // To filter for high-level timeline
}

export interface ProjectMemory {
    companyId: string;
    activities: ActivityLogItem[];
    // Summaries for quick dashboard access
    summaries: {
        carbon?: {
            totalEmissions: string;
            lastInventoryDate: Date;
            reductionTarget?: string;
        };
        esg?: {
            materialTopics: string[];
            reportProgress: number; // 0-100
            lastUpdated: Date;
        };
        tcfd?: {
            topRisks: string[];
            scenariosRun: number;
            financialImpactEstimate?: string;
        };
        learning?: {
            completedUnits: number;
            currentLevel: string;
        };
    };
    lastUpdated: Date;
}

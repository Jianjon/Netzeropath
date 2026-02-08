/**
 * Agent Exports
 */

// M0 - Company Profile
export * from './m0';

// M1 - SASB
export * from './m1';

// M2 - IFRS S1
export * from './m2';

// M3 - TCFD
export * from './m3';

// M4 - IFRS S2
export * from './m4';

// M3.5 - TNFD
export * from './m3_5';


// Orchestrator
export * from './orchestrator';

// Re-export types
export type { SASBRecommendation, WebScraperOutput } from './m0';
export type {
    IndustryBenchmark,
    MaterialityAssessment,
    MetricDefinition,
    DisclosureContent,
} from './m1';
export type {
    S1GovernanceDisclosure,
    S1StrategyDisclosure,
    S1RiskManagementDisclosure,
    S1MetricsDisclosure,
    S1TargetsDisclosure,
} from './m2';
export type {
    ClimateScenario,
    ScenarioAnalysisResult,
    TCFDDisclosure,
} from './m3';
export type {
    GHGInventory,
    TransitionPlan,
    S2ClimateDisclosure,
} from './m4';

// M4 IFRS S2 Wizard Module Exports

// Main Wizard
export { S2Wizard } from './S2Wizard';

// Context
export { S2Provider, useS2 } from './context/S2Context';

// Re-export types
export type {
    S2Data,
    AssetFinancialData,
    FinancialImpact,
    StrategyCost,
    NetImpactResult,
    ValueChainItem,
    ImportedTCFD,
} from './context/S2Context';

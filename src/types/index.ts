/**
 * IFRS S1/S2 Multi-Agent Platform - Core Type Definitions
 * 
 * This file contains all shared TypeScript types used across the platform.
 */

// ============================================================================
// Agent Types
// ============================================================================

export type AgentRole =
    | 'orchestrator'
    | 'company-profile'
    | 'sasb'
    | 's1'
    | 'tcfd'
    | 'tcfd'
    | 's2'
    | 'finance'
    | 'ai-assistant'
    | 'migration-specialist'
    | 'analyst'
    | 'nature_location_researcher';

export type AgentStatus = 'idle' | 'thinking' | 'generating' | 'complete' | 'error';

export interface AgentMessage {
    id: string;
    role: 'user' | 'agent' | 'system';
    agentId?: AgentRole;
    content: string;
    timestamp: Date;
    metadata?: Record<string, unknown>;
}

export interface AgentContext {
    projectId: string;
    moduleId: string;
    stepId: string;
    previousOutputs: Record<string, unknown>;
    userInputs: Record<string, unknown>;
}

export interface AgentResponse {
    success: boolean;
    content: string;
    structuredData?: Record<string, unknown>;
    nextActions?: AgentAction[];
    error?: string;
}

export interface AgentAction {
    type: 'navigate' | 'update' | 'generate' | 'validate';
    target: string;
    payload?: Record<string, unknown>;
}


// ============================================================================
// Traceability & RAG Types
// ============================================================================

export interface SourceCitation {
    type: 'rag' | 'llm' | 'user-input' | 'hybrid';
    confidence: 'high' | 'medium' | 'low';
    sources: {
        documentId: string;        // e.g., "SASB-Semiconductors-2023"
        documentName: string;      // e.g., "SASB Semiconductors Standard"
        section?: string;          // e.g., "TC-SC-110a.1"
        pageNumber?: number;       // e.g., 45
        paragraph?: string;        // e.g., "§4.2.1"
        url?: string;              // Official source URL
        retrievedAt: Date;
    }[];
    reasoning?: string;            // Why this source was chosen
}

export interface Traceable {
    source: 'user' | 'agent' | 'system';
    agentId?: AgentRole;
    timestamp: Date;
    confidence?: number;
    reasoning?: string;
    userVerified?: boolean;
    citation?: SourceCitation;     // Phase 26: RAG Integration
}

// ============================================================================
// A2A (Agent-to-Agent) Communication Types
// ============================================================================

export interface A2AMessage {
    id: string;
    fromAgent: AgentRole;
    toAgent: AgentRole;
    messageType: 'request' | 'response' | 'context-pass';
    payload: Record<string, unknown>;
    timestamp: Date;
}

export interface A2AContextPass {
    sourceModule: string;
    targetModule: string;
    data: Record<string, unknown>;
    dataType: 'company-profile' | 'risks' | 'opportunities' | 'metrics' | 'report';
}

// ============================================================================
// A2UI (Agent-to-UI) Communication Types
// ============================================================================

export type A2UIMessageType =
    | 'thinking'
    | 'content'
    | 'progress'
    | 'action'
    | 'complete'
    | 'error';

export interface A2UIMessage {
    type: A2UIMessageType;
    agentId: AgentRole;
    payload: {
        text?: string;
        progress?: number;
        action?: UIAction;
        error?: string;
    };
    timestamp: Date;
}

export interface UIAction {
    type: 'show-modal' | 'update-form' | 'navigate' | 'highlight';
    target: string;
    data?: Record<string, unknown>;
}

// ============================================================================
// Module Types
// ============================================================================

export type ModuleId =
    | 'company-profile'
    | 'sasb'
    | 's1'
    | 'tcfd'
    | 's2';

export type ModuleStatus =
    | 'locked'
    | 'available'
    | 'in-progress'
    | 'complete';

export interface ModuleConfig {
    id: ModuleId;
    name: string;
    description: string;
    dependencies: ModuleId[];
    steps: ModuleStep[];
    agents: AgentRole[];
}

export interface ModuleStep {
    id: string;
    name: string;
    description: string;
    order: number;
    status: 'pending' | 'active' | 'complete' | 'skipped';
    requiredInputs: string[];
    outputs: string[];
}

export interface ModuleProgress {
    moduleId: ModuleId;
    currentStep: number;
    totalSteps: number;
    completedSteps: string[];
    data: Record<string, unknown>;
    lastUpdated: Date;
}

// ============================================================================
// Company Profile Types (Module 0)
// ============================================================================

export interface CompanyProfile {
    id: string;
    basicInfo: CompanyBasicInfo;
    sasbClassification: SASBClassification;
    operationalInfo: OperationalInfo;
    sustainabilityStatus: SustainabilityStatus;
    createdAt: Date;
    updatedAt: Date;
}

export interface CompanyBasicInfo {
    name: string;
    taxId?: string;
    industry: string;
    subIndustry?: string;
    industryDescription?: string;
    revenueRange: RevenueRange;
    employeeCount: EmployeeCountRange;
    operatingRegions: string[];
    headquarters: string;
    website?: string;
}

export type RevenueRange =
    | 'under-100m'
    | '100m-500m'
    | '500m-1b'
    | '1b-5b'
    | '5b-10b'
    | 'over-10b';

export type EmployeeCountRange =
    | 'under-50'
    | '50-200'
    | '200-500'
    | '500-1000'
    | '1000-5000'
    | '5000-10000'
    | 'over-10000';

export interface SASBClassification {
    sector: string;
    sectorCode: string;
    industry: string;
    industryCode: string;
    materialTopics: MaterialTopic[];
}

export interface CriticalAsset {
    id: string;
    name: string;
    location: {
        address?: string;
        lat?: number;
        lng?: number;
    };
    type: 'factory' | 'office' | 'warehouse' | 'datacenter' | 'other';
    value: number; // TWD
    insuranceCoverage: number; // percentage 0-100
}

export interface EnergyResourceProfile {
    energyMix: {
        source: 'grid' | 'renewable' | 'natural-gas' | 'diesel' | 'other';
        percentage: number;
    }[];
    waterSource: 'tap' | 'ground' | 'surface' | 'recycled';
}

export interface MaterialTopic {
    id: string;
    name: string;
    category: 'environment' | 'social' | 'governance';
    relevance: 'high' | 'medium' | 'low';
    metrics: string[];
}

export interface OperationalInfo {
    productLines: string[];
    valueChainStages: ('upstream' | 'direct-operations' | 'downstream')[];
    majorSupplierTypes: string[];
    majorCustomerTypes: string[];
    criticalAssets?: CriticalAsset[];      // New for TCFD Physical Risk
    energyProfile?: EnergyResourceProfile; // New for TCFD Transition Risk
    keyMaterials?: KeyMaterial[];          // New for Supply Chain Risk
}

export interface KeyMaterial {
    name: string;
    procurementVol: number; // value or volume
    sourceRegion: string;
}

export interface SustainabilityStatus {
    hasESGReport: boolean;
    lastReportYear?: number;
    hasGHGInventory: boolean;
    ghgInventoryScope?: ('scope1' | 'scope2' | 'scope3')[];
    certifications: string[];
    targets: SustainabilityTarget[];
}

export interface SustainabilityTarget {
    type: 'emission-reduction' | 'renewable-energy' | 'water' | 'waste' | 'other';
    description: string;
    targetYear: number;
    targetValue: string;
    baselineValue?: string;
}

export interface CompanyFinancials {
    reportingYear: number; // e.g., 2024
    currency: string;      // e.g., "USD", "TWD"
    revenue: number;       // Annual Revenue
    operatingExpenses: number;
    netIncome: number;
    totalAssets: number;
    totalLiabilities: number;
    capitalExpenditure: number; // CapEx
    // Optional granular data for climate connectivity
    rAndDExpenses?: number;
    energyCosts?: number;
    carbonTax?: number;
    majorAssetLocations?: {
        location: string;
        assetValue: number;
    }[];
}

// ============================================================================
// SASB Disclosure Types (Module 1)
// ============================================================================

export interface SASBDisclosure {
    topicCode: string;
    content: {
        management: {
            policyAndGoals: string;
            approach: string;
            governance: string;
        };
        performance: {
            metricCode: string;
            value: number | string;
            unit: string;
            context: string;
            trend: string;
        }[];
        outlook: {
            targets: string;
            initiatives: string;
        };
    };
    lastUpdated: Date;
    status: 'draft' | 'final';
}

// ============================================================================
// TCFD Types (Module 3)
// ============================================================================

export type RiskCategory =
    | 'transition-policy'
    | 'transition-market'
    | 'transition-technology'
    | 'transition-reputation'
    | 'physical-acute'
    | 'physical-chronic';

export type OpportunityCategory =
    | 'resource-efficiency'
    | 'energy-source'
    | 'products-services'
    | 'markets'
    | 'resilience';

export interface ClimateRisk {
    id: string;
    name: string;
    description: string;
    category: RiskCategory;
    likelihood: 1 | 2 | 3 | 4 | 5;
    impact: 1 | 2 | 3 | 4 | 5;
    timeHorizon: 'short' | 'medium' | 'long';
    affectedAssets: string[];
    financialImpact?: FinancialImpact;
    mitigationStrategies: Strategy[];
}

export interface ClimateOpportunity {
    id: string;
    name: string;
    description: string;
    category: OpportunityCategory;
    likelihood: 1 | 2 | 3 | 4 | 5;
    impact: 1 | 2 | 3 | 4 | 5;
    timeHorizon: 'short' | 'medium' | 'long';
    financialBenefit?: FinancialImpact;
}

// ============================================================================
// IFRS S2 Advanced Types (Module 4 Extension)
// ============================================================================

export interface ScenarioAnalysisDetail {
    scenarios: {
        id: string;
        name: string; // e.g., "NGFS Net Zero 2050", "IPCC SSP2-4.5"
        temperatureOutcome: string; // e.g., "1.5°C", ">3°C"
        description: string;
        keyAssumptions: {
            parameter: string; // e.g., "2030 Carbon Price"
            value: string;     // e.g., "USD 100/tCO2"
        }[];
        implications: {
            timeHorizon: 'short' | 'medium' | 'long';
            description: string;
            financialImpact?: string; // Qualitative or quantitative description
        }[];
    }[];
    resilienceAssessment: string;
}

export interface FinancialLinkage {
    sustainabilityItemId: string; // Linked to Risk ID or Opportunity ID
    relatedFinancialLines: ('Revenue' | 'CostOfSales' | 'OpEx' | 'CapEx' | 'Assets' | 'Liabilities')[];
    description: string; // How the sustainability issue impacts the financial line item
    quantitativeEstimate?: {
        amount: string;
        currency: string;
    };
    accountingStandardRef?: {
        standard: string; // e.g., "IAS 36"
        explanation: string; // Why this standard is relevant
    };
}

export interface FinancialImpact {
    type: 'revenue' | 'cost' | 'asset-value' | 'capital-allocation';
    amount?: string | number; // Allow both for backward compatibility
    currency?: string;
    description: string;
    period?: 'annual' | 'one-time' | 'cumulative';
    confidence?: 'low' | 'medium' | 'high';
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
    lastUpdated: Date;
    status: 'draft' | 'final';
    // G9 Fix: Optional structured fields for S2 alignment
    structuredData?: {
        climateRisks?: ClimateRisk[];
        climateOpportunities?: ClimateOpportunity[];
        scenarioAnalysis?: ScenarioAnalysisDetail;
    };
}

export interface Strategy {
    id: string;
    name: string;
    description: string;
    type: 'mitigation' | 'adaptation' | 'transformation';
    timeframe: 'short' | 'medium' | 'long';
    estimatedCost?: FinancialImpact;
    expectedBenefit?: FinancialImpact;
    kpis: KPI[];
}

export interface KPI {
    id: string;
    name: string;
    unit: string;
    baselineValue?: number;
    targetValue?: number;
    currentValue?: number;
    targetYear?: number;
}

// ============================================================================
// Project & Session Types
// ============================================================================

export interface Project {
    id: string;
    name: string;
    companyProfile?: CompanyProfile;
    modules: Record<ModuleId, ModuleProgress>;
    createdAt: Date;
    updatedAt: Date;
    owner: string;
}

export interface Session {
    id: string;
    projectId: string;
    userId: string;
    startedAt: Date;
    lastActivity: Date;
    currentModule?: ModuleId;
    currentStep?: string;
    chatHistory: AgentMessage[];
}

// ============================================================================
// Local Storage Types
// ============================================================================

export interface LocalStorageSchema {
    projects: Project[];
    currentProjectId?: string;
    userPreferences: UserPreferences;
    offlineQueue: OfflineAction[];
}

export interface UserPreferences {
    language: 'zh-TW' | 'en';
    theme: 'light' | 'dark' | 'system';
    autoSave: boolean;
    showTutorial: boolean;
}

export interface OfflineAction {
    id: string;
    type: 'create' | 'update' | 'delete';
    entity: string;
    data: Record<string, unknown>;
    timestamp: Date;
    synced: boolean;
}

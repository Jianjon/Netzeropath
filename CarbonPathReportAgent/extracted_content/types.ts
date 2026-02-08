
export type View =
    | 'profile-manager'
    | 'tcfd' | 'tcfd-wizard'
    | 'ifrs-s1' | 'ifrs-s1-simulator'
    | 'ifrs-s2' | 'ifrs-s2-wizard'
    | 'esg-report'
    | 'esg-report-group'
    | 'sasb'
    | 'sbti'
    | 'carbon-mgmt'
    | 'ai-learning' | 'ai-learning-exec'
    // Module 1: Carbon Management
    | 'carbon-inventory'
    | 'carbon-inventory-scope12'
    | 'carbon-inventory-scope12-plan'
    | 'carbon-inventory-scope12-exec'
    | 'carbon-inventory-scope12-check'
    | 'carbon-inventory-scope12-act'
    | 'carbon-inventory-scope3'
    | 'carbon-inventory-scope3-iso'
    | 'carbon-inventory-scope3-iso-exec'
    | 'carbon-inventory-scope3-ghg'
    | 'carbon-inventory-scope3-ghg-exec'
    | 'carbon-inventory-verification'
    | 'carbon-inventory-verification-exec'
    | 'carbon-footprint'
    | 'carbon-footprint-product'
    | 'carbon-footprint-service'
    | 'carbon-reduction'
    | 'carbon-neutrality'
    | 'carbon-fee'
    | 'cbam'
    | 'sustainability-standards-overview'
    // Module 2: ESG Report
    | 'esg-report-group'
    | 'esg-materiality'
    | 'esg-materiality-simulator'
    | 'esg-environment-overview'
    | 'esg-environment-energy'
    | 'esg-environment-water'
    | 'esg-environment-waste'
    | 'esg-environment-bio'
    | 'esg-social-overview'
    | 'esg-social-workplace'
    | 'esg-social-human-rights'
    | 'esg-social-participation'
    | 'esg-social-product'
    | 'esg-governance-overview'
    | 'esg-governance-corporate'
    | 'esg-governance-risk'
    | 'esg-governance-supply-chain'
    | 'esg-governance-economic'
    | 'esg-report-integration'
    | 'esg-report-integration-edit'
    | 'esg-performance'
    // Module 4: Climate Disclosure
    | 'climate-disclosure';

// Types for Report Editor
export interface ReportSection {
    id: string;
    title: string;
    formId?: string;
    content: string;
    children?: ReportSection[];
}

export interface SimpleFormField {
    id: string;
    label: string;
    type: 'text' | 'number' | 'textarea' | 'select';
    options?: string[];
    placeholder?: string;
    description?: string;
    rows?: number;
}

export interface ListFormField {
    id: string;
    label: string;
    type: 'list';
    description?: string;
    itemFields: SimpleFormField[];
    buttonLabel?: string;
}

export type FormField = SimpleFormField | ListFormField;

export interface DataFormGroup {
    title: string;
    description?: string;
    fields: FormField[];
}

export interface DataForm {
    id: string;
    title: string;
    description: string;
    griReference?: string;
    groups: DataFormGroup[];
}

export type FormListItem = Record<string, string | number>;
export type FormData = Record<string, string | number | FormListItem[]>;

// New types for versioning and content health
export interface ContentHealth {
    score: number;
    suggestions: string[];
}

export interface ReportContentState {
    versions: string[];
    activeVersion: number;
}

export type ReportContents = Record<string, ReportContentState>;

// Type for Regulations Explorer
export interface RegulationMap {
    id: string;
    category: '通用準則' | '經濟' | '環境' | '社會' | '職業安全衛生';
    griStandard: string;
    description: string;
    taiwanLaw?: string;
    internationalStandard?: string;
    practicalPoints?: string;
    suggestedKPIs?: string;
    responsibleDepartments?: string;
}

// Type for Materiality Editor
export interface MaterialIssue {
    id: string;
    name: string;
    description: string;
    category: '治理面' | '環境面' | '社會面';
    gri: string;
    primaryStakeholders: string;
    secondaryStakeholders: string;
    nonGRI: string;
}

export interface StakeholderGroup {
    id: string;
    name: string;
    count: number;
}

export type ImpactScores = Record<string, {
    posL?: number;
    posI?: number;
    negL?: number;
    negI?: number;
}>;

export type FinancialImpactScores = Record<string, {
    opportunity?: number; // Financial opportunity
    risk?: number;       // Financial risk
}>;

// --- TCFD & Climate Risk Types ---

export interface CompanyProfile {
    industry: string;
    revenue: string;
    regions: string[];
    valueChain: string[];
    description?: string;
    website?: string;
    uploadedFiles?: { name: string; content: string }[];
    riskAnalysis?: string;
    memo?: string;
    governance?: {
        boardOversight: string;
        managementRole: string;
        reportingFrequency: string;
    };
    name?: string;
    sasbSector?: string;
    sasbIndustry?: string;
}

export interface RiskAssessmentItem {
    category: 'Transition Risk' | 'Physical Risk' | 'Opportunity';
    subCategory: string;
    issue: string;
    description: string;
    likelihood: number;
    impact: number;
    timeHorizon: 'Short' | 'Medium' | 'Long';
}

export interface ScenarioAnalysisResult {
    scenario_name: string;
    business_impact: string;
    financial_implication: string;
    strategic_response: string;
    financial_impact_score: number;
    reasoning?: string;
}

export interface StrategyItem {
    risk_opportunity: string;
    strategy_text: string;
    time_horizon: 'Short' | 'Medium' | 'Long';
    category: 'Mitigation' | 'Adaptation' | 'Transfer' | 'Capture';
    financial_implication: string;
    kpis: string[];
}
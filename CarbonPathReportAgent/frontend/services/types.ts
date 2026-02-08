// Type definitions for TCFD API
// These should match the backend ProjectContext types

export interface ProjectContext {
    projectId: string;
    companyProfile: {
        name: string;
        industry: string;
        region: string;
        revenueScale: string;
        description?: string;
    };
    orgStructure: {
        highestGovernanceBody: string;
        climateCommittee: string;
        responsibleOfficer: string;
        existingPolicies: string[];
    };
    assetList: Array<{
        id: string;
        name: string;
        category: string;
        location: { lat?: number; lng?: number; address?: string };
        valueEstimate: string;
    }>;
    ghgInventory: {
        baseYear: string;
        scope1: number;
        scope2: number;
        scope3?: number;
    };
    riskManagement: {
        riskScale: string;
        existingCategories: string[];
    };
    userExpertise: 'Novice' | 'Intermediate' | 'Expert';
}

export interface AgentOutputArtifact {
    agent_role: string;
    status: 'complete' | 'partial' | 'error';
    insight_payload: any;
    next_step_recommendation?: string;
    ready_for?: string;
}

export interface GovernanceOutput extends AgentOutputArtifact {
    agent_role: 'GovernanceAgent';
    insight_payload: {
        board_oversight: string;
        management_role: string;
        remuneration_link?: string;
    };
}

export interface RiskLibrary extends AgentOutputArtifact {
    agent_role: 'ConsultantAgent';
    insight_payload: {
        risks: Array<{
            id: string;
            category: string;
            title: string;
            description: string;
            timeHorizon: 'short' | 'medium' | 'long';
            valueChainStage: 'upstream' | 'operations' | 'downstream';
        }>;
        opportunities: Array<{
            id: string;
            category: string;
            title: string;
            description: string;
        }>;
    };
}

export interface MaterialityAssessment extends AgentOutputArtifact {
    agent_role: 'RiskAssetMappingAgent';
    insight_payload: {
        high_priority_risks: Array<{
            risk_id: string;
            likelihood: number;
            impact: number;
            materiality_score: number;
            affected_assets: string[];
        }>;
        matrix_data: any;
    };
}

export interface ScenarioResults extends AgentOutputArtifact {
    agent_role: 'ScenarioAgent';
    insight_payload: {
        scenarios: Array<{
            name: string;
            temperature: string;
            financial_impacts: {
                revenue: string;
                expenditures: string;
                assets: string;
                capital: string;
            };
            resilience_assessment: string;
        }>;
    };
}

export interface MetricsOutput extends AgentOutputArtifact {
    agent_role: 'MetricsAgent';
    insight_payload: {
        strategies: Array<{
            type: 'Mitigation' | 'Adaptation' | 'Transfer' | 'Accept';
            action: string;
            target: string;
        }>;
        kpis: Array<{
            name: string;
            unit: string;
            baseline: number;
            target: string;
            sbti_aligned: boolean;
        }>;
        resource_needs: {
            capex?: string;
            opex?: string;
        };
    };
}

export interface RiskProcessOutput extends AgentOutputArtifact {
    agent_role: 'RiskManagementAgent';
    insight_payload: {
        process_flow: string;
        erm_integration: string;
        monitoring: string;
    };
}

export interface TCFDReport extends AgentOutputArtifact {
    agent_role: 'ReportRefinerAgent';
    insight_payload: {
        report_draft: string;
        logic_check: string[];
        completeness: {
            governance: boolean;
            strategy: boolean;
            risk_management: boolean;
            metrics: boolean;
        };
    };
}

export interface APIError {
    message: string;
    code?: string;
    details?: any;
}

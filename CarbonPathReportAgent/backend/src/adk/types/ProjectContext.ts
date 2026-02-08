
/**
 * NetZeroPath ESGxAgent Data Types
 * Based on Project_Onboarding_Requirements.md and Universal_ESG_Module_Framework.md
 */

// --- 1. Core Project Context (The "Knowledge Base") ---

export interface CompanyProfile {
    name: string;
    industry: string; // GICS Sector (e.g., "Semiconductors")
    region: string;   // Primary operation region (e.g., "Taiwan")
    revenueScale: string; // e.g., "> 10B TWD"
    businessModel?: any; // Added for DoubleMaterialityAgent compatibility
    description?: string;
}

export interface OrgStructure {
    highestGovernanceBody: string; // e.g., "Board of Directors"
    climateCommittee: string;      // e.g., "Sustainability Committee"
    responsibleOfficer: string;    // e.g., "CSO"
    existingPolicies: string[];    // e.g., ["Sustainability Charter", "Risk Management Policy"]
}

export interface Asset {
    id: string;
    name: string;
    category: 'Production' | 'Office' | 'R&D' | 'Logistics' | 'Supplier' | 'Other';
    location: {
        address?: string;
        lat?: number;
        lng?: number;
    };
    valueEstimate: 'High' | 'Medium' | 'Low' | string; // Qualitative or Quantitative
}

export interface GHGInventory {
    baseYear: string;
    scope1: number; // tCO2e
    scope2: number; // tCO2e
    scope3?: number; // tCO2e (Optional)
}

export interface RiskManagementPolicy {
    riskScale: string; // e.g., "1-5"
    existingCategories: string[]; // e.g., ["Operational", "Financial", "Compliance"]
}

/**
 * The full Project Context object injected into Agents.
 * This represents the "Static Knowledge" about the specific project/company.
 */
export interface ProjectContext {
    projectId: string;
    companyProfile: CompanyProfile;
    orgStructure: OrgStructure;
    assetList: Asset[];
    ghgInventory: GHGInventory;
    riskManagement: RiskManagementPolicy;
    userExpertise: 'Novice' | 'Intermediate' | 'Expert'; // To adjust AI tone
}

// --- 2. Wrapper & System Context ---

export interface WrapperContext {
    moduleId: string;       // e.g., "tcfd_2024_q1"
    dbSessionId: string;    // Database session reference
    lifecycleState: 'INIT' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'ERROR';
}

// --- 3. Agent Communication Protocol (A2A) ---

/**
 * The standard input payload for any NetZeroPath Agent.
 */
export interface AgentInputContext {
    netzeropath_context: ProjectContext;
    wrapper_context: WrapperContext;
    upstream_intelligence: Record<string, any>; // Output from previous agents
    user_override: Record<string, any>;         // User edits/decisions
    memory_ref?: string;                        // Pointer to long-term memory
}

/**
 * The standard output payload from any NetZeroPath Agent.
 */
export interface AgentOutputArtifact {
    agent_role: string;       // e.g., "ConsultantAgent"
    status: 'complete' | 'partial' | 'error';
    insight_payload: any;     // The core result (Risk List, Strategy, etc.)
    next_step_recommendation?: string;
    ready_for?: string;       // Next agent in chain
}

// --- 4. Agent Role Definitions ---

export interface AgentRoleCard {
    role: string;
    name: string;
    description: string;
    systemPrompt: string;
}

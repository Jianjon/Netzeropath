export interface ProjectContext {
    projectId: string;
    companyProfile: {
        name: string;
        industry: string;
        region: string;
        revenueScale: string;
        description?: string;
    };
    orgStructure?: {
        highestGovernanceBody: string;
        climateCommittee: string;
        responsibleOfficer: string;
        existingPolicies: string[];
    };
    sustainabilityGoals?: string[];
    businessModel?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

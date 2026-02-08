export interface S1GovernanceDisclosure {
    governanceBody: {
        name: string;
        responsibilities: string[];
        oversightMechanism: string;
    };
    managementRole: {
        position: string;
        responsibilities: string[];
        reportingLine: string;
    };
    skillsAndCompetencies: {
        available: string[];
        developmentPlan: string;
    };
    integrationWithRiskManagement: string;
}

export interface S1StrategyDisclosure {
    sustainabilityRisksAndOpportunities: {
        id: string;
        type: 'risk' | 'opportunity';
        description: string;
        timeHorizon: 'short' | 'medium' | 'long';
        businessModelImpact: string;
        valueChainPosition: string[];
    }[];
    businessModelImpact: {
        currentState: string;
        anticipatedChanges: string;
        resourceAllocation: string;
    };
    strategyAndDecisionMaking: {
        integrationApproach: string;
        tradeOffs: string[];
        progressMade: string;
    };
    financialPosition: {
        currentPeriodEffects: string;
        anticipatedEffects: string;
        assumptions: string[];
    };
    resilience: {
        assessmentMethod: string;
        scenariosUsed: string[];
        responseCapability: string;
    };
}

export interface S1RiskManagementDisclosure {
    identificationProcess: {
        description: string;
        dataSourcesUsed: string[];
        frequency: string;
        toolsAndMethodologies: string[];
    };
    assessmentProcess: {
        likelihoodAssessment: string;
        magnitudeAssessment: string;
        prioritizationCriteria: string[];
    };
    mitigationProcess: {
        strategies: {
            riskId: string;
            strategy: string;
            effectiveness: string;
        }[];
        monitoringMechanism: string;
    };
    integrationWithERM: {
        degree: 'fully-integrated' | 'partially-integrated' | 'standalone';
        description: string;
    };
}

export interface S1MetricsDisclosure {
    crossIndustryMetrics: {
        category: string;
        metrics: {
            name: string;
            value: number | string;
            unit: string;
            methodology: string;
            comparative: { priorPeriod: number | string };
        }[];
    }[];
    industrySpecificMetrics: {
        sasbTopic: string;
        metrics: {
            code: string;
            name: string;
            value: number | string;
            unit: string;
        }[];
    }[];
}

export interface S1TargetsDisclosure {
    targets: {
        id: string;
        metricName: string;
        targetValue: number | string;
        unit: string;
        baselineYear: number;
        baselineValue: number | string;
        targetYear: number;
        interim?: { year: number; value: number | string }[];
        regulatoryBasis?: string;
        scientificBasis?: string;
        progress: {
            currentValue: number | string;
            percentComplete: number;
            onTrack: boolean;
        };
    }[];
    approach: {
        settingMethodology: string;
        validationProcess: string;
        revisionPolicy: string;
    };
}

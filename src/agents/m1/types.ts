/**
 * Module 1 (SASB) Agent Types
 */

export interface IndustryBenchmark {
    metricCode: string;
    metricName: string;
    metricNameTW: string;
    unit: string;
    statistics: {
        sampleSize: number;
        mean: number;
        median: number;
        p25: number;
        p75: number;
        min: number;
        max: number;
    };
    trend: {
        direction: 'improving' | 'stable' | 'declining';
        yearOverYear: number;
    };
    sources: string[];
}

export interface MaterialityAssessment {
    topicCode: string;
    topicName: string;
    financialMateriality: {
        score: number;
        rationale: string;
    };
    impactMateriality: {
        score: number;
        rationale: string;
    };
    stakeholderConcern: {
        score: number;
        concernedStakeholders: string[];
    };
    overallPriority: 'high' | 'medium' | 'low';
    combinedScore: number;
}

export interface MetricDefinition {
    code: string;
    name: string;
    nameTW: string;
    type: 'quantitative' | 'qualitative';
    definition: {
        description: string;
        calculationMethod: string;
        unit: string;
        scope: string;
    };
    dataCollection: {
        dataSources: string[];
        frequency: 'monthly' | 'quarterly' | 'annually';
        responsibleDepartment: string;
    };
    benchmark?: {
        industryAverage: number;
        topQuartile: number;
    };
}

export interface DisclosureContent {
    topicCode: string;
    topicName: string;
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
}

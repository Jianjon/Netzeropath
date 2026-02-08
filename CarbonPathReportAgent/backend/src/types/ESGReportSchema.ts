export interface ESGReportData {
    report_metadata: {
        company_name: string;
        reporting_year: string;
        frameworks: string[]; // e.g., ["GRI", "SASB", "TCFD"]
    };
    materiality_assessment: {
        methodology_summary: string; // Markdown
        results_summary: string; // Markdown
        double_materiality_matrix: any[]; // Reference to the matrix data
    };
    material_topics: MaterialTopicDisclosure[];
}

export interface MaterialTopicDisclosure {
    topic_id: string;
    topic_name: string;
    is_custom: boolean;

    // GRI 3-3 Management Approach
    management_approach: {
        policy: {
            description: string; // "Describe the policy..."
            commitments: string[]; // Key commitments
            responsibilities: string; // Who is responsible?
        };
        actions: {
            description: string; // "Actions taken..."
            initiatives: string[]; // Specific programs
        };
        evaluation: {
            description: string; // "How effectiveness is tracked..."
            mechanisms: string[]; // Audits, reviews, etc.
        };
    };

    // Metrics & Targets
    metrics: ESGMetric[];
    targets: ESGTarget[];
}

export interface ESGMetric {
    id: string;
    name: string;
    unit: string;
    value?: number | string; // Current year value
    baseline_value?: number | string;
    standard_reference?: string; // e.g., "GRI 305-1"
}

export interface ESGTarget {
    id: string;
    description: string;
    target_year: string;
    target_value?: number | string;
    baseline_year?: string;
    progress_status?: 'On Track' | 'Behind' | 'Achieved' | 'Not Started';
}

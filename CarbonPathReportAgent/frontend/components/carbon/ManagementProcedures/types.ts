export interface ProcedureFramework {
    organizationBoundary: 'Operational Control' | 'Equity Share';
    baseYear: string;
    baseYearRationale: string;
    recalculationThreshold: number; // e.g., 5%
    reportingBoundary: string;
}

export interface EmissionSourceRole {
    id: string;
    sourceName: string; // e.g., "Company Cars"
    scope: 'Scope 1' | 'Scope 2' | 'Scope 3';
    category: string; // e.g., "Mobile Combustion"
    dataProvider: string; // e.g., "Electricity Bill"
    frequency: 'Monthly' | 'Quarterly' | 'Annually';
    responsibleDept: string; // e.g., "General Affairs"
    recordMethod: string; // e.g., "ERP"
    isGroup?: boolean; // New: For Scope 3 Category-level assignment
    methodology?: 'Spend-based' | 'Average-data' | 'Supplier-specific' | 'Activity-based' | 'Hybrid-method'; // Updated for full coverage
}

export interface QAQCPlan {
    uncertaintyAssessment: boolean;
    crossCheck: boolean;
    internalAudit: boolean;
    documentRetentionYears: number;
    anomalyDetection: boolean;
    aiValidation: boolean; // New: For AI assisted data
}

export interface ProcedureData {
    framework: ProcedureFramework;
    roles: EmissionSourceRole[];
    qaqc: QAQCPlan;
}

export const DEFAULT_FRAMEWORK: ProcedureFramework = {
    organizationBoundary: 'Operational Control',
    baseYear: new Date().getFullYear().toString(),
    baseYearRationale: 'Data availability and representativeness',
    recalculationThreshold: 5,
    reportingBoundary: 'All operational sites'
};

export const DEFAULT_QAQC: QAQCPlan = {
    uncertaintyAssessment: true,
    crossCheck: true,
    internalAudit: true,
    documentRetentionYears: 5,
    anomalyDetection: true,
    aiValidation: true
};

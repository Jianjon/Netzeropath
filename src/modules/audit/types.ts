export type AuditActionType =
    | 'data_ingest'    // Raw data input
    | 'calculation'    // GHG or Metric calculation
    | 'generation'     // AI text generation
    | 'modification'   // User edit
    | 'review'         // Peer or Manager review
    | 'approval';      // Final sign-off

export type AssuranceLevel =
    | 'none'
    | 'limited'        // ISAE 3000 Limited Assurance
    | 'reasonable';    // ISAE 3000 Reasonable Assurance

export interface AuditLogEntry {
    id: string;
    timestamp: Date;
    actor: {
        id: string;
        type: 'user' | 'agent' | 'system';
        role?: string;
    };
    action: AuditActionType;
    target: {
        fieldId: string;   // e.g., "scope1_emissions"
        module: string;    // e.g., "ifrs-s2"
        context?: string;  // e.g., "Facility A"
    };
    change: {
        previousValue?: any;
        newValue: any;
    };
    evidence?: {
        sourceDocId?: string; // Link to PDF or Excel
        calculationLogic?: string; // Formula used
        confidenceScore?: number; // AI confidence
    };
    metadata: {
        sessionId: string;
        ipAddress?: string;
    };
}

export interface ComplianceStatus {
    lastAuditCheck: Date;
    assuranceReadiness: AssuranceLevel;
    missingEvidence: string[];
    unapprovedItems: number;
}

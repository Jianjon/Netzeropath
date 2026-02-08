
export interface XBRLTag {
    elementId: string; // e.g., "ifrs-s2:GrossScope1Emissions"
    value: string | number;
    unit?: string;
    contextRef: {
        entityId: string;
        period: string; // "2024-01-01/2024-12-31"
        dimensions?: Record<string, string>;
    };
    decimals?: number;
}

export interface XBRLReport {
    documentParams: {
        standard: 'IFRS-S1' | 'IFRS-S2';
        taxonomyVersion: string;
    };
    facts: XBRLTag[];
    footnotes?: Record<string, string>;
}

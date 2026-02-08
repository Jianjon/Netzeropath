export type ScopeType = 'Scope 1' | 'Scope 2';

// --- Plan Phase Types ---
export interface OrgEntity {
    id: string;
    name: string;
    type: 'HQ' | 'Subsidiary' | 'JointVenture' | 'Branch';
    equityShare: number; // 0-100
    controlType: 'Financial' | 'Operational' | 'None';
    included: boolean;
}

export interface Facility {
    id: string;
    name: string;
    location: string;
    type: 'Owned' | 'Leased' | 'Shared';
    area?: number;
    employees?: number;
    orgEntityId: string; // Links to OrgEntity
    coordinates?: { lat: number; lng: number };
}

export interface ResponsibilityRule {
    id: string;
    sourceCategory: string; // e.g., "Generators", "Vehicles"
    owner: string; // e.g., "Asset Mgmt Dept", "Landlord"
    operator: string; // e.g., "Production Dept"
    maintainer: string; // e.g., "Facility Team"
    isScope1: boolean; // Computed based on rules
    justification?: string;
}

export interface BoundarySettings {
    organizationBoundary: 'Operational Control' | 'Financial Control' | 'Equity Share';
    operationalBoundary: string[];
    // Extended fields
    orgChart?: OrgEntity[];
    facilities?: Facility[];
    responsibilityMatrix?: ResponsibilityRule[];
    justificationText?: string;
}

// --- Do Phase Types ---
export interface Location { // Aligning generic Location with Facility if needed, or keeping simple for Do phase
    id: string;
    name: string;
    description?: string;
}

export interface EmissionSource {
    id: string;
    locationId: string; // Links to Facility/Location
    name: string;
    customName: string;
    scope: ScopeType;
    category: string;
    description?: string;
    quantity?: number;
    specs?: string;
}

export interface ActivityData {
    id: string;
    sourceId: string;
    date: string; // "YYYY-MM" or "Year"
    value: number;
    unit: string;

    // Calculation fields
    emissionFactor?: number;
    factorName?: string;
    totalEmissions?: number; // tCO2e

    // Meta
    evidence?: string;
    notes?: string;
}

export interface EmissionFactor {
    id: string;
    name: string;
    category: string;
    factor: number;
    unit: string;
    source?: string; // e.g. "EPA 2023", "Tw MOE"
    year?: string;
}

// For state management
export type Step = 'identify' | 'collect' | 'calculate';


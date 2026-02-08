export type ScopeType = 'Scope 1' | 'Scope 2';
export type BoundaryType = 'Operational Control' | 'Financial Control' | 'Equity Share';

export interface BoundarySettings {
    organizationBoundary: BoundaryType;
    operationalBoundary: ScopeType[]; // Usually ['Scope 1', 'Scope 2']
    description?: string;
}

export interface Location {
    id: string;
    name: string;
    description?: string;
    address?: string; // Optional: detailed address
}

export interface EmissionSource {
    id: string;
    locationId: string; // Link to Location
    name: string; // e.g., "Boiler 1", "Taipei HQ"
    customName?: string; // User defined name e.g. "Meeting Room AC"
    scope: ScopeType;
    category: string; // e.g., "Stationary Combustion", "Purchased Electricity"
    description?: string;
    isUnknown?: boolean; // Flag for "I don't know"
}

export interface EmissionFactor {
    id: string;
    category: string;
    name: string;
    unit: string;
    factor: number;
    source: string;
    region: string;
    year: number;
}

export interface ActivityData {
    id: string;
    sourceId: string;
    date: string; // YYYY-MM or YYYY
    value: number;
    unit: string;
    emissionFactor?: number;
    factorName?: string; // Name of the selected/custom factor
    marketFactor?: number; // For Scope 2 Market-based
    totalEmissions: number; // Location-based
    marketEmissions?: number; // Market-based
    evidence?: string; // File path or note
    isUnknown?: boolean;
}

export interface Scope12State {
    step: number; // 1: Boundary, 2: Source ID, 3: Data, 4: Factors
    boundary: BoundarySettings;
    sources: EmissionSource[];
    data: ActivityData[];
}

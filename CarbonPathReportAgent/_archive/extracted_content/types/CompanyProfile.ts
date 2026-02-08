// Enhanced Company Profile Data Structure
// Supports cross-module usage with comprehensive data collection

export interface CompanyLocation {
    country: string;
    city: string;
    type: 'headquarters' | 'office' | 'factory' | 'warehouse' | 'retail' | 'datacenter' | 'other';
    address?: string;
}

export interface Subsidiary {
    name: string;
    ownership: number; // percentage
    location?: string;
}

export interface Facility {
    type: string;
    count: number;
    location: string;
    energyIntensive?: boolean;
    description?: string;
}

export interface EnergyProfile {
    hasHighEnergyProcess: boolean;
    mainEnergyTypes: string[];
    hasRenewableEnergy: boolean;
    renewableTypes?: string[];
}

export interface TransportProfile {
    hasOwnFleet: boolean;
    fleetSize?: number;
    internationalLogistics: boolean;
}

export interface SupplyChain {
    upstream: string[];
    productionMode: 'inhouse' | 'outsourced' | 'mixed';
    downstream: string[];
    customerType: ('B2B' | 'B2C' | 'B2G')[];
}

export interface ESGStatus {
    hasSustainabilityReport: boolean;
    latestReportYear?: number;
    hasCarbonInventory: boolean;
    inventoryScopes?: number[];
    hasNetZeroTarget: boolean;
    netZeroYear?: number;
    hasEsgDepartment: boolean;
    mainChallenges: string[];
}

export interface DataSource {
    website?: string;
    uploadedFiles?: { name: string; url: string; type: string; uploadedAt: Date }[];
    aiExtractedData?: {
        source: 'website' | 'document' | 'description';
        extractedAt: Date;
        confidence: number;
        data: any;
    };
    userDescription?: string;
}

export interface EnhancedCompanyProfile {
    // Basic Information
    id: string;
    companyName: string;
    companyNameEn?: string;
    taxId?: string;
    foundedYear?: number;
    employeeRange: '1-50' | '51-200' | '201-500' | '501-1000' | '1001-5000' | '5000+';
    revenueRange: '<1億' | '1-10億' | '10-50億' | '50-100億' | '100-500億' | '500億+';
    listingStatus: 'listed' | 'otc' | 'emerging' | 'private';
    stockCode?: string;

    // Industry Classification
    sasbSector: string;
    sasbIndustry: string;
    businessDescription: string;
    productCategories: string[];
    valueChainPosition: ('upstream' | 'midstream' | 'downstream' | 'integrated')[];

    // Organizational Structure
    orgType: 'single' | 'group' | 'holding' | 'joint';
    parentCompany?: string;
    subsidiaries: Subsidiary[];
    locations: CompanyLocation[];

    // Operational Characteristics
    facilities: Facility[];
    energyProfile: EnergyProfile;
    transportProfile: TransportProfile;

    // Supply Chain & Value Chain
    supplyChain: SupplyChain;

    // ESG Status
    esgStatus: ESGStatus;

    // Intelligent Data Sources
    dataSources: DataSource;

    // Profile Metadata
    profileCompleteness: number; // 0-100%
    dataQuality: 'low' | 'medium' | 'high';
    createdAt: Date;
    updatedAt: Date;
    createdBy?: string; // For consultant mode
    isActive: boolean;
    tags?: string[]; // For organization and filtering
}

// Helper function to calculate profile completeness
export const calculateCompleteness = (profile: Partial<EnhancedCompanyProfile>): number => {
    const fields = [
        profile.companyName,
        profile.sasbSector,
        profile.sasbIndustry,
        profile.businessDescription,
        profile.orgType,
        profile.employeeRange,
        profile.revenueRange,
        profile.locations && profile.locations.length > 0,
        profile.facilities && profile.facilities.length > 0,
        profile.energyProfile,
        profile.supplyChain,
        profile.esgStatus
    ];

    const filledFields = fields.filter(f => f !== undefined && f !== null && f !== '').length;
    return Math.round((filledFields / fields.length) * 100);
};

// Helper function to assess data quality
export const assessDataQuality = (profile: Partial<EnhancedCompanyProfile>): 'low' | 'medium' | 'high' => {
    const completeness = calculateCompleteness(profile);
    const hasIntelligentSource = profile.dataSources?.website ||
        profile.dataSources?.uploadedFiles?.length ||
        profile.dataSources?.aiExtractedData;

    if (completeness >= 80 && hasIntelligentSource) return 'high';
    if (completeness >= 50) return 'medium';
    return 'low';
};

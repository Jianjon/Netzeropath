export type Scope3Standard = 'ISO' | 'GHG';

export type IndustryKey = 'Manufacturing' | 'Service' | 'Office' | 'Logistics' | 'IT';

export interface Scope3Category {
    id: string;
    name: string;
    description: string;
    isoCategory?: string; // e.g., "Category 3"
    ghgCategory?: string; // e.g., "Category 1"
    isRelevant: boolean;
    justification?: string; // Exclusion or Inclusion justification

    // ISO Significance
    significanceScores?: {
        magnitude: number;
        influence: number;
        risk: number;
        stakeholder: number;
    };
    significanceTotal?: number;

    // AI Recommendation
    industryRelevance?: 'High' | 'Medium' | 'Low';
    recommendedSources?: string[];
}

export interface Scope3EmissionEntry {
    id: string;
    categoryId: string;

    // Identification
    sourceName: string; // e.g., "Supplier A"
    supplierId?: string; // Optional for hierarchy

    // Activity Data
    activityData: number; // For Average-data method (kg, km, etc.)
    unit: string;

    // Financial Data (For Spend-based)
    spendAmount?: number;
    currency?: string;

    // Calculation
    emissionFactor: number;
    totalEmissions: number;
    methodology: 'Spend-based' | 'Average-data' | 'Hybrid' | 'Supplier-specific';

    // Data Quality & Meta
    isEstimated?: boolean; // AI Magic Wand used?
    dataQuality?: 'High' | 'Medium' | 'Low';
    notes?: string;
}

export interface Scope3State {
    standard: Scope3Standard;
    categories: Scope3Category[];
    entries: Scope3EmissionEntry[];
}

export interface EmissionFactor {
    id: string;
    category: string;
    name: string;
    unit: string;
    factor: number;
    source: string;
    year: string;
    uncertainty?: string;
    quality?: string;
}

export const GHG_CATEGORIES: Scope3Category[] = [
    { id: 'cat1', name: '購買商品與服務', ghgCategory: 'Category 1', description: 'Purchased goods and services', isRelevant: true },
    { id: 'cat2', name: '資本財', ghgCategory: 'Category 2', description: 'Capital goods', isRelevant: true },
    { id: 'cat3', name: '燃料與能源相關活動', ghgCategory: 'Category 3', description: 'Fuel- and energy-related activities', isRelevant: true },
    { id: 'cat4', name: '上游運輸與配送', ghgCategory: 'Category 4', description: 'Upstream transportation and distribution', isRelevant: true },
    { id: 'cat5', name: '營運產生之廢棄物', ghgCategory: 'Category 5', description: 'Waste generated in operations', isRelevant: true },
    { id: 'cat6', name: '商務旅行', ghgCategory: 'Category 6', description: 'Business travel', isRelevant: true },
    { id: 'cat7', name: '員工通勤', ghgCategory: 'Category 7', description: 'Employee commuting', isRelevant: false },
    { id: 'cat8', name: '上游租賃資產', ghgCategory: 'Category 8', description: 'Upstream leased assets', isRelevant: false },
    { id: 'cat9', name: '下游運輸與配送', ghgCategory: 'Category 9', description: 'Downstream transportation and distribution', isRelevant: false },
    { id: 'cat10', name: '產品加工', ghgCategory: 'Category 10', description: 'Processing of sold products', isRelevant: false },
    { id: 'cat11', name: '產品使用階段', ghgCategory: 'Category 11', description: 'Use of sold products', isRelevant: false },
    { id: 'cat12', name: '產品廢棄階段', ghgCategory: 'Category 12', description: 'End-of-life treatment of sold products', isRelevant: false },
    { id: 'cat13', name: '下游租賃資產', ghgCategory: 'Category 13', description: 'Downstream leased assets', isRelevant: false },
    { id: 'cat14', name: '加盟店', ghgCategory: 'Category 14', description: 'Franchises', isRelevant: false },
    { id: 'cat15', name: '投資', ghgCategory: 'Category 15', description: 'Investments', isRelevant: false },
];

export const ISO_CATEGORIES: Scope3Category[] = [
    { id: 'iso_cat3', name: '運輸產生的間接排放', isoCategory: 'Category 3', description: 'Transportation', isRelevant: true },
    { id: 'iso_cat4', name: '組織使用產品產生的間接排放', isoCategory: 'Category 4', description: 'Products used by organization', isRelevant: true },
    { id: 'iso_cat5', name: '使用組織產品產生的間接排放', isoCategory: 'Category 5', description: 'Use of products from organization', isRelevant: true },
    { id: 'iso_cat6', name: '其他來源產生的間接排放', isoCategory: 'Category 6', description: 'Other sources', isRelevant: false },
];

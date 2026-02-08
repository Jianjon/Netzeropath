/**
 * Scope 3 GHG Protocol Service
 * Handles functionality for the 15 categories screening and inventory management.
 */

export interface Scope3GHGContext {
    baseYear: number;
    boundaryMethod: string;
    categories: GHGCategoryStatus[];
    lastUpdated: string;
}

export interface GHGCategoryStatus {
    code: string; // e.g., "C1"
    name: string;
    relevance: 'RELEVANT' | 'NOT_RELEVANT' | 'UNKNOWN';
    priority: 'HIGH' | 'MEDIUM' | 'LOW' | 'NONE';
    justification?: string;
    description?: string;
    estimatedEmissions?: number; // from spend-based analysis
}

export const MOCK_GHG_CATEGORIES: GHGCategoryStatus[] = [
    { code: 'C1', name: 'Purchased Goods and Services', relevance: 'UNKNOWN', priority: 'NONE', description: 'Upstream extraction, production, and transportation of goods and services purchased.' },
    { code: 'C2', name: 'Capital Goods', relevance: 'UNKNOWN', priority: 'NONE', description: 'Final products that have an extended life and are used by the company.' },
    { code: 'C3', name: 'Fuel- and Energy-Related Activities', relevance: 'UNKNOWN', priority: 'NONE', description: 'Extraction, production, and transportation of fuels and energy purchased.' },
    { code: 'C4', name: 'Upstream Transportation and Distribution', relevance: 'UNKNOWN', priority: 'NONE', description: 'Transportation and distribution of products purchased by the reporting company.' },
    { code: 'C5', name: 'Waste Generated in Operations', relevance: 'UNKNOWN', priority: 'NONE', description: 'Disposal and treatment of waste generated in the reporting company\'s operations.' },
    { code: 'C6', name: 'Business Travel', relevance: 'UNKNOWN', priority: 'NONE', description: 'Transportation of employees for business-related activities.' },
    { code: 'C7', name: 'Employee Commuting', relevance: 'UNKNOWN', priority: 'NONE', description: 'Transportation of employees between their homes and their worksites.' },
    { code: 'C8', name: 'Upstream Leased Assets', relevance: 'UNKNOWN', priority: 'NONE', description: 'Operation of assets leased by the reporting company.' },
    { code: 'C9', name: 'Downstream Transportation and Distribution', relevance: 'UNKNOWN', priority: 'NONE', description: 'Transportation and distribution of products sold by the reporting company.' },
    { code: 'C10', name: 'Processing of Sold Products', relevance: 'UNKNOWN', priority: 'NONE', description: 'Processing of sold intermediate products by third parties.' },
    { code: 'C11', name: 'Use of Sold Products', relevance: 'UNKNOWN', priority: 'NONE', description: 'End use of goods and services sold by the reporting company.' },
    { code: 'C12', name: 'End-of-Life Treatment of Sold Products', relevance: 'UNKNOWN', priority: 'NONE', description: 'Waste disposal and treatment of products sold by the reporting company.' },
    { code: 'C13', name: 'Downstream Leased Assets', relevance: 'UNKNOWN', priority: 'NONE', description: 'Operation of assets owned by the reporting company and leased to other entities.' },
    { code: 'C14', name: 'Franchises', relevance: 'UNKNOWN', priority: 'NONE', description: 'Operation of franchises in the reporting company\'s value chain.' },
    { code: 'C15', name: 'Investments', relevance: 'UNKNOWN', priority: 'NONE', description: 'Operation of investments (including equity and debt investments).' },
];

class Scope3GHGService {

    async getContext(projectId: string): Promise<Scope3GHGContext> {
        // Mock implementation: Try to fetch from DB, or inherit from Scope 1 logic
        // For now, return a fresh context
        return {
            baseYear: 2024,
            boundaryMethod: 'OPERATIONAL_CONTROL',
            categories: MOCK_GHG_CATEGORIES,
            lastUpdated: new Date().toISOString()
        };
    }

    async updateCategoryStatus(projectId: string, categoryCode: string, updates: Partial<GHGCategoryStatus>): Promise<void> {
        console.log(`[Scope3GHG] Updated ${categoryCode} for project ${projectId}`, updates);
    }

    async runSpendBasedAnalysis(projectId: string, financialData: any[]): Promise<GHGCategoryStatus[]> {
        console.log(`[Scope3GHG] Running spend-based analysis...`);
        // Mock logic: assign random priority
        return MOCK_GHG_CATEGORIES.map(cat => ({
            ...cat,
            priority: Math.random() > 0.7 ? 'HIGH' : 'LOW',
            estimatedEmissions: Math.floor(Math.random() * 1000)
        }));
    }
}

export const scope3GHGService = new Scope3GHGService();

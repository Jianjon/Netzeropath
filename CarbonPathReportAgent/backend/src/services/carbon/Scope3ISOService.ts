/**
 * Scope 3 ISO 14064-1 Service
 * Handles functionality for Significance Assessment and Indirect Emissions management.
 */

export interface Scope3ISOContext {
    baseYear: number;
    criteria: SignificanceCriteria;
    significanceMatrix: ISOCategoryAssessment[];
    threshold: number;
    lastUpdated: string;
}

export interface SignificanceCriteria {
    scaleWeight: number;    // %
    influenceWeight: number; // %
    riskWeight: number;      // %
    stakeholderWeight: number; // %
}

export interface ISOCategoryAssessment {
    isoCategory: string; // e.g., "Category 3: Transportation"
    description: string;
    scores: {
        scale: number;        // 1-5
        influence: number;    // 1-5
        risk: number;         // 1-5
        stakeholder: number;  // 1-5
    };
    weightedScore: number;
    isSignificant: boolean;
    justification?: string; // exclusion reason or significance reason
    proxyData?: string;     // e.g. "Spend: $1M USD"
}

export const DEFAULT_ISO_CATEGORIES: ISOCategoryAssessment[] = [
    {
        isoCategory: 'Category 3: Transportation',
        description: 'Upstream and downstream transportation of goods, and employee commuting/business travel.',
        scores: { scale: 0, influence: 0, risk: 0, stakeholder: 0 },
        weightedScore: 0,
        isSignificant: false
    },
    {
        isoCategory: 'Category 4: Products used by organization',
        description: 'Purchased goods, capital goods, and services (including waste and leased assets).',
        scores: { scale: 0, influence: 0, risk: 0, stakeholder: 0 },
        weightedScore: 0,
        isSignificant: false
    },
    {
        isoCategory: 'Category 5: Associated with use of products',
        description: 'Emissions associated with the use and end-of-life of sold products.',
        scores: { scale: 0, influence: 0, risk: 0, stakeholder: 0 },
        weightedScore: 0,
        isSignificant: false
    },
    {
        isoCategory: 'Category 6: Other sources',
        description: 'Other indirect emissions not covered above.',
        scores: { scale: 0, influence: 0, risk: 0, stakeholder: 0 },
        weightedScore: 0,
        isSignificant: false
    }
];

class Scope3ISOService {

    async getContext(projectId: string): Promise<Scope3ISOContext> {
        // Mock implementation
        return {
            baseYear: 2024,
            criteria: { scaleWeight: 40, influenceWeight: 30, riskWeight: 15, stakeholderWeight: 15 },
            significanceMatrix: DEFAULT_ISO_CATEGORIES,
            threshold: 3.5,
            lastUpdated: new Date().toISOString()
        };
    }

    async updateAssessment(projectId: string, categoryName: string, updates: Partial<ISOCategoryAssessment>): Promise<void> {
        console.log(`[Scope3ISO] Updated ${categoryName}`, updates);
    }

    async calculateSignificance(projectId: string, matrix: ISOCategoryAssessment[], criteria: SignificanceCriteria): Promise<ISOCategoryAssessment[]> {
        // Logic to recalculate weighted scores
        return matrix.map(item => {
            const wScore = (item.scores.scale * criteria.scaleWeight +
                item.scores.influence * criteria.influenceWeight +
                item.scores.risk * criteria.riskWeight +
                item.scores.stakeholder * criteria.stakeholderWeight) / 100;
            return {
                ...item,
                weightedScore: parseFloat(wScore.toFixed(2)),
                isSignificant: wScore >= 3.5 // Hardcoded threshold for now
            };
        });
    }
}

export const scope3ISOService = new Scope3ISOService();

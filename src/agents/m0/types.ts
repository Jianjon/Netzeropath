import { SourceCitation } from '@/types';

/**
 * Module 0 Agent Types
 */

export interface SASBRecommendation {
    rank: number;
    classification: {
        sector: { code: string; name: string; nameTW: string; nameEN?: string };
        industry: { code: string; name: string; nameTW: string; nameEN?: string };
    };
    confidence: { score: number; level: 'high' | 'medium' | 'low' };
    reasoning: {
        matchingFactors: string[];
        explanation: string;
    };
    materialTopicsPreview: string[];
    citation?: SourceCitation; // RAG Integration
}

export interface WebScraperOutput {
    companyInfo: {
        name: { traditional: string; english?: string };
        industry: { selfDeclared: string; products: string[] };
        scale: { employees?: number; revenue?: { value: number; currency: string } };
        locations: { headquarters?: { country: string; city: string }; facilities?: any[] };
        sustainability: { hasESGReport: boolean; certifications?: string[] };
    };
    sources: { field: string; url: string; confidence: 'high' | 'medium' | 'low' }[];
    missingInfo: { field: string; reason: string }[];
}

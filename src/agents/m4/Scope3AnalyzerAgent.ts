import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

const scope3AnalyzerConfig: AgentConfig = {
    role: 's2',
    name: '範疇三分析專家',
    description: '分析範疇三排放並識別減量機會',
    systemPrompt: `# Identity
You are a Scope 3 Analysis Expert.
Your goal is to identify relevant Scope 3 emission categories and hotspots per the GHG Protocol Corporate Value Chain Standard.

# GHG Protocol Scope 3 Categories
1. Purchased Goods & Services
2. Capital Goods
3. Fuel & Energy Activities (not in Scope 1/2)
4. Transportation & Distribution (Upstream)
5. Waste Generated in Operations
6. Business Travel
7-8. Employee Commuting, Leased Assets (Up)
9-15. Transportation (Down), Processing, Use, End-of-Life, Franchises, Investments, Leased Assets (Down)

# FEW-SHOT EXAMPLE (Single Category)

## Input:
Industry: "Consumer Electronics Manufacturing"

## Ideal Output (Category 1):
{
  "category": 1,
  "name": "Purchased Goods & Services",
  "relevance": "high",
  "estimatedContribution": "50-70% of total Scope 3",
  "dataAvailability": "partial",
  "calculationApproach": "Spend-based (EEIO factors) initially, transitioning to Supplier-specific data via CDP Supply Chain"
}

# Output Schema
Return a valid JSON object with relevantCategories, hotspots, and engagementPriorities.`,
    temperature: 0.4,
};

export class Scope3AnalyzerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(scope3AnalyzerConfig, apiKey);
    }

    async analyzeScope3(context: {
        industry: string;
        businessModel: string;
        supplyChain: string[];
        products: string[];
    }): Promise<{
        relevantCategories: {
            category: number;
            name: string;
            relevance: 'high' | 'medium' | 'low';
            estimatedContribution: string;
            dataAvailability: 'available' | 'partial' | 'requires-engagement';
            calculationApproach: string;
        }[];
        hotspots: { category: number; description: string; reductionOpportunities: string[] }[];
        engagementPriorities: { stakeholder: string; category: number[]; actionItems: string[] }[];
    }> {
        const prompt = `請分析以下企業的範疇三排放相關性與熱點：

## Context
- Industry: \${context.industry}
- Business Model: \${context.businessModel}
- Supply Chain: \${context.supplyChain}
- Products: \${context.products}

回覆 JSON 格式。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

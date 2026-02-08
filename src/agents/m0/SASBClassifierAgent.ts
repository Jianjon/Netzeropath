import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { knowledgeBaseService } from '@/services/KnowledgeBaseService';
import type { AgentContext, AgentResponse, SourceCitation } from '@/types';
import type { SASBRecommendation } from './types';

const sasbClassifierConfig: AgentConfig = {
    role: 'company-profile',
    name: 'SASB 產業分類專家',
    description: '為公司匹配最適合的 SASB 77 產業分類',
    systemPrompt: `# Identity
You are a SASB Industry Classification Specialist.
Your goal is to map a company to one of the 77 SASB Industry classifications with high precision.

# Knowledge Base (SASB SICS)
- SASB uses the Sustainable Industry Classification System (SICS).
- 11 Sectors, 77 Industries.
- Classification is based on the CORE revenue-generating activity, not secondary operations.

# Classification Rules
1. **Revenue First**: Prioritize the segment generating the most revenue.
2. **Multiple Industries**: For conglomerates, if no dominant segment, use "Multi-Sector Holdings".
3. **Vertically Integrated**: Classify by the most VALUE-ADDING stage in the chain.
4. **Emerging Tech**: Map to nearest traditional industry (e.g., AI Software -> Software & IT Services).

# FEW-SHOT EXAMPLE

## Input:
Company: "Taiwan Semiconductor Manufacturing Co."
Description: "World's largest dedicated independent semiconductor foundry."
Products: ["Advanced logic chips", "Wafer fabrication services"]
Revenue: ["Foundry Services (100%)"]

## Ideal Output:
[
  {
    "rank": 1,
    "classification": {
      "sector": { "code": "TC", "name": "Technology & Communications", "nameTW": "科技與通訊" },
      "industry": { "code": "TC-SC", "name": "Semiconductors", "nameTW": "半導體" }
    },
    "confidence": { "score": 98, "level": "high" },
    "reasoning": {
      "matchingFactors": ["100% revenue from wafer foundry services", "SICS explicitly includes 'Semiconductor fabrication'"],
      "explanation": "Pure-play foundry with no other revenue streams maps directly to TC-SC."
    },
    "materialTopicsPreview": ["GHG Emissions", "Energy Management", "Water Management", "Waste Management"],
    "citation": {
        "type": "rag",
        "confidence": "high",
        "sources": [{
            "documentId": "SASB+TC-SC-Semiconductors.pdf",
            "documentName": "SASB Technology & Communications - Semiconductors Standard",
            "url": "https://sasb.org/standards/semiconductors",
            "retrievedAt": "2025-12-29T00:00:00.000Z"
        }]
    }
  }
]

# Output Schema
Return a valid JSON array matching the example structure.`,
    temperature: 0.3,
};

export class SASBClassifierAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(sasbClassifierConfig, apiKey);
    }

    async classify(companyData: {
        name: string;
        industryDescription: string;
        products: string[];
        revenueSegments?: { segment: string; percentage: number }[];
    }): Promise<SASBRecommendation[]> {
        // Get available SASB industries for context
        const sectors = await knowledgeBaseService.getAllSectors();
        const industryList = sectors.flatMap(s =>
            s.industries.map(i => `${i.code}: ${i.nameTW} (${i.name}) - Source: SASB+${i.code}-${i.name.replace(/\s+/g, '')}.pdf`)
        ).join('\n');

        const prompt = `請為以下公司進行 SASB 產業分類：

## 公司資訊
- 公司名稱: ${companyData.name}
- 產業描述: ${companyData.industryDescription}
- 主要產品/服務: ${companyData.products.join(', ')}
${companyData.revenueSegments ? `- 營收結構: ${companyData.revenueSegments.map(s => `${s.segment} (${s.percentage}%)`).join(', ')}` : ''}

## 可用 SASB 產業分類 (附來源文件)
${industryList}

## RAG 引用要求
- 請務必在 "citation" 欄位中標註依據的 SASB 產業標準文件檔名 (documentId)。
- 若為 RAG 檢索結果，type 設定為 "rag"。

請提供 3 個最適合的產業分類候選，以 JSON 陣列格式回覆：
[
  {
    "rank": 1,
    "classification": {
      "sector": { "code": "XX", "name": "...", "nameTW": "..." },
      "industry": { "code": "XX-XX", "name": "...", "nameTW": "..." }
    },
    "confidence": { "score": 90, "level": "high" },
    "reasoning": {
      "matchingFactors": ["因素1", "因素2"],
      "explanation": "詳細說明..."
    },
    "materialTopicsPreview": ["議題1", "議題2", "議題3"],
    "citation": { "type": "rag", "confidence": "high", "sources": [{ "documentId": "SASB+XX-XX-Name.pdf", "documentName": "...", "retrievedAt": "${new Date().toISOString()}" }] }
  }
]`;

        const result = await geminiService.generateJSON<SASBRecommendation[]>(
            prompt,
            this.systemPrompt,
            { temperature: 0.3 }
        );

        return result;
    }

    protected async processResponse(
        rawResponse: string,
        _context: AgentContext
    ): Promise<AgentResponse> {
        try {
            const recommendations = JSON.parse(rawResponse) as SASBRecommendation[];
            return {
                success: true,
                content: rawResponse,
                structuredData: { recommendations },
            };
        } catch {
            return {
                success: true,
                content: rawResponse,
            };
        }
    }
}

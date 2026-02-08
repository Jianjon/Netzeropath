/**
 * Dynamic Sub-Classifier Agent
 * 
 * This agent dynamically generates sub-classifications for a given SASB industry
 * based on company data. Sub-classifications are NOT hardcoded - they are generated
 * by AI and can be customized by users.
 */

import { geminiService } from '../../services/GeminiService';
import { getIndustryDetails } from '../../data/sasb_industry_details';
import { getIndustryByCode } from '../../data/sasb_definitions';

export interface GeneratedSubCategory {
    id: string;
    nameTW: string;
    nameEN: string;
    description: string;
    confidence: number;
    isCustom?: boolean;  // True if user-added
}

export interface SubClassificationGenerationResult {
    industryCode: string;
    industryNameTW: string;
    suggestedSubCategories: GeneratedSubCategory[];
    reasoning: string;
}

export class SubClassifierAgent {
    private systemPrompt = `你是一位專精於 ESG 產業分類的分析師。你的任務是根據公司的業務描述和所屬的 SASB 產業，生成更精細的子分類選項。

## 任務
為給定的 SASB 產業生成 3-6 個子分類選項，讓公司可以更精確地描述自己的業務範疇。

## 子分類的目的
- 不同子分類可能面臨不同的 ESG 重點議題
- 例如：「半導體」產業可細分為「晶圓代工」「封裝測試」「IC設計」等，其水資源、能源、人才管理的重點各不相同

## 輸出格式 (JSON Array)
[
    {
        "id": "唯一識別碼，小寫英文+底線",
        "nameTW": "中文名稱",
        "nameEN": "English Name",
        "description": "簡短描述此子分類的業務範疇",
        "confidence": 0-100 的整數，表示此子分類與公司描述的相關程度
    }
]

## 重要規則
1. 子分類應該覆蓋該產業的主要業務類型
2. 每個子分類應該有明確的 ESG 差異化重點
3. 若公司描述不夠詳細，信心指數應該較低
4. 務必按照 confidence 由高到低排序`;

    /**
     * Generate sub-classifications dynamically based on company data
     */
    async generateSubCategories(params: {
        industryCode: string;
        companyName: string;
        companyDescription: string;
        uploadedDocsSummary?: string;
        websiteUrl?: string;
    }): Promise<SubClassificationGenerationResult | null> {
        const industry = getIndustryByCode(params.industryCode);
        const industryDetails = getIndustryDetails(params.industryCode);

        if (!industry) {
            console.error(`[SubClassifierAgent] Unknown industry code: ${params.industryCode}`);
            return null;
        }

        // Build context
        const contextParts = [
            `公司名稱: ${params.companyName}`,
            `公司描述: ${params.companyDescription}`,
        ];

        if (params.uploadedDocsSummary) {
            contextParts.push(`上傳文件摘要: ${params.uploadedDocsSummary}`);
        }

        if (params.websiteUrl) {
            contextParts.push(`公司網站: ${params.websiteUrl}`);
        }

        const prompt = `請為以下公司生成 SASB 產業子分類選項：

## 公司資料
${contextParts.join('\n')}

## SASB 主分類
- 代碼: ${params.industryCode}
- 產業名稱: ${industry.nameTW} (${industry.nameEN})
- 產業描述: ${industryDetails?.description || industry.description}

## 任務
請根據「${industry.nameTW}」產業的特性，生成 3-6 個子分類選項。
子分類應該反映該產業內不同業務模式的 ESG 差異。

請按照 confidence 由高到低排序。`;

        try {
            const result = await geminiService.generateJSON<GeneratedSubCategory[]>(
                prompt,
                this.systemPrompt,
                { temperature: 0.4 }
            );

            // Sort by confidence descending
            const sortedResults = result.sort((a, b) => b.confidence - a.confidence);

            return {
                industryCode: params.industryCode,
                industryNameTW: industry.nameTW,
                suggestedSubCategories: sortedResults,
                reasoning: `AI 根據公司描述「${params.companyDescription.substring(0, 50)}...」生成了 ${sortedResults.length} 個子分類建議。`
            };
        } catch (error) {
            console.error('[SubClassifierAgent] Generation failed:', error);
            // Return fallback generic sub-categories
            return this.getFallbackSubCategories(params.industryCode, industry.nameTW);
        }
    }

    /**
     * Fallback sub-categories when AI generation fails
     */
    private getFallbackSubCategories(industryCode: string, industryNameTW: string): SubClassificationGenerationResult {
        return {
            industryCode,
            industryNameTW,
            suggestedSubCategories: [
                {
                    id: 'manufacturing',
                    nameTW: '製造/生產',
                    nameEN: 'Manufacturing / Production',
                    description: '從事產品製造或生產活動',
                    confidence: 50
                },
                {
                    id: 'service',
                    nameTW: '服務提供',
                    nameEN: 'Service Provider',
                    description: '提供專業服務而非製造產品',
                    confidence: 50
                },
                {
                    id: 'trading',
                    nameTW: '貿易/通路',
                    nameEN: 'Trading / Distribution',
                    description: '從事產品貿易或分銷',
                    confidence: 50
                },
                {
                    id: 'other',
                    nameTW: '其他',
                    nameEN: 'Other',
                    description: '其他業務類型',
                    confidence: 30
                }
            ],
            reasoning: 'AI 無法生成精確的子分類，提供通用選項供選擇。'
        };
    }

    /**
     * Create a custom sub-category from user input
     */
    createCustomSubCategory(nameTW: string, nameEN?: string, description?: string): GeneratedSubCategory {
        const id = `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        return {
            id,
            nameTW,
            nameEN: nameEN || nameTW,
            description: description || `使用者自訂的子分類：${nameTW}`,
            confidence: 100,
            isCustom: true
        };
    }
}

export const subClassifierAgent = new SubClassifierAgent();

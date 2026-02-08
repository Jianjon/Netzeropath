/**
 * Company Profile Agent
 * 
 * Collects and manages company baseline information.
 * Uses SASB industry classification to identify relevant material topics.
 */

import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import type {
    AgentContext,
    AgentResponse,
    CompanyProfile,
    SASBClassification,
    MaterialTopic,
} from '@/types';

const COMPANY_PROFILE_SYSTEM_PROMPT = `你是一位專業的企業永續顧問，專門協助企業建立完整的公司輪廓資料。

你的職責是：
1. 引導用戶提供公司基本資訊（名稱、產業、規模、營運地區等）
2. 根據產業特性，使用 SASB (永續會計準則委員會) 的 77 產業分類系統進行分類
3. 識別該產業的重大永續議題 (Material Topics)
4. 收集公司的永續現況（現有報告、碳盤查狀況、認證等）

SASB 分類系統包含 11 大部門：
1. Consumer Goods (消費品)
2. Extractives & Minerals Processing (採掘與礦物加工)
3. Financials (金融)
4. Food & Beverage (食品飲料)
5. Health Care (醫療保健)
6. Infrastructure (基礎設施)
7. Renewable Resources & Alternative Energy (再生資源與替代能源)
8. Resource Transformation (資源轉化)
9. Services (服務)
10. Technology & Communications (科技與通訊)
11. Transportation (運輸)

回應時請使用繁體中文，語氣專業但友善。
當用戶提供資訊時，請確認理解並詢問更多細節。
若資訊不足，請主動詢問必要的資訊。

輸出格式規範：
- 當收集到足夠資訊生成公司輪廓時，請在回應最後附上 JSON 格式的結構化資料
- JSON 應包含在 \`\`\`json 和 \`\`\` 標記之間
`;

export class CompanyProfileAgent extends BaseAgent {
    constructor(apiKey: string) {
        const config: AgentConfig = {
            role: 'company-profile',
            name: '公司輪廓顧問',
            description: '協助建立公司基礎資料與 SASB 產業分類',
            systemPrompt: COMPANY_PROFILE_SYSTEM_PROMPT,
            temperature: 0.7,
        };
        super(config, apiKey);
    }

    /**
     * Process response and extract structured company profile data
     */
    protected async processResponse(
        rawResponse: string,
        _context: AgentContext
    ): Promise<AgentResponse> {
        // Try to extract JSON from response
        const jsonMatch = rawResponse.match(/```json\n?([\s\S]*?)\n?```/);

        let structuredData: Record<string, unknown> | undefined;

        if (jsonMatch) {
            try {
                structuredData = JSON.parse(jsonMatch[1]);
            } catch (e) {
                console.warn('Failed to parse JSON from response:', e);
            }
        }

        return {
            success: true,
            content: rawResponse,
            structuredData,
            nextActions: structuredData ? [
                {
                    type: 'update',
                    target: 'companyProfile',
                    payload: structuredData,
                },
            ] : undefined,
        };
    }

    /**
     * Generate SASB classification suggestions based on industry description
     */
    async suggestSASBClassification(
        industryDescription: string
    ): Promise<SASBClassification[]> {
        const prompt = `根據以下產業描述，建議最適合的 SASB 產業分類（最多 3 個）：

產業描述: ${industryDescription}

請以 JSON 陣列格式回覆，每個項目包含：
- sector: 部門名稱
- sectorCode: 部門代碼
- industry: 產業名稱
- industryCode: 產業代碼
- relevanceScore: 相關程度 (1-100)
- materialTopics: 該產業的重大議題列表（名稱與類別）`;

        const result = await this.model.generateContent(prompt);
        const response = result.response.text();

        // Extract JSON
        const jsonMatch = response.match(/```json\n?([\s\S]*?)\n?```/) ||
            response.match(/\[[\s\S]*\]/);

        if (jsonMatch) {
            try {
                const parsed = JSON.parse(jsonMatch[1] || jsonMatch[0]);
                return Array.isArray(parsed) ? parsed : [parsed];
            } catch (e) {
                console.warn('Failed to parse SASB classification:', e);
            }
        }

        return [];
    }

    /**
     * Get material topics for a specific SASB industry
     */
    async getMaterialTopics(industryCode: string): Promise<MaterialTopic[]> {
        const prompt = `請列出 SASB 產業代碼 "${industryCode}" 的所有重大永續議題。

請以 JSON 陣列格式回覆，每個項目包含：
- id: 議題識別碼
- name: 議題名稱
- category: 類別 (environment/social/governance)
- relevance: 相關程度 (high/medium/low)
- metrics: 相關的揭露指標列表`;

        const result = await this.model.generateContent(prompt);
        const response = result.response.text();

        const jsonMatch = response.match(/```json\n?([\s\S]*?)\n?```/) ||
            response.match(/\[[\s\S]*\]/);

        if (jsonMatch) {
            try {
                const parsed = JSON.parse(jsonMatch[1] || jsonMatch[0]);
                return Array.isArray(parsed) ? parsed : [];
            } catch (e) {
                console.warn('Failed to parse material topics:', e);
            }
        }

        return [];
    }

    /**
     * Validate company profile completeness
     */
    validateProfile(profile: Partial<CompanyProfile>): {
        isComplete: boolean;
        missingFields: string[];
        completionPercentage: number;
    } {
        const requiredFields = [
            'basicInfo.name',
            'basicInfo.industry',
            'basicInfo.revenueRange',
            'basicInfo.employeeCount',
            'basicInfo.operatingRegions',
            'sasbClassification.sector',
            'sasbClassification.industry',
        ];

        const missingFields: string[] = [];

        for (const field of requiredFields) {
            const value = this.getNestedValue(profile, field);
            if (!value || (Array.isArray(value) && value.length === 0)) {
                missingFields.push(field);
            }
        }

        const completionPercentage = Math.round(
            ((requiredFields.length - missingFields.length) / requiredFields.length) * 100
        );

        return {
            isComplete: missingFields.length === 0,
            missingFields,
            completionPercentage,
        };
    }

    private getNestedValue(obj: Record<string, unknown>, path: string): unknown {
        return path.split('.').reduce((current: unknown, key) => {
            return current && typeof current === 'object'
                ? (current as Record<string, unknown>)[key]
                : undefined;
        }, obj);
    }
}

export default CompanyProfileAgent;

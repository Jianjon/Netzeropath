import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { CompanyProfile } from '@/types';

const analyzerConfig: AgentConfig = {
    role: 'company-profile',
    name: '文件分析專家',
    description: '從年報或網站內容分析並提取結構化的公司檔案資料',
    systemPrompt: `# 身份設定
你是企業文件分析專家，專精於從非結構化文本（如年報、ESG 報告、公司簡介）中提取關鍵營運數據。

# 任務目標
將輸入的文本轉換為符合 NetZeroPath 系統所需的 CompanyProfile 結構。

# 提取原則
1. **精準性**：只提取文中有明確提到的數據，若無則留空或標註 "待補充"。
2. **層級判斷**：
   - 若文中提到多個產業，以營收佔比最高的為主。
   - 產品線應列出前 5 大主要產品。
3. **數值標準化**：
   - 營收請嘗試轉換為統一格式（如可能）。
   - 員工數取最近期數據。`,
    temperature: 0.1, // Low temperature for factual extraction
};

export class CompanyAnalyzerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(analyzerConfig, apiKey);
    }

    async analyzeDocument(text: string): Promise<Partial<CompanyProfile>> {
        const prompt = `請分析以下公司文件內容，並提取 CompanyProfile 所需資料。

## 文件內容 (摘要)
${text.substring(0, 15000)} ... (若內容過長僅截取前 15000 字)

## 輸出要求
請回覆 JSON 格式，結構如下：
{
    "basicInfo": {
        "name": "公司全名",
        "industry": "主要產業",
        "employeeCount": "員工數 (字串, 如 '15000')",
        "revenueRange": "營收範圍 (字串, 如 '100億 - 500億 TWD')",
        "location": "總部位置"
    },
    "operationalInfo": {
        "description": "公司營運描述 (200字以內)",
        "productLines": ["產品1", "產品2", ...],
        "valueChainStages": ["研發", "製造", "銷售", ...] (預估價值鏈階段)
    }
}
`;
        // Since the return type is Partial<CompanyProfile>, we map the AI result to it
        // Note: The AI result structure above is a simplified subset of the actual CompanyProfile
        // We need to ensure the keys match what the UI expects or what the store uses.

        try {
            const result = await geminiService.generateJSON<any>(prompt, this.systemPrompt);

            // Transform to fit CompanyProfile interface
            const profile: Partial<CompanyProfile> = {
                basicInfo: {
                    name: result.basicInfo.name,
                    industry: result.basicInfo.industry,
                    employeeCount: result.basicInfo.employeeCount,
                    revenueRange: result.basicInfo.revenueRange,
                    headquarters: result.basicInfo.location, // Map location to headquarters
                    operatingRegions: [], // Default empty
                    description: result.operationalInfo.description, // Note: description is not on basicInfo in CompanyType, will be handled by profileWriter mostly
                } as any, // Cast as any because description might not be in BasicInfo but we extracted it useful context
                operationalInfo: {
                    productLines: result.operationalInfo.productLines,
                    valueChainStages: result.operationalInfo.valueChainStages,
                    majorSupplierTypes: [], // Default empty
                    majorCustomerTypes: [], // Default empty
                }
            };

            return profile;
        } catch (error) {
            console.error('Analysis failed:', error);
            throw error;
        }
    }
}

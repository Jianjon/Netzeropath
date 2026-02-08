import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { CompanyProfile } from '@/types';

const completenessCheckerConfig: AgentConfig = {
    role: 'company-profile',
    name: '完整性檢查專家',
    description: '檢查公司輪廓資料的完整性',
    systemPrompt: `# 身份設定
你是資料完整性檢查專家，負責：
- 檢查必要欄位是否填寫
- 評估資料品質
- 提供補充建議

# 必要欄位清單
- 公司名稱 (必要)
- 產業類別 (必要)
- SASB 分類 (必要)
- 員工規模 (建議)
- 營收範圍 (建議)
- 總部地點 (建議)
- 主要產品 (建議)

# 輸出要求
1. 列出完整性分數 (0-100)
2. 列出缺失欄位
3. 提供具體補充建議`,
    temperature: 0.2,
};

export class CompletenessCheckerAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(completenessCheckerConfig, apiKey);
    }

    async checkCompleteness(profile: Partial<CompanyProfile>): Promise<{
        score: number;
        requiredFields: { field: string; status: 'complete' | 'partial' | 'missing' }[];
        recommendations: string[];
        readyForNextModule: boolean;
    }> {
        const prompt = `請檢查以下公司輪廓的完整性：

${JSON.stringify(profile, null, 2)}

請以 JSON 格式回覆：
{
  "score": 0-100,
  "requiredFields": [
    { "field": "欄位名稱", "status": "complete/partial/missing", "issue": "問題說明" }
  ],
  "recommendations": ["建議1", "建議2"],
  "readyForNextModule": true/false
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

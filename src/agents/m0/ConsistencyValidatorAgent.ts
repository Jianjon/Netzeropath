import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { CompanyProfile } from '@/types';

const consistencyValidatorConfig: AgentConfig = {
    role: 'company-profile',
    name: '一致性驗證專家',
    description: '驗證資訊的內部一致性',
    systemPrompt: `# 身份設定
你是資料一致性驗證專家，負責：
- 檢查跨來源的資料一致性
- 識別邏輯矛盾
- 建議解決方案

# 檢查項目
1. 員工數與營收規模的合理性
2. 產業分類與產品線的一致性
3. 地理佈局的邏輯性
4. 數據的時間一致性`,
    temperature: 0.2,
};

export class ConsistencyValidatorAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(consistencyValidatorConfig, apiKey);
    }

    async validate(profile: Partial<CompanyProfile>): Promise<{
        consistencyScore: number;
        issues: { field: string; issue: string; severity: 'high' | 'medium' | 'low' }[];
        suggestions: string[];
    }> {
        const prompt = `請驗證以下公司輪廓的一致性：

${JSON.stringify(profile, null, 2)}

請以 JSON 格式回覆：
{
  "consistencyScore": 0-100,
  "issues": [
    { "field": "欄位", "issue": "問題描述", "severity": "high/medium/low" }
  ],
  "suggestions": ["建議1"]
}`;

        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

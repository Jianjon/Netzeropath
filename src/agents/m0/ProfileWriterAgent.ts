import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { CompanyProfile } from '@/types';
import type { SASBRecommendation, WebScraperOutput } from './types';

const profileWriterConfig: AgentConfig = {
  role: 'company-profile',
  name: '企業輪廓撰寫專家',
  description: '整合所有資料，生成結構化的公司輪廓',
  systemPrompt: `# Identity
You are a Corporate Profile Writer for ESG Reporting.
Your goal is to synthesize raw data (user inputs, web scrapes, documents) into a structured, professional company profile.

# Principles
1. **Data Integrity**: Only include confirmed data. Mark uncertain data.
2. **Professional Tone**: Investor-ready language, no marketing fluff.
3. **Gap Identification**: Explicitly list missing fields.

# FEW-SHOT EXAMPLE

## Input:
User Inputs: { "name": "Acme Inc.", "industry": "Manufacturing" }
Web Data: { "headquarters": "Taipei", "employees": "500-1000" }

## Ideal Output:
{
  "basicInfo": {
    "name": "Acme Inc.",
    "industry": "Manufacturing",
    "headquarters": "Taipei",
    "employeeCount": "500-1000"
  },
  "operationalInfo": {
    "productLines": ["_UNKNOWN_"],
    "valueChainStages": ["_UNKNOWN_"]
  },
  "sustainabilityStatus": {
    "hasESGReport": null,
    "certifications": []
  },
  "dataCompleteness": {
    "score": 40,
    "missingFields": ["productLines", "valueChainStages", "hasESGReport", "certifications"]
  }
}

# Output Schema
Return a valid JSON object matching the example structure.`,
  temperature: 0.5,
};

export class ProfileWriterAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(profileWriterConfig, apiKey);
  }

  async generateProfile(data: {
    webData?: WebScraperOutput;
    userInputs: Record<string, any>;
    sasbClassification?: SASBRecommendation;
  }): Promise<Partial<CompanyProfile>> {
    const prompt = `請根據以下資料生成公司輪廓：

## 網站擷取資料
${data.webData ? JSON.stringify(data.webData.companyInfo, null, 2) : '無'}

## 用戶輸入
${JSON.stringify(data.userInputs, null, 2)}

## SASB 分類
${data.sasbClassification ? JSON.stringify(data.sasbClassification.classification, null, 2) : '待確認'}

請以 JSON 格式回覆公司輪廓：
{
  "basicInfo": {
    "name": "公司名稱",
    "industry": "產業",
    "subIndustry": "子產業",
    "headquarters": "總部地點",
    "employeeCount": "員工數範圍",
    "revenueRange": "營收範圍"
  },
  "operationalInfo": {
    "productLines": ["產品線"],
    "valueChainStages": ["價值鏈階段"],
    "majorCustomerTypes": ["主要客戶類型"]
  },
  "sustainabilityStatus": {
    "hasESGReport": true/false,
    "certifications": ["認證"],
    "targets": []
  },
  "dataCompleteness": {
    "score": 0-100,
    "missingFields": ["缺少欄位"]
  }
}`;

    const result = await geminiService.generateJSON<Partial<CompanyProfile>>(
      prompt,
      this.systemPrompt
    );

    return result;
  }
}

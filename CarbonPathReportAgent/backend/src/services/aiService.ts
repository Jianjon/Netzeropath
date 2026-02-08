
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIConfig } from '../config/aiConfig';

export class AIService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey?: string) {
    // Use provided key, or fallback to centralized config
    const validKey = apiKey || AIConfig.getApiKey();

    this.genAI = new GoogleGenerativeAI(validKey);
    // Using the verified working model from config
    this.model = this.genAI.getGenerativeModel({ model: AIConfig.MODEL_NAME });
  }

  async calculateFinancialImpact(
    riskText: string,
    assetData: any,
    industry: string
  ): Promise<any> {
    const financialDataStr = assetData.dynamicData
      ? Object.entries(assetData.dynamicData)
        .map(([key, value]) => `- ${key}: ${value} `)
        .join('\n')
      : '';

    const prompt = `你是 IFRS S2 財務影響量化專家。

風險：${riskText}
產業：${industry}
資產財務數據：
    ${financialDataStr}

請估算此風險對該資產的財務影響，並以 JSON 格式回應：

{
  "assumptions": ["假設1", "假設2", "假設3"],
    "estimatedDailyImpact": 50,
      "disruptionDays": {
    "current": 0,
      "short": 5,
        "medium": 10,
          "long": 20
  },
  "scenarios": {
    "optimistic": -100,
      "baseline": -200,
        "pessimistic": -300
  },
  "rationale": "詳細的計算邏輯說明，包含原理、考量因素與計算步驟...",
    "calculationLogic": {
    "formula": "每日損失 * 停工天數",
      "variables": [
        { "name": "每日損失", "value": 50, "source": "營收/365" },
        { "name": "停工天數", "value": 10, "source": "氣候情境預估" }
      ],
        "description": "補充說明變數選用原因..."
  }
}

注意：
1. "rationale" 欄位必須非常詳細，說明計算背後的原理、考量的風險因子以及為何採用此公式。請勿簡化。
2. "calculationLogic" 提供結構化的公式與變數，用於表格顯示。
3. 假設要合理且基於產業經驗。
4. 財務影響為負數（損失）。
5. 提供樂觀 / 基準 / 悲觀三種情境。`;

    const result = await AIConfig.generateContentWithRetry(this.genAI, prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('AI response format error');

    return JSON.parse(jsonMatch[0]);
  }

  async suggestStrategyCosts(
    riskOrOpportunity: string,
    industry: string
  ): Promise<any[]> {
    const prompt = `你是氣候策略成本分析專家。針對以下風險 / 機會，建議 2 - 3 種應對策略及其成本：

風險 / 機會：${riskOrOpportunity}
產業：${industry}
    
    請以 JSON 陣列格式回應：

[
  {
    "strategyType": "Relocation",
    "strategyName": "遷移至低風險區域",
    "oneTimeCost": 5000,
    "annualCost": 500,
    "implementationPeriod": 24,
    "expectedBenefit": "降低 80% 洪水風險暴露"
  }
]

策略類型選項：Relocation, SupplierChange, NewProduct, Insurance, Equipment, Training, BackupPower, Other`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('AI response format error');

    return JSON.parse(jsonMatch[0]);
  }

  async analyzeValueChain(
    industry: string,
    risks: string[],
    opportunities: string[]
  ): Promise<any> {
    const prompt = `你是價值鏈分析專家。分析以下產業的氣候相關價值鏈影響：

產業：${industry}
風險：${risks.join(', ')}
機會：${opportunities.join(', ')}
    
    請以 JSON 格式回應：

{
  "upstreamImpacts": [
    { "stage": "原料供應", "impact": "供應中斷風險", "severity": "High" }
  ],
    "downstreamImpacts": [
      { "stage": "產品配送", "impact": "運輸成本上升", "severity": "Medium" }
    ],
      "recommendations": ["建議1", "建議2"]
} `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('AI response format error');

    return JSON.parse(jsonMatch[0]);
  }

  async generateReport(data: any): Promise<string> {
    const prompt = `你是 IFRS S2 報告撰寫專家。基於以下數據生成完整的氣候相關財務揭露報告：
    
    ${JSON.stringify(data, null, 2)}
    
    請生成符合 IFRS S2 準則的完整報告，包含：
1. 治理
2. 策略
3. 風險管理
4. 指標與目標`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }

  // Add validation methods similarly...
  async validateFinancialAdjustments(
    originalData: any,
    newData: any,
    riskText: string
  ): Promise<any> {
    const prompt = `你是 IFRS S2 財務審計專家。用戶修改了財務影響評估數據，請驗證其合理性。

風險：${riskText}
原始數據：${JSON.stringify(originalData)}
用戶修改後數據：${JSON.stringify(newData)}
    
    請以 JSON 格式回應：
{
  "isValid": true,
    "feedback": "修改合理..."
} `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    return JSON.parse(jsonMatch[0]);
  }

  async analyzeFinancialDataRequirements(
    assetName: string,
    assetType: string,
    industry: string,
    affectedRisks: string[]
  ): Promise<any> {
    const prompt = `你是 IFRS S2 財務影響評估專家。請分析為了量化以下風險對資產的財務影響，需要收集哪些具體的財務數據：

資產名稱：${assetName}
資產類型：${assetType}
產業：${industry}
受影響風險：${affectedRisks.join(', ')}
    
    請列出 3 - 5 個關鍵的財務數據欄位，並區分「必要(High)」與「可選(Medium / Low)」，以 JSON 格式回應：

{
  "requiredFields": [
    {
      "key": "daily_revenue",
      "label": "每日平均營收",
      "unit": "萬元",
      "description": "用於計算停工期間的營業中斷損失",
      "suggestion": 50,
      "priority": "High"
    }
  ],
    "rationale": "針對洪水風險..."
} `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('AI response format error');
    return JSON.parse(jsonMatch[0]);
  }

  async validateStrategy(
    strategy: any,
    riskText: string,
    industry: string
  ): Promise<any> {
    const prompt = `你是氣候策略評估專家。用戶提出了一項風險應對策略，請驗證其成本效益的合理性。

風險：${riskText}
產業：${industry}
策略內容：${JSON.stringify(strategy)}
    
    請以 JSON 格式回應：
{
  "isValid": true,
    "feedback": "策略合理..."
} `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    return JSON.parse(jsonMatch[0]);
  }

  async validateValueChainAdjustments(
    impactData: any,
    type: 'upstream' | 'downstream',
    industry: string
  ): Promise<any> {
    const prompt = `你是價值鏈風險分析專家。用戶修改了${type === 'upstream' ? '上游' : '下游'} 價值鏈的氣候風險評估，請驗證其合理性。

產業：${industry}
價值鏈階段：${impactData.stage}
影響描述：${impactData.impact}
詳細說明：${impactData.description}
嚴重程度：${impactData.severity}
    
    請以 JSON 格式回應：
{
  "isValid": true,
    "feedback": "評估合理..."
} `;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    return JSON.parse(jsonMatch[0]);
  }
}

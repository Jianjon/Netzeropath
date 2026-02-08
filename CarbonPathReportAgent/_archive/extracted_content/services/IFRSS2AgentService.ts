import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AssetFinancialData, StrategyCost, FinancialImpactCalculation } from '../components/TCFDSimulator';
import { ConsultantAgent } from './agents/ConsultantAgent';

// ============================================
// IFRS S2 Multi-Agent System with Edge Functions
// ============================================

// 1. Financial Impact Agent (使用本地 Gemini API)
export class FinancialImpactAgent {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async calculateImpact(
    riskText: string,
    assetData: AssetFinancialData,
    industry: string
  ): Promise<{
    impact: { current: number; short: number; medium: number; long: number };
    assumptions: string[];
    scenarios: { optimistic: number; baseline: number; pessimistic: number };
    rationale: string;
  }> {
    const PROJECT_ID = 'carbonpath-esg-agent';
    const REGION = 'us-central1';
    const IS_DEV = import.meta.env.DEV;
    const FUNCTIONS_BASE_URL = IS_DEV
      ? `http://127.0.0.1:5001/${PROJECT_ID}/${REGION}`
      : `https://${REGION}-${PROJECT_ID}.cloudfunctions.net`;

    const response = await fetch(`${FUNCTIONS_BASE_URL}/calculateFinancialImpact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        riskText,
        assetData,
        industry
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Cloud Function error: ${error}`);
    }

    return await response.json();
  }

  async analyzeFinancialDataRequirements(
    assetName: string,
    assetType: string,
    industry: string,
    affectedRisks: string[]
  ): Promise<{
    requiredFields: Array<{
      key: string;
      label: string;
      unit: string;
      description: string;
      suggestion: number;
      priority: 'High' | 'Medium' | 'Low';
    }>;
    rationale: string;
  }> {
    const PROJECT_ID = 'carbonpath-esg-agent';
    const REGION = 'us-central1';
    const IS_DEV = import.meta.env.DEV;
    const FUNCTIONS_BASE_URL = IS_DEV
      ? `http://127.0.0.1:5001/${PROJECT_ID}/${REGION}`
      : `https://${REGION}-${PROJECT_ID}.cloudfunctions.net`;

    const response = await fetch(`${FUNCTIONS_BASE_URL}/analyzeFinancialRequirements`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        assetName,
        assetType,
        industry,
        affectedRisks
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Cloud Function error: ${error}`);
    }

    return await response.json();
  }

  async validateFinancialAdjustments(
    originalData: any,
    newData: any,
    riskText: string
  ): Promise<{ isValid: boolean; feedback: string }> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `你是 IFRS S2 財務審計專家。用戶修改了財務影響評估數據，請驗證其合理性。

風險：${riskText}

原始數據：
${JSON.stringify(originalData, null, 2)}

用戶修改後數據：
${JSON.stringify(newData, null, 2)}

請分析修改是否合理：
1. 數值變化幅度是否在合理範圍？
2. 修改後的假設是否邏輯一致？
3. 是否存在明顯的計算錯誤或矛盾？

請以 JSON 格式回應：
{
  "isValid": true, // 或 false
  "feedback": "修改合理，反映了..." // 或 "警告：修改後的營收損失超過了總營收..."
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    }

    return JSON.parse(jsonMatch[0]);
  }

  async assessFinancingImpact(
    riskOrOpportunity: string,
    financialImpact: number,
    industry: string
  ): Promise<{
    debtCostChange: number;
    equityCostChange: number;
    creditRatingImpact: string;
    investorSentiment: string;
    recommendations: string[];
  }> {
    // This method can stay as direct AI call for now
    // Or we can create another Edge Function later
    throw new Error('Not implemented - will be migrated to Edge Function');
  }
}

// 2. Strategy Cost Agent (保持原樣，暫不遷移)
export class StrategyCostAgent {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async suggestStrategyCosts(
    riskOrOpportunity: string,
    industry: string
  ): Promise<StrategyCost[]> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `你是氣候策略成本分析專家。針對以下風險/機會，建議 2-3 種應對策略及其成本：

風險/機會：${riskOrOpportunity}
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

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\\[[\\s\\S]*\\]/);

    if (!jsonMatch) {
      throw new Error('AI response format error');
    }

    return JSON.parse(jsonMatch[0]);
  }

  async validateStrategy(
    strategy: any,
    riskText: string,
    industry: string
  ): Promise<{ isValid: boolean; feedback: string }> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `你是氣候策略評估專家。用戶提出了一項風險應對策略，請驗證其成本效益的合理性。

風險：${riskText}
產業：${industry}

策略內容：
- 名稱：${strategy.strategyName}
- 一次性成本：${strategy.oneTimeCost} 萬
- 年度成本：${strategy.annualCost} 萬
- 預期減緩比例：${strategy.effectiveness}%
- 效益說明：${strategy.rationale}

請分析：
1. 投入成本是否足以達到宣稱的減緩效果？(例如：低成本卻宣稱能解決重大風險，通常不合理)
2. 策略類型是否適合該風險？
3. 減緩比例是否過於樂觀？

請以 JSON 格式回應：
{
  "isValid": true, // 或 false
  "feedback": "策略合理..." // 或 "警告：成本過低，難以達到 80% 的減緩效果..."
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    }

    return JSON.parse(jsonMatch[0]);
  }
}

// 3. Value Chain Agent (保持原樣)
export class ValueChainAgent {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async analyzeValueChain(
    industry: string,
    risks: string[],
    opportunities: string[]
  ): Promise<{
    upstreamImpacts: Array<{ stage: string; impact: string; severity: string }>;
    downstreamImpacts: Array<{ stage: string; impact: string; severity: string }>;
    recommendations: string[];
  }> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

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
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\\{[\\s\\S]*\\}/);

    if (!jsonMatch) {
      throw new Error('AI response format error');
    }

    return JSON.parse(jsonMatch[0]);
  }

  async validateValueChainAdjustments(
    impactData: any,
    type: 'upstream' | 'downstream',
    industry: string
  ): Promise<{ isValid: boolean; feedback: string }> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `你是價值鏈風險分析專家。用戶修改了${type === 'upstream' ? '上游' : '下游'}價值鏈的氣候風險評估，請驗證其合理性。

產業：${industry}
價值鏈階段：${impactData.stage}
影響描述：${impactData.impact}
詳細說明：${impactData.description}
嚴重程度：${impactData.severity}

請分析：
1. 此風險是否確實與該價值鏈階段相關？
2. 嚴重程度的評估是否符合該產業的一般情況？
3. 描述是否清晰且符合 IFRS S2 的揭露要求？

請以 JSON 格式回應：
{
  "isValid": true, // 或 false
  "feedback": "評估合理..." // 或 "警告：此風險通常發生在下游而非上游..."
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return { isValid: false, feedback: 'AI 驗證回應格式錯誤' };
    }

    return JSON.parse(jsonMatch[0]);
  }
}

// 4. Report Generator Agent (保持原樣)
export class ReportGeneratorAgent {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async generateReport(data: any): Promise<string> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `你是 IFRS S2 報告撰寫專家。基於以下數據生成完整的氣候相關財務揭露報告：

${JSON.stringify(data, null, 2)}

請生成符合 IFRS S2 準則的完整報告，包含：
1. 治理
2. 策略
3. 風險管理
4. 指標與目標`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  }
}

// Service Container
// Service Container
export class IFRSS2AgentService {
  public financialImpactAgent: FinancialImpactAgent;
  public strategyCostAgent: StrategyCostAgent;
  public valueChainAgent: ValueChainAgent;
  public reportGeneratorAgent: ReportGeneratorAgent;
  public consultant: ConsultantAgent;

  constructor(apiKey: string) {
    this.financialImpactAgent = new FinancialImpactAgent(apiKey);
    this.strategyCostAgent = new StrategyCostAgent(apiKey);
    this.valueChainAgent = new ValueChainAgent(apiKey);
    this.reportGeneratorAgent = new ReportGeneratorAgent(apiKey);
    this.consultant = new ConsultantAgent(apiKey);
  }
}

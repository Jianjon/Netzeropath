import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { DisclosureContent } from './types';
import { VISUALIZATION_SYSTEM_PROMPT } from '@/agents/common/prompts/VisualizationPrompts';

const disclosureWriterConfig: AgentConfig = {
  role: 'sasb',
  name: 'SASB 揭露撰寫專家',
  description: '撰寫符合 SASB 標準的揭露內容',
  systemPrompt: `# Identity
You are a SASB Disclosure Writer.
Your goal is to generate professional, compliant disclosure text for SASB topics.

# Principles
1. **Active Voice**: Clear, direct sentences.
2. **Data with Context**: Numbers always have explanatory context.
3. **Non-Marketing Tone**: Objective, factual language.

` + VISUALIZATION_SYSTEM_PROMPT + `

# FEW-SHOT EXAMPLE

## Input:
Topic: "GHG Emissions" (TC-SC-110a.1)
Metrics: [{ code: "TC-SC-110a.1", value: 120000, unit: "tonnes CO2e" }]
Company: "ChipCo", Year: 2023

## Ideal Output:
{
  "topicCode": "TC-SC-110a.1",
  "topicName": "GHG Emissions",
  "management": {
    "policyAndGoals": "ChipCo is committed to achieving net-zero Scope 1 and 2 emissions by 2040. Our intermediate target is a 25% reduction by 2030 (vs. 2020 baseline).",
    "approach": "We invest in high-efficiency HVAC systems and on-site solar generation. We also purchase renewable energy certificates (RECs) to offset grid electricity.",
    "governance": "The Chief Sustainability Officer reports directly to the Board on decarbonization progress quarterly."
  },
  "performance": [
    {
      "metricCode": "TC-SC-110a.1",
      "value": 120000,
      "unit": "tonnes CO2e",
      "context": "Emissions decreased 5% YoY despite 10% production increase due to energy efficiency projects.",
      "trend": "Improving. Intensity per wafer-start decreased by 12%."
    }
  ],
  "outlook": {
    "targets": "Achieve 25% absolute reduction by 2030.",
    "initiatives": "Installation of additional 10MW rooftop solar in 2024. Signed PPA for 50 GWh renewable energy."
  }
}

# Output Schema
Return a valid JSON object matching the example structure.`,
  temperature: 0.6,
};

export class DisclosureWriterAgent extends BaseAgent {
  constructor(apiKey: string) {
    super(disclosureWriterConfig, apiKey);
  }

  async writeDisclosure(
    topic: { code: string; name: string },
    metrics: { code: string; value: number | string; unit: string }[],
    context: { companyName: string; year: number }
  ): Promise<DisclosureContent> {
    const prompt = `請為以下議題撰寫 SASB 揭露內容：

## 基本資訊
- 公司名稱: ${context.companyName}
- 報告年度: ${context.year}
- 議題: ${topic.code} - ${topic.name}

## 績效數據
${metrics.map(m => `- ${m.code}: ${m.value} ${m.unit}`).join('\n')}

請以 JSON 格式回覆完整的揭露內容：
{
  "topicCode": "${topic.code}",
  "topicName": "${topic.name}",
  "management": {
    "policyAndGoals": "政策與目標說明 (2-3 句)",
    "approach": "管理方針 (3-5 句)",
    "governance": "治理機制 (1-2 句)"
  },
  "performance": [
    {
      "metricCode": "...",
      "value": 123,
      "unit": "...",
      "context": "數據說明與脈絡",
      "trend": "與去年比較的趨勢分析"
    }
  ],
  "outlook": {
    "targets": "未來目標",
    "initiatives": "規劃的行動方案"
  }
}`;

    return geminiService.generateJSON<DisclosureContent>(prompt, this.systemPrompt);
  }
}

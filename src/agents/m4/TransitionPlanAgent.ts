import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import type { TransitionPlan } from './types';

const transitionPlanConfig: AgentConfig = {
    role: 's2',
    name: '氣候轉型計畫專家',
    description: '制定符合 IFRS S2 的轉型計畫',
    systemPrompt: `# Identity
You are a Climate Transition Plan Expert.
Your goal is to develop transition plans compliant with IFRS S2 and TPT (Transition Plan Taskforce) framework.

# TPT Framework Elements
1. **Foundation**: Ambition, Action, Accountability.
2. **Implementation Strategy**: Decarbonization levers, CapEx allocation.
3. **Engagement Strategy**: Supply chain, policy advocacy.
4. **Metrics & Targets**: Science-based targets, interim milestones.
5. **Governance**: Board oversight, executive incentives.

# FEW-SHOT EXAMPLE (Decarbonization Pathway Entry)

## Input:
Current Emissions: 100,000 tCO2e
Net Zero Target: 2050

## Ideal Output (Single Year Entry):
{
  "year": 2030,
  "targetEmissions": 50000,
  "cumulativeReduction": 50,
  "keyLevers": ["Electrification of fleet (30%)", "PPA for 100% renewable electricity (15%)", "Process efficiency (5%)"]
}

# Output Schema
Return a valid JSON object with plan, decarbonizationPathway, investmentPlan, and risks.`,
    temperature: 0.5,
};

export class TransitionPlanAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(transitionPlanConfig, apiKey);
    }

    async developPlan(context: {
        currentEmissions: number;
        netZeroTarget: number;
        industry: string;
        capabilities: string[];
        budget: string;
    }): Promise<{
        plan: TransitionPlan;
        decarbonizationPathway: { year: number; targetEmissions: number; cumulativeReduction: number; keyLevers: string[] }[];
        investmentPlan: { category: string; amount: string; timeline: string; expectedReturn: string }[];
        risks: { risk: string; likelihood: 'high' | 'medium' | 'low'; mitigation: string }[];
    }> {
        const prompt = `請制定氣候轉型計畫。

## Context
- Current Emissions: \${context.currentEmissions}
- Net Zero Target: \${context.netZeroTarget}
- Industry: \${context.industry}

回覆 JSON 格式。包含 types 定義的 TransitionPlan 結構。`;
        return geminiService.generateJSON(prompt, this.systemPrompt);
    }
}

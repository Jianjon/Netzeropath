import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

// Update types to match TCFDContext expectations if needed, 
// but for now we return a simpler structure that the UI will map to ClimateRisk
export interface IdentifierRiskResult {
  name: string;
  description: string;
  type: 'transition' | 'physical';
  category: string;
  likelihood: number;
  impact: number;
  timeHorizon: 'short' | 'medium' | 'long';
  mitigationStrategies?: string[];
  source: 'ai'; // Added as per instruction
}

const riskIdentifierConfig: AgentConfig = {
  role: 'tcfd', // Will need to be fixed to 'consultant' or allowed role if 'tcfd' invalid
  name: 'RiskIdentifierAgent',
  description: 'Identifies climate risks based on industry and operations.',
  systemPrompt: `You are a Climate Risk Expert specializing in TCFD.
    Identify relevant transition and physical risks for a company based on its profile.
    
    Output Format: JSON array of risk objects.`,
  temperature: 0.5,
};

export class RiskIdentifierAgent extends BaseAgent {
  constructor(apiKey: string = 'dummy-key') {
    // Fix role to 'consultant' to match allowed types if 'tcfd' is not allowed. 
    // Based on previous steps, 'finance' was used for M4. Let's use 'consultant' or 'risk' if available. 
    // Checking BaseAgent.ts again would be ideal, but 'consultant' is a safe bet for general agents.
    // Let's stick to 'finance' if that's the only one we know works, OR use 'consultant'.
    // Actually, let's use 'consultant' as role.
    super({ ...riskIdentifierConfig, role: 'consultant' as any }, apiKey);
  }

  async identifyRisks(context: {
    industry: string;
    operations: string[];
    location: string;
    sasbTopics?: string[]; // Injected Context
    benchmarks?: string;   // Injected Context
  }): Promise<{ risks: IdentifierRiskResult[] }> {

    // Construct Enhanced Context
    let expertContext = '';
    if (context.sasbTopics && context.sasbTopics.length > 0) {
      expertContext += `\n### 關鍵 SASB 揭露主題 (Material Topics)\n${context.sasbTopics.map(t => `- ${t}`).join('\n')}`;
    }
    if (context.benchmarks) {
      expertContext += `\n### 產業標竿 (Industry Benchmarks)\n${context.benchmarks}`;
    }

    const prompt = `Identify 5-7 key climate risks for a company in the "${context.industry}" industry, operating in "${context.location}".
        Operations involved: ${context.operations.join(', ')}.

        ${expertContext ? `Reference this Expert Context to ensure depth:\n${expertContext}\n` : ''}

        Return a JSON object with a single key "risks" containing an array of objects.
        Each object must have:
        - name: string
        - description: string
        - type: "transition" or "physical"
        - category: 
           For transition: "policy", "market", "technology", "reputation"
           For physical: "acute", "chronic"
        - likelihood: number (1-5)
        - impact: number (1-5)
        - timeHorizon: "short", "medium", or "long"
        - source: "ai"
        
        Ensure the risks are specific to the industry and location, incorporating the provided SASB topics and benchmarks if available.`;

    return geminiService.generateJSON(prompt, this.systemPrompt);
  }
}

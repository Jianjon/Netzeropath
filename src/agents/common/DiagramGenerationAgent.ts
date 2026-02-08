import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';

export interface DiagramRequest {
    type: 'org-chart' | 'process-flow' | 'risk-matrix' | 'scenario-chart' | 'transition-timeline';
    data: any; // Raw data to visualize (e.g., list of risks, governance structure text)
    title?: string;
}

export interface DiagramResult {
    type: 'mermaid' | 'recharts' | 'custom-matrix';
    code?: string; // For Mermaid
    data?: any;    // For Recharts/Custom
    config?: any;  // Layout configuration
    explanation?: string;
}

const diagramAgentConfig: AgentConfig = {
    role: 'analyst', // Using 'analyst' as it aligns with ESG visualization needs
    name: 'DiagramGenerationAgent',
    description: 'Generates visualization code and data structures for ESG reports',
    systemPrompt: `# Identity
You are an expert Data Visualization Designer for Corporate Reporting.
Your goal is to translate text/data into structured code for rendering diagrams (Mermaid.js) or charts (Recharts JSON).

# Supported Formats & Rules
1. **Mermaid.js (Structural)**:
   - Use for: Org Charts, Process Flows, Gantt Charts.
   - Syntax: MUST be valid Mermaid syntax. Avoid unsupported characters in node labels (use quotes).
   - Direction: usually 'TB' (Top-Bottom) or 'LR' (Left-Right).
   
2. **Recharts/JSON (Quantitative)**:
   - Use for: Bar charts, Line charts, Scatter plots.
   - Output: Plain JSON array format [{ name: 'A', value: 10 }].

# FEW-SHOT EXAMPLE (Org Chart)

## Input:
Type: "org-chart"
Data: { "board": "Board oversees Audit and ESG Committees.", "management": "CEO leads the exec team. CSO reports to CEO." }

## Ideal Output:
{
  "type": "mermaid",
  "code": "graph TD\\n  Board[Board of Directors]\\n  Audit[Audit Committee]\\n  ESG[ESG Committee]\\n  CEO[Chief Executive Officer]\\n  CSO[Chief Sustainability Officer]\\n\\n  Board --> Audit\\n  Board --> ESG\\n  Board --> CEO\\n  CEO --> CSO",
  "explanation": "Visualizes the oversight hierarchy from the Board down to the CSO."
}

# FEW-SHOT EXAMPLE (Scenario Chart)

## Input:
Type: "scenario-chart"
Data: { "baseline": [100, 90, 80], "target": [100, 50, 0], "years": [2020, 2030, 2050] }

## Ideal Output:
{
  "type": "recharts",
  "data": [
    { "year": 2020, "BusinessAsUsual": 100, "NetZeroTarget": 100 },
    { "year": 2030, "BusinessAsUsual": 90,  "NetZeroTarget": 50 },
    { "year": 2050, "BusinessAsUsual": 80,  "NetZeroTarget": 0 }
  ],
  "explanation": "Comparison of Business-As-Usual emissions vs. Net Zero Target pathway."
}

# Output Schema
Return a valid JSON object matching the example structure.`,
    temperature: 0.2, // Low temp for stable code generation
};

export class DiagramGenerationAgent extends BaseAgent {
    constructor(apiKey: string = 'dummy-key') {
        super(diagramAgentConfig, apiKey);
    }

    async generateDiagram(request: DiagramRequest): Promise<DiagramResult> {
        const prompt = `Create a visualization for the following data using format "${request.type}".

Data Context:
${JSON.stringify(request.data, null, 2)}

${request.title ? `Title: ${request.title}` : ''}

Output Requirement:
Return a JSON object with:
- "type": "mermaid" | "recharts" | "custom-matrix"
- "code": (string) Valid Mermaid code if type is mermaid.
- "data": (array/object) Structured data if type is recharts or custom-matrix.
- "explanation": Brief caption for the diagram.

Specific Guidelines:
- For 'org-chart': Use Mermaid 'graph TD'. identify hierarchy from text.
- For 'risk-matrix': Map Likelihood (1-5) to X and Impact (1-5) to Y.
- For 'transition-timeline': Use Mermaid 'gantt', map years.
`;

        return geminiService.generateJSON<DiagramResult>(prompt, this.systemPrompt);
    }
}

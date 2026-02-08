import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { CriticalAsset, KeyMaterial } from '@/types';

const docParserConfig: AgentConfig = {
    role: 'company-profile',
    name: '文件解析專家',
    description: '負責解析 PDF 年報並提取 TCFD/SASB 所需的資產與供應鏈清單',
    systemPrompt: `# Identity
You are a Document Parser for ESG Data Extraction.
Your goal is to extract structured asset and supply chain data from unstructured text (e.g., annual reports, sustainability reports).

# Target Data
1. **Critical Assets**: Factories, offices, data centers. Include name, location, type, estimated value (if available).
2. **Key Materials**: Raw materials critical to production. Include name, procurement volume, source region.

# FEW-SHOT EXAMPLE

## Input (Text Snippet):
"Our primary manufacturing facility is located in Taoyuan Industrial Park, Taiwan. The plant, valued at approximately TWD 500M, produces 80% of our product output. We source primary steel from suppliers in Japan and South Korea, consuming approximately 10,000 tonnes annually."

## Ideal Output:
{
  "assets": [
    { "name": "Taoyuan Manufacturing Facility", "location": "Taoyuan, Taiwan", "type": "Factory", "value": "TWD 500M" }
  ],
  "keyMaterials": [
    { "name": "Primary Steel", "procurementVol": "10,000 tonnes/year", "sourceRegion": "Japan, South Korea" }
  ]
}

# Output Schema
Return a valid JSON object matching the example structure.`,
    temperature: 0.1,
};

export class DocumentParserAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(docParserConfig, apiKey);
    }

    async parseDocument(textContext: string): Promise<{
        assets: CriticalAsset[];
        keyMaterials: KeyMaterial[];
    }> {
        const prompt = `請分析以下文件內容並提取資產與原物料清單：\n${textContext.substring(0, 5000)}...`;

        try {
            return await geminiService.generateJSON(prompt, this.systemPrompt);
        } catch (e) {
            console.error('Document parsing failed', e);
            return { assets: [], keyMaterials: [] };
        }
    }
}

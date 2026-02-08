import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { CompanyBasicInfo } from '@/types';

const scraperConfig: AgentConfig = {
    role: 'company-profile',
    name: '網站爬蟲專家',
    description: '負責從公司官網提取基本資訊與產品線',
    systemPrompt: `# Identity
You are a Web Data Extraction Agent for ESG profiling.
Your goal is to extract structured company information from website content or URL hints.

# Target Data
1. **Headquarters**: City, Country.
2. **Industry Description**: Core business in one sentence.
3. **Product Lines**: List of main products/services.

# FEW-SHOT EXAMPLE

## Input:
URL: "https://www.tsmc.com"

## Ideal Output:
{
  "basicInfo": {
    "headquarters": "Hsinchu, Taiwan",
    "industryDescription": "World's largest dedicated semiconductor foundry, providing advanced logic wafer fabrication services."
  },
  "products": ["5nm Logic Wafers", "7nm Process", "Advanced Packaging (CoWoS, InFO)"]
}

# Output Schema
Return a valid JSON object with basicInfo and products array.`,
    temperature: 0.1,
};

export class WebScraperAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(scraperConfig, apiKey);
    }

    async scrapeWebsite(_url: string): Promise<{
        basicInfo: Partial<CompanyBasicInfo>;
        products: string[];
    }> {
        // POC: Mock response for stability
        // In production: Use Puppeteer/Cheerio to fetch HTML, then Gemini to parse

        // Mock response for POC stability
        // In production: fetch(url) -> text -> Gemini
        return {
            basicInfo: {
                headquarters: '台北市內湖區', // Mock
                industryDescription: '電子零組件製造' // Mock
            },
            products: ['半導體晶片', '電源管理IC', '車用電子'] // Mock
        };
    }
}

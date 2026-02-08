import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_API_KEY || '');

export interface WebsiteAnalysisResult {
    companyName?: string;
    companyNameEn?: string;
    businessDescription?: string;
    productCategories?: string[];
    foundedYear?: number;
    locations?: string[];
    hasEsgInfo?: boolean;
    esgHighlights?: string[];
    suggestedSector?: string;
    suggestedIndustry?: string;
    confidence: number;
    rawData?: any;
}

export class AIWebsiteAnalyzer {
    /**
     * Analyze company website and extract structured information
     */
    static async analyzeWebsite(url: string): Promise<WebsiteAnalysisResult> {
        try {
            // First, fetch the website content (in production, use a backend proxy)
            const content = await this.fetchWebsiteContent(url);

            // Use Gemini to analyze the content
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            const prompt = `
你是一個專業的企業分析 AI。請分析以下網站內容，並以 JSON 格式提取企業資訊。

網站 URL: ${url}
網站內容摘要: ${content.substring(0, 3000)}

請提取以下資訊（若無法確定則留空）：
1. 公司名稱（中文）
2. 公司名稱（英文）
3. 業務描述（100 字內）
4. 產品/服務類別（陣列）
5. 成立年份
6. 營運據點/地區（陣列）
7. 是否有 ESG/永續相關資訊
8. ESG 重點摘要（若有）
9. 建議的 SASB 產業部門
10. 建議的 SASB 細項產業

請以以下 JSON 格式回覆（僅回覆 JSON，不要其他文字）：
{
  "companyName": "公司中文名稱",
  "companyNameEn": "Company English Name",
  "businessDescription": "業務描述",
  "productCategories": ["產品1", "產品2"],
  "foundedYear": 2000,
  "locations": ["台灣", "中國"],
  "hasEsgInfo": true,
  "esgHighlights": ["ESG 重點1", "ESG 重點2"],
  "suggestedSector": "科技與通訊 (Technology & Communications)",
  "suggestedIndustry": "半導體",
  "confidence": 0.85
}
`;

            const result = await model.generateContent(prompt);
            const response = result.response.text();

            // Parse JSON response
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('Failed to parse AI response');
            }

            const analysisResult: WebsiteAnalysisResult = JSON.parse(jsonMatch[0]);

            return {
                ...analysisResult,
                rawData: { url, analyzedAt: new Date() }
            };

        } catch (error) {
            console.error('Website analysis error:', error);
            return {
                confidence: 0,
                rawData: { error: error instanceof Error ? error.message : 'Unknown error' }
            };
        }
    }

    /**
     * Fetch website content (simplified version)
     * In production, this should be done via a backend proxy to avoid CORS
     */
    private static async fetchWebsiteContent(url: string): Promise<string> {
        try {
            // For demo purposes, we'll use a CORS proxy
            // In production, implement a backend endpoint
            const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
            const response = await fetch(proxyUrl);
            const data = await response.json();

            // Extract text content from HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(data.contents, 'text/html');

            // Remove script and style elements
            const scripts = doc.querySelectorAll('script, style');
            scripts.forEach(s => s.remove());

            // Get text content
            const text = doc.body.textContent || '';

            // Clean up whitespace
            return text.replace(/\s+/g, ' ').trim();

        } catch (error) {
            console.error('Failed to fetch website:', error);
            // Fallback: return URL for AI to work with
            return `無法直接讀取網站內容。網址：${url}`;
        }
    }

    /**
     * Analyze user-provided description
     */
    static async analyzeDescription(description: string): Promise<WebsiteAnalysisResult> {
        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            const prompt = `
你是一個專業的企業分析 AI。請分析以下企業描述，並以 JSON 格式提取企業資訊。

企業描述：
${description}

請提取以下資訊（若無法確定則留空）：
1. 公司名稱（中文）
2. 公司名稱（英文）
3. 業務描述（精煉版，100 字內）
4. 產品/服務類別（陣列）
5. 成立年份
6. 營運據點/地區（陣列）
7. 建議的 SASB 產業部門
8. 建議的 SASB 細項產業

請以以下 JSON 格式回覆（僅回覆 JSON，不要其他文字）：
{
  "companyName": "公司中文名稱",
  "companyNameEn": "Company English Name",
  "businessDescription": "業務描述",
  "productCategories": ["產品1", "產品2"],
  "foundedYear": 2000,
  "locations": ["台灣"],
  "suggestedSector": "科技與通訊 (Technology & Communications)",
  "suggestedIndustry": "半導體",
  "confidence": 0.75
}
`;

            const result = await model.generateContent(prompt);
            const response = result.response.text();

            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('Failed to parse AI response');
            }

            const analysisResult: WebsiteAnalysisResult = JSON.parse(jsonMatch[0]);

            return {
                ...analysisResult,
                rawData: { source: 'description', analyzedAt: new Date() }
            };

        } catch (error) {
            console.error('Description analysis error:', error);
            return {
                confidence: 0,
                rawData: { error: error instanceof Error ? error.message : 'Unknown error' }
            };
        }
    }

    /**
     * Extract information from uploaded document
     * This is a placeholder - actual implementation would use PDF parsing
     */
    static async analyzeDocument(fileContent: string, fileName: string): Promise<WebsiteAnalysisResult> {
        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            const prompt = `
你是一個專業的企業分析 AI。請分析以下文件內容（${fileName}），並以 JSON 格式提取企業資訊。

文件內容摘要：
${fileContent.substring(0, 5000)}

請提取所有可用的企業資訊，包括：
- 公司基本資訊
- 業務描述
- 產品/服務
- 組織架構
- ESG/永續資訊
- 財務資訊（員工數、營收等）

請以 JSON 格式回覆（僅回覆 JSON）：
{
  "companyName": "...",
  "companyNameEn": "...",
  "businessDescription": "...",
  "productCategories": [],
  "foundedYear": null,
  "locations": [],
  "hasEsgInfo": false,
  "esgHighlights": [],
  "suggestedSector": "...",
  "suggestedIndustry": "...",
  "confidence": 0.8
}
`;

            const result = await model.generateContent(prompt);
            const response = result.response.text();

            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('Failed to parse AI response');
            }

            const analysisResult: WebsiteAnalysisResult = JSON.parse(jsonMatch[0]);

            return {
                ...analysisResult,
                rawData: { source: 'document', fileName, analyzedAt: new Date() }
            };

        } catch (error) {
            console.error('Document analysis error:', error);
            return {
                confidence: 0,
                rawData: { error: error instanceof Error ? error.message : 'Unknown error' }
            };
        }
    }
}

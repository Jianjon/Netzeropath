import * as functions from 'firebase-functions';
import { GoogleGenerativeAI } from '@google/generative-ai';
import cors = require('cors');

const corsHandler = cors({ origin: true });

// Helper to get API Key
const getApiKey = () => {
    return functions.config().gemini?.api_key || process.env.GEMINI_API_KEY;
};

interface AnalyzeRequest {
    assetName: string;
    assetType: string;
    industry: string;
    affectedRisks: string[];
}

export const analyzeFinancialRequirements = functions.https.onRequest((request, response) => {
    corsHandler(request, response, async () => {
        try {
            const apiKey = getApiKey();
            if (!apiKey) {
                response.status(500).json({ error: 'API Key not configured' });
                return;
            }

            const { assetName, assetType, industry, affectedRisks }: AnalyzeRequest = request.body;

            if (!assetName || !affectedRisks) {
                response.status(400).json({ error: 'Missing required fields' });
                return;
            }

            const prompt = `你是 IFRS S2 財務影響評估專家。請分析為了量化以下風險對資產的財務影響，需要收集哪些具體的財務數據：

資產名稱：${assetName}
資產類型：${assetType}
產業：${industry}
受影響風險：${affectedRisks.join(', ')}

請列出 3-5 個關鍵的財務數據欄位，並區分「必要 (High)」與「可選 (Medium/Low)」，以 JSON 格式回應：

{
  "requiredFields": [
    {
      "key": "daily_revenue",
      "label": "每日平均營收",
      "unit": "萬元",
      "description": "用於計算停工期間的營業中斷損失",
      "suggestion": 50,
      "priority": "High"
    },
    {
      "key": "insurance_coverage",
      "label": "保險覆蓋金額",
      "unit": "萬元",
      "description": "評估風險轉移能力",
      "suggestion": 200,
      "priority": "Medium"
    }
  ],
  "rationale": "針對洪水風險，營收損失為核心計算因子(必要)，保險則為緩解因子(可選)..."
}

要求：
1. 欄位必須具體且與風險直接相關
2. key 必須是英文 snake_case
3. 提供合理的預設建議值 (suggestion)，必須是單一數值 (number)，嚴禁使用物件或陣列
4. 說明每個欄位的用途 (description)
5. 設定優先級 (priority):
   - High: 必要欄位，必須佔總欄位數的 50% 以上 (例如營收、成本、資產價值等核心數據)
   - Medium/Low: 補充資訊 (例如保險、預估值)`;

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const jsonMatch = text.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                throw new Error('AI response format error - no JSON found');
            }

            const parsedResult = JSON.parse(jsonMatch[0]);

            response.json(parsedResult);
        } catch (error: any) {
            console.error('analyzeFinancialRequirements Error:', error);
            response.status(500).json({
                error: error.message || 'Internal Server Error',
                details: error.toString()
            });
        }
    });
});

interface CalculateImpactRequest {
    riskText: string;
    assetData: {
        assetName: string;
        assetType: string;
        dynamicData?: Record<string, number>;
    };
    industry: string;
}

export const calculateFinancialImpact = functions.https.onRequest((request, response) => {
    corsHandler(request, response, async () => {
        try {
            const apiKey = getApiKey();
            if (!apiKey) {
                response.status(500).json({ error: 'API Key not configured' });
                return;
            }

            const { riskText, assetData, industry }: CalculateImpactRequest = request.body;

            if (!riskText || !assetData) {
                response.status(400).json({ error: 'Missing required fields' });
                return;
            }

            // Construct dynamic data string
            let financialDataStr = '';
            if (assetData.dynamicData) {
                financialDataStr = Object.entries(assetData.dynamicData)
                    .map(([key, value]) => `- ${key}: ${value}`)
                    .join('\n');
            }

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
  "rationale": "計算邏輯說明"
}

注意：
1. 假設要合理且基於產業經驗
2. "estimatedDailyImpact" 為預估每日財務損失（萬元），請基於提供的財務數據（如營收、成本等）進行估算
3. 停工天數要考慮氣候情境（短期2025、中期2026-2030、長期2031-2050）
4. 財務影響為負數（損失）
5. 提供樂觀/基準/悲觀三種情境`;

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            });

            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '';
            const jsonMatch = text.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                throw new Error('AI response format error - no JSON found');
            }

            const aiResult = JSON.parse(jsonMatch[0]);

            // Calculate impact based on AI estimation
            const dailyLoss = aiResult.estimatedDailyImpact || 0;

            const finalResult = {
                impact: {
                    current: -dailyLoss * aiResult.disruptionDays.current,
                    short: -dailyLoss * aiResult.disruptionDays.short,
                    medium: -dailyLoss * aiResult.disruptionDays.medium,
                    long: -dailyLoss * aiResult.disruptionDays.long
                },
                assumptions: aiResult.assumptions,
                scenarios: aiResult.scenarios,
                rationale: aiResult.rationale
            };

            response.json(finalResult);
        } catch (error: any) {
            console.error('calculateFinancialImpact Error:', error);
            response.status(500).json({
                error: error.message || 'Internal Server Error',
                details: error.toString()
            });
        }
    });
});

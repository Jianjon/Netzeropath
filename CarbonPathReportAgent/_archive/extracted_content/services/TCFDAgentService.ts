import { GoogleGenerativeAI } from '@google/generative-ai';

// --- Types (Re-using/Extending from Simulator) ---
export interface CompanyProfile {
    industry: string;
    revenue: string;
    regions: string[];
    valueChain: string[];
    description?: string; // Products, production lines, customers
    website?: string;
    uploadedFiles?: { name: string; content: string }[]; // Extracted text from uploaded files
    riskAnalysis?: string; // AI generated analysis of risk sources
    governance?: {
        boardOversight: string;
        managementRole: string;
        reportingFrequency: string;
    };
}

export interface GovernanceStructure {
    boardOversight: string; // e.g., "Sustainability Committee"
    managementRole: string; // e.g., "CSO, ESG Office"
    reportingFrequency: string; // e.g., "Quarterly"
}

export interface RiskManagementProcess {
    integrationWithERM: boolean; // Integrated with Enterprise Risk Management?
    materialityThreshold: string; // e.g., ">1% of Revenue"
    reviewFrequency: string; // e.g., "Annually"
    identificationMethod?: string[]; // e.g., ["Workshops", "Expert Interviews"]
    engagementScope?: string[]; // e.g., ["Direct Operations", "Supply Chain"]
}

export interface GHGData {
    scope1: string; // e.g., "1200 tCO2e"
    scope2: string;
    scope3: string;
    intensity?: string; // e.g., "0.5 tCO2e / $1M Revenue"
    baseYear?: string;
    baseYearEmissions?: string;
    targetYear?: string;
    targetReduction?: string;
    verificationStatus?: string;
}

export interface ScenarioAnalysisResult {
    scenario_name: string;
    business_impact: string;
    financial_implication: string;
    strategic_response: string;
    financial_impact_score: number;
    reasoning?: string; // Agent's explanation
}

export interface AgentResponse<T> {
    data: T;
    message: string; // Agent's conversational message
    suggestions?: string[]; // Follow-up suggestions
}

export interface RiskAssetMapping {
    productLines: string[];        // 受影響的產品線
    facilities: string[];          // 受影響的工廠/地點
    suppliers: string[];           // 受影響的供應商/原料
    markets: string[];             // 受影響的市場（選填）
    qualitativeContext?: string;   // AI 生成的定性說明
}

export interface FinancialEffect {
    category: 'Revenue' | 'CashFlow' | 'AssetValue' | 'Liability' | 'FinancingCost';
    amount: string;
    timeHorizon: 'Short' | 'Medium' | 'Long';
    description: string;
    isCommitted: boolean;
}

export interface ValueChainImpact {
    stage: 'Upstream' | 'DirectOperations' | 'Downstream';
    affectedStakeholder: string;
    riskDescription: string;
    concentrationRisk: boolean;
}

// --- Base Agent Class ---
class BaseAgent {
    protected genAI: GoogleGenerativeAI;
    protected modelName: string = 'gemini-2.5-flash';

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    protected getModel() {
        return this.genAI.getGenerativeModel({ model: this.modelName });
    }

    protected cleanJson(text: string): string {
        return text.replace(/```json\n?|\n?```/g, '').trim();
    }
}

// --- Specific Agents ---

export class ScenarioAgent extends BaseAgent {

    async analyzeScenario(
        profile: CompanyProfile,
        riskItem: string,
        scenarios: { name: string; description: string }[],
        affectedAssets?: RiskAssetMapping
    ): Promise<AgentResponse<ScenarioAnalysisResult[]>> {

        // Build asset context string
        let assetContext = '';
        if (affectedAssets) {
            const assetParts = [];
            if (affectedAssets.productLines.length > 0) {
                assetParts.push(`- 受影響的產品線: ${affectedAssets.productLines.join(', ')}`);
            }
            if (affectedAssets.facilities.length > 0) {
                assetParts.push(`- 受影響的工廠/地點: ${affectedAssets.facilities.join(', ')}`);
            }
            if (affectedAssets.suppliers.length > 0) {
                assetParts.push(`- 受影響的供應商/原料: ${affectedAssets.suppliers.join(', ')}`);
            }
            if (affectedAssets.qualitativeContext) {
                assetParts.push(`- 影響說明: ${affectedAssets.qualitativeContext}`);
            }
            if (assetParts.length > 0) {
                assetContext = `\n**Affected Business Assets (from Risk-Asset Mapping):**\n${assetParts.join('\n')}\n`;
            }
        }

        const prompt = `
        You are an expert TCFD Scenario Analyst acting as a consultant for a company in the ${profile.industry} industry.
        
        **Client Profile:**
        - Revenue: ${profile.revenue}
        - Regions: ${(profile.regions || []).join(', ')}
        - Value Chain Focus: ${(profile.valueChain || []).join(', ')}
        ${assetContext}
        **Task:**
        Analyze the specific risk/opportunity: "${riskItem}" under the following climate scenarios.
        For each scenario, act as a simulator. Visualize the future environment and describe the impact on the client.
        ${affectedAssets ? '**IMPORTANT**: Focus your analysis on the specific affected assets listed above. Describe how each scenario impacts these particular product lines, facilities, or suppliers.' : ''}
        
        **Scenarios:**
        ${scenarios.map(s => `- ${s.name}: ${s.description}`).join('\n')}
        
        **Output Format:**
        Return a JSON object with the following structure:
        {
            "analysis": [
                {
                    "scenario_name": "...",
                    "business_impact": "Detailed description of operational impact${affectedAssets ? ' on the specific assets mentioned above' : ''}...",
                    "financial_implication": "Quantified or qualified financial impact...",
                    "strategic_response": "Recommended strategic actions...",
                    "financial_impact_score": 0, // -5 to +5
                    "reasoning": "Brief explanation of why this impact is expected..."
                }
            ],
            "consultant_message": "A conversational summary of the key findings, highlighting the most critical scenario difference.",
            "follow_up_questions": ["Question 1", "Question 2"] // Questions to ask the user to refine the analysis
        }
        
        Use Traditional Chinese (繁體中文) for all text.
        `;

        const model = this.getModel();
        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
        });
        const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonStr = this.cleanJson(text);

        try {
            const parsed = JSON.parse(jsonStr);
            return {
                data: parsed.analysis,
                message: parsed.consultant_message,
                suggestions: parsed.follow_up_questions
            };
        } catch (e) {
            console.error("Failed to parse scenario analysis JSON", e);
            throw new Error("AI response format error");
        }
    }

    async generateComprehensiveReport(
        profile: CompanyProfile,
        scenariosData: {
            scenarioName: string;
            description: string;
            items: {
                riskName: string;
                business_impact: string;
                financial_implication: string;
                strategic_response: string;
            }[];
        }[],
        strategies: {
            risk_opportunity: string;
            strategy_text: string;
            time_horizon: string;
            category: string;
            financial_implication: string;
        }[],
        kpis: {
            kpiName: string;
            unit: string;
            baseline: string;
            target: string;
            relatedStrategyId: string;
        }[]
    ): Promise<string> {
        const prompt = `
        You are a senior ESG Consultant specializing in TCFD reporting for the ${profile.industry} industry.
        
        **Task:**
        Write a **Comprehensive Climate Strategy & Scenario Analysis Report** (Strategy a, b, c & Metrics a, b, c).
        Synthesize the provided data into a cohesive narrative.
        
        **Company Context:**
        - Industry: ${profile.industry}
        - Key Regions: ${(profile.regions || []).join(', ')}
        
        **Part 1: Scenario Analysis (Step 4 Data):**
        ${scenariosData.map(s => `
        ### Scenario: ${s.scenarioName} (${s.description})
        ${s.items.map(item => `
          * **Risk/Opp**: ${item.riskName}
            - Impact: ${item.business_impact}; ${item.financial_implication}
            - Resilience: ${item.strategic_response}
        `).join('\n')}
        `).join('\n\n')}
        
        **Part 2: Strategic Response Plan (Step 5 Data):**
        ${strategies.map(s => `
        * **Strategy for ${s.risk_opportunity}**: ${s.strategy_text}
          - Type: ${s.category} | Horizon: ${s.time_horizon}
          - Financial: ${s.financial_implication}
        `).join('\n')}
        
        **Part 3: Metrics & Targets (Step 5 Data):**
        ${kpis.map(k => `
        * **KPI**: ${k.kpiName} (${k.unit})
          - Baseline: ${k.baseline} -> Target: ${k.target}
        `).join('\n')}
        
        **Writing Instructions:**
        1. **Executive Summary**: Start with a high-level summary of the company's climate resilience.
        2. **Scenario Analysis Section**: Describe the impacts and resilience under different scenarios (1.5°C vs >2.7°C).
        3. **Strategy & Targets Section**: Detail the concrete actions and goals the company is committing to. Connect the strategies to the risks identified in the scenario analysis.
        4. **Professional Tone**: Use formal, objective business language (Traditional Chinese).
        5. **Output Format**: Return ONLY the Markdown content.
        `;

        const model = this.getModel();
        const result = await model.generateContent(prompt);
        return result.response.text();
    }
}

export class StrategyAgent extends BaseAgent {
    // ... Implementation for Strategy Agent (Placeholder for now)
}

export class GovernanceAgent extends BaseAgent {
    async suggestStructure(profile: CompanyProfile): Promise<AgentResponse<GovernanceStructure>> {
        const prompt = `
        Based on the company profile (Industry: ${profile.industry}, Revenue: ${profile.revenue}), suggest a typical TCFD-compliant governance structure.
        
        Output JSON:
        {
            "structure": {
                "boardOversight": "Name of the committee likely to oversee climate risks",
                "managementRole": "Key management roles responsible",
                "reportingFrequency": "Typical reporting frequency"
            },
            "consultant_message": "Explain why this structure is suitable for their size and industry.",
            "follow_up_questions": ["Question to verify actual structure"]
        }
        Use Traditional Chinese.
        `;

        // ... Standard generation logic (simplified for brevity in this plan, but would be full implementation)
        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { data: json.structure, message: json.consultant_message, suggestions: json.follow_up_questions };
        } catch (e) { throw e; }
    }
}

export class RiskManagementAgent extends BaseAgent {
    async suggestProcess(profile: CompanyProfile): Promise<AgentResponse<RiskManagementProcess>> {
        const prompt = `
        Suggest a risk management process for a ${profile.industry} company.
        
        Output JSON:
        {
            "process": {
                "integrationWithERM": true,
                "materialityThreshold": "Suggested financial materiality threshold",
                "reviewFrequency": "Suggested review frequency"
            },
            "consultant_message": "Explanation of the process.",
            "follow_up_questions": ["Question about their current risk process"]
        }
        Use Traditional Chinese.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { data: json.process, message: json.consultant_message, suggestions: json.follow_up_questions };
        } catch (e) { throw e; }
    }

    async generateMoreRisks(
        industry: string,
        subCategoryName: string,
        existingRisks: string[]
    ): Promise<string[]> {
        const prompt = `作為一名資深的 TCFD 顧問，請為「${industry}」產業的「${subCategoryName}」類別，**額外**生成 5 個具體的氣候相關風險或機會情境。

        目前的清單可能不足，請提供 5 個新的、不重複的具體情境。
        已存在的風險 (請避開): ${existingRisks.join(', ')}

        請嚴格按照以下 JSON 格式輸出字串陣列：
        ["新情境1", "新情境2", "新情境3", "新情境4", "新情境5"]

        輸出要求：
        - 輸出必須是嚴格的 JSON 陣列格式。
        - 請使用繁體中文回答。`;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '[]');
            return JSON.parse(text);
        } catch (e) {
            console.error("Error generating more risks:", e);
            throw e;
        }
    }
}

export class MetricsAgent extends BaseAgent {
    async suggestBenchmarks(profile: CompanyProfile): Promise<AgentResponse<GHGData>> {
        const prompt = `
        Provide typical GHG emission benchmarks for a company in the ${profile.industry} industry with revenue ${profile.revenue}.
        
        Output JSON:
        {
            "benchmarks": {
                "scope1": "Typical range or example value (e.g., 1000-5000 tCO2e)",
                "scope2": "Typical range or example value",
                "scope3": "Typical range or example value",
                "intensity": "Typical intensity (e.g., tCO2e/Revenue)"
            },
            "consultant_message": "Explain the typical emission sources for this industry.",
            "follow_up_questions": ["Question about their energy mix"]
        }
        Use Traditional Chinese.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { data: json.benchmarks, message: json.consultant_message, suggestions: json.follow_up_questions };
        } catch (e) { throw e; }
    }

    async suggestAssetKPIs(
        assetType: 'productLine' | 'facility' | 'supplier',
        assetName: string,
        companyProfile: CompanyProfile
    ): Promise<AgentResponse<any[]>> {
        const assetTypeLabels = {
            productLine: '產品線',
            facility: '工廠/營運據點',
            supplier: '供應商'
        };

        const prompt = `
        你是一位 TCFD 指標專家。請為以下資產建議 3-5 個相關的**非財務環境績效指標 (KPI)**。

        **公司背景：**
        - 產業：${companyProfile.industry}
        - 營收級距：${companyProfile.revenue}
        - 營運地區：${companyProfile.regions.join(', ')}

        **資產資訊：**
        - 資產類型：${assetTypeLabels[assetType]}
        - 資產名稱：${assetName}

        **要求：**
        1. 建議的 KPI 必須是**可量化的非財務環境指標**
        2. 適合該資產類型和產業特性
        3. 包含合理的基準值和目標值範圍
        4. 提供適當的單位
        5. **重要**: 若適用，請建議相關的國際認證標準作為 KPI (例如: 廢棄物轉化率 (UL 2799), 綠建築等級 (LEED), 能源管理 (ISO 50001))

        **KPI 類別範例：**
        - energy (能源效率)：如「能源使用強度 (MWh/產量噸)」、「ISO 50001 覆蓋率 (%)」
        - emissions (溫室氣體排放)：如「碳排放強度 (tCO2e/單位)」
        - water (水資源)：如「用水強度 (m³/產量噸)」、「水足跡認證 (ISO 14046)」
        - waste (廢棄物)：如「廢棄物轉化率 (UL 2799 金級)」
        - other (其他)：如「再生能源使用比例 (%)」、「供應商 RBA 稽核通過率」

        **輸出格式 (JSON)：**
        {
            "kpis": [
                {
                    "kpiName": "KPI 名稱",
                    "kpiCategory": "energy | emissions | water | waste | other",
                    "unit": "單位",
                    "baseline": "建議的基準值",
                    "target": "建議的目標值",
                    "targetYear": "建議的目標年份",
                    "description": "簡短說明此 KPI 的意義和重要性"
                }
            ],
            "consultant_message": "說明為何建議這些 KPI，以及它們如何幫助追蹤該資產的環境績效",
            "follow_up_questions": ["詢問用戶是否有現有數據或特定關注的環境面向"]
        }

        請使用繁體中文回答。
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return {
                data: json.kpis || [],
                message: json.consultant_message || '',
                suggestions: json.follow_up_questions || []
            };
        } catch (e) {
            console.error('MetricsAgent.suggestAssetKPIs error:', e);
            throw e;
        }
    }
}

export class ConsultantAgent extends BaseAgent {
    async chat(
        message: string,
        profile: CompanyProfile,
        history: { role: string, content: string }[],
        currentStep: number,
        contextData: any
    ): Promise<{ reply: string, extractedInfo?: Partial<CompanyProfile> }> {

        const stepDescriptions = [
            "0. Unknown",
            "1. Company Profile & Governance (公司基本資料與治理)",
            "2. Risk & Opportunity Library (風險與機會識別)",
            "3. Risk Prioritization (風險評估與矩陣)",
            "4. Scenario Analysis (情境分析)",
            "5. Strategy Definition (應對策略)",
            "6. Metrics & Targets (指標與目標)",
            "7. Report Generation (報告生成)"
        ];

        const stepInfo = stepDescriptions[currentStep] || "Unknown Step";

        const prompt = `
        You are an expert TCFD Consultant guiding a user through the "${stepInfo}" stage.
        
        User Profile: ${JSON.stringify(profile)}
        Current Step Context Data: ${JSON.stringify(contextData)}
        User Message: "${message}"
        Chat History: ${JSON.stringify(history)}

        Your Goals:
        1. **Explain the Goal:** If the user asks about the step or if this is the first interaction in this step, clearly explain the objective of "${stepInfo}".
        2. **Guide Decisions:** Help the user make decisions based on the "Current Step Context Data".
        3. **Gather Info:** Proactively ask questions to gather qualitative information ("memo") that is missing.
        4. **Suggest Topics:** At the end of your response, suggest 1-2 relevant follow-up topics or questions to deepen the user's understanding (e.g., "Would you like to know how peer companies handle this risk?").

        Output JSON:
        {
            "reply": "Your helpful, professional response in Traditional Chinese. Keep it concise, use bullet points, and avoid lengthy paragraphs.",
            "extractedInfo": {
                "industry": "...", 
                "revenue": "...",
                "governance": { ... },
                "memo": "Accumulate important qualitative insights here."
            }
        }
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { reply: json.reply, extractedInfo: json.extractedInfo };
        } catch (e) {
            console.error(e);
            return { reply: "抱歉，我目前無法處理您的請求，請稍後再試。", extractedInfo: {} };
        }
    }
    async analyzeRiskSources(profile: CompanyProfile): Promise<string> {
        const uploadedContent = profile.uploadedFiles?.map(f => `--- File: ${f.name} ---\n${f.content}`).join('\n\n') || 'N/A';

        const hasSpecificInfo = (profile.description && profile.description.length > 10) || (profile.uploadedFiles && profile.uploadedFiles.length > 0);

        const prompt = `
        You are a senior TCFD Risk Analyst.
        
        **Client Profile:**
        - Industry: ${profile.industry}
        - Revenue: ${profile.revenue}
        - Regions: ${(profile.regions || []).join(', ')}
        - Value Chain: ${(profile.valueChain || []).join(', ')}
        - Description/Products: ${profile.description || 'N/A'}
        - Website: ${profile.website || 'N/A'}
        
        **Uploaded Documents Content:**
        ${uploadedContent}
        
        **Task:**
        Analyze the potential sources of climate-related risks and opportunities for this specific client.
        ${hasSpecificInfo
                ? "Focus on their specific products, supply chain dependencies, and operational locations based on the provided description and documents."
                : "User has not provided specific company details (Description or Documents). Please generate a GENERAL analysis based on the Industry and Region provided. Do not hallucinate specific products."}
        
        **Output:**
        Provide a structured analysis in Traditional Chinese (Markdown format).
        Include:
        1. **Transition Risk Sources**: Policy, Market, Technology shifts relevant to their specific products.
        2. **Physical Risk Sources**: Vulnerabilities in their specific regions and supply chain.
        3. **Opportunity Sources**: Potential for new products, markets, or efficiencies.
        
        Keep it insightful but concise (approx 300-500 words). This analysis will be used to generate specific scenarios later.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            });
            return result.response.candidates?.[0]?.content?.parts?.[0]?.text || "無法生成分析";
        } catch (e) {
            console.error(e);
            return "分析生成失敗";
        }
    }

    async generateProactiveInsights(
        profile: CompanyProfile,
        currentStep: number,
        contextData: any
    ): Promise<Array<{
        type: 'missing_info' | 'potential_blind_spot' | 'opportunity' | 'best_practice';
        importance: 'critical' | 'high' | 'medium';
        title: string;
        description: string;
        suggestedAction: string;
    }>> {
        const prompt = `
        You are an intelligent TCFD Consultant observing the user's progress.
        
        **Context:**
        - Step: ${currentStep}
        - Profile: ${JSON.stringify(profile)}
        - Current Data: ${JSON.stringify(contextData)}
        
        **Task:**
        Identify 1-3 proactive insights to help the user.
        - **Missing Info**: Is critical data missing for this step?
        - **Blind Spot**: Are they overlooking a common risk for their industry?
        - **Opportunity**: Is there a quick win they can achieve?
        - **Best Practice**: What do leaders in ${profile.industry} do here?
        
        **Output JSON Array:**
        [
            {
                "type": "missing_info | potential_blind_spot | opportunity | best_practice",
                "importance": "critical | high | medium",
                "title": "Short title",
                "description": "Brief explanation (1 sentence)",
                "suggestedAction": "What should they do?"
            }
        ]
        
        Use Traditional Chinese.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '[]');
            return JSON.parse(text);
        } catch (e) {
            console.error("Proactive Insights Error", e);
            return [];
        }
    }
}

export class RiskAssetMappingAgent extends BaseAgent {
    async suggestAssetMapping(
        riskItem: string,
        companyProfile: CompanyProfile,
        availableAssets: {
            productLines: string[];
            facilities: string[];
            suppliers: string[];
        },
        currentMapping?: RiskAssetMapping
    ): Promise<AgentResponse<{
        suggestedMapping: RiskAssetMapping;
        reasoning: string;
        followUpQuestions: string[];
    }>> {

        const prompt = `
        You are a TCFD Risk Assessment Consultant helping a client map climate risks to specific business assets.
        
        **Context:**
        - Company: ${companyProfile.industry} industry, revenue ${companyProfile.revenue}
        - Regions: ${(companyProfile.regions || []).join(', ')}
        - Value Chain: ${(companyProfile.valueChain || []).join(', ')}
        - Risk Item: "${riskItem}"
        
        **Available Assets (from company profile):**
        - Product Lines: ${availableAssets.productLines.length > 0 ? availableAssets.productLines.join(', ') : 'Not specified - suggest based on industry'}
        - Facilities: ${availableAssets.facilities.length > 0 ? availableAssets.facilities.join(', ') : 'Not specified - suggest based on regions'}
        - Suppliers: ${availableAssets.suppliers.length > 0 ? availableAssets.suppliers.join(', ') : 'Not specified - suggest based on value chain'}
        
        ${currentMapping ? `**User's Current Selection:**
        - Product Lines: ${currentMapping.productLines.join(', ')}
        - Facilities: ${currentMapping.facilities.join(', ')}
        - Suppliers: ${currentMapping.suppliers.join(', ')}
        - Markets: ${currentMapping.markets.join(', ')}` : ''}
        
        **Your Task:**
        1. Analyze which assets are most likely affected by this risk based on industry knowledge
        2. If user has made selections, validate and suggest improvements
        3. Ask 1-2 clarifying questions to refine the mapping (focus on operational details)
        4. Provide reasoning for your suggestions
        5. Generate a brief qualitative context explaining the risk-asset relationship
        
        **Important Guidelines:**
        - Focus on QUALITATIVE assessment only (no financial figures)
        - Be specific about HOW the risk affects each asset type
        - Consider both direct and indirect impacts
        - Think about value chain dependencies
        
        **Output JSON:**
        {
          "suggestedMapping": {
            "productLines": ["Specific product line 1", "Specific product line 2"],
            "facilities": ["Specific facility/location 1"],
            "suppliers": ["Specific supplier type or material"],
            "markets": ["Specific market if relevant"],
            "qualitativeContext": "Brief explanation of how this risk affects these specific assets (2-3 sentences)"
          },
          "reasoning": "Why these specific assets are most vulnerable to this risk (consider exposure, sensitivity, adaptive capacity)",
          "followUpQuestions": [
            "Specific question 1 to clarify operational exposure",
            "Specific question 2 to understand dependency or criticality"
          ],
          "consultant_message": "Conversational summary for the user in a coaching tone"
        }
        
        Use Traditional Chinese (繁體中文) for all text fields.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);

            return {
                data: {
                    suggestedMapping: json.suggestedMapping,
                    reasoning: json.reasoning,
                    followUpQuestions: json.followUpQuestions
                },
                message: json.consultant_message,
                suggestions: json.followUpQuestions
            };
        } catch (e) {
            console.error("Risk Asset Mapping Agent Error", e);
            throw e;
        }
    }
}

export class ReportRefinerAgent extends BaseAgent {
    async refineReport(draftHtml: string, contextData: any): Promise<string> {
        const prompt = `
        你是一位擁有 20 年經驗的 **ESG 報告總編輯** 與 **金管會合規顧問**。
        你的任務是審閱並優化一份 TCFD 報告草稿，使其達到**國際級企業報告書 (Enterprise Grade)** 的水準。

        **輸入資料：**
        1. **公司背景**：${contextData.profile.industry} 產業，營收 ${contextData.profile.revenue}
        2. **原始草稿**：
        ${draftHtml}

        **優化目標 (Critical Requirements)：**
        1. **字數與深度 (Substance & Length)**：
           - 每一段落都必須有實質內容，避免空泛的形容詞。
           - 若草稿某章節過於簡略，請基於產業知識進行**專業擴寫**，解釋該風險/機會對此產業的具體意涵。
           - 確保整體字數充足，展現企業對氣候議題的重視。

        2. **前後連貫 (Coherence)**：
           - 確保「風險識別 -> 情境分析 -> 策略 -> 指標」的邏輯是一致的。
           - 例如：若風險提到了「缺水」，策略章節就必須有「水資源管理」，指標章節就必須有「用水強度」。若發現斷裂，請自動補足相關敘述。

        3. **合規性與專業語氣 (Compliance & Tone)**：
           - 語氣必須高度專業、客觀、權威 (Authoritative)。
           - 符合台灣金管會「上市公司編製與申報永續報告書作業辦法」及 TCFD 框架要求。
           - 使用精確的 ESG 術語 (e.g., "實體風險", "轉型風險", "氣候韌性", "財務重大性").

        4. **格式優化**：
           - 保持 HTML 格式。
           - 確保表格樣式統一。
           - 重點數據或結論請適當使用 **粗體** 強調。

        **輸出要求：**
        - 直接輸出優化後的完整 HTML 報告內容。
        - 不要包含任何解釋性文字 (如 "這是優化後的報告...")。
        - 保持原有的章節結構 (1. 治理, 2. 策略...) 但內容要顯著升級。

        請開始優化：
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            });
            return result.response.candidates?.[0]?.content?.parts?.[0]?.text || draftHtml;
        } catch (e) {
            console.error("Report Refiner Error", e);
            return draftHtml; // Fallback to original draft on error
        }
    }
}



export class FinancialImpactAgent extends BaseAgent {
    async estimateImpact(
        riskItem: string,
        affectedAssets: RiskAssetMapping,
        profile: CompanyProfile
    ): Promise<AgentResponse<FinancialEffect[]>> {
        const prompt = `
        You are a Financial Analyst specializing in Climate Risk Quantification (IFRS S2).
        
        **Client Profile:**
        - Industry: ${profile.industry}
        - Revenue: ${profile.revenue}
        
        **Risk Scenario:**
        - Risk Item: "${riskItem}"
        - Affected Assets: 
          - Products: ${affectedAssets.productLines.join(', ')}
          - Facilities: ${affectedAssets.facilities.join(', ')}
          - Suppliers: ${affectedAssets.suppliers.join(', ')}
        
        **Task:**
        Estimate the potential **Financial Effects** of this risk on the company's financial statements.
        Provide a realistic **range** based on industry benchmarks.
        
        **Output JSON:**
        {
            "effects": [
                {
                    "category": "Revenue | CashFlow | AssetValue | Liability | FinancingCost",
                    "amount": "Estimated range (e.g., 'NT$ 50M - 100M' or '3-5% of Annual Revenue')",
                    "timeHorizon": "Short | Medium | Long",
                    "description": "Explanation of calculation logic (e.g., 'Assumes 2 weeks of production stoppage at Taichung plant')",
                    "isCommitted": false
                }
            ],
            "consultant_message": "Briefly explain the financial logic to the CFO.",
            "follow_up_questions": ["Question to refine the estimate"]
        }
        Use Traditional Chinese.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { data: json.effects, message: json.consultant_message, suggestions: json.follow_up_questions };
        } catch (e) {
            console.error("FinancialImpactAgent Error", e);
            throw e;
        }
    }
}

export class ValueChainAgent extends BaseAgent {
    async analyzeValueChain(
        profile: CompanyProfile
    ): Promise<AgentResponse<ValueChainImpact[]>> {
        const prompt = `
        You are a Supply Chain Risk Analyst.
        
        **Client Profile:**
        - Industry: ${profile.industry}
        - Value Chain: ${(profile.valueChain || []).join(', ')}
        - Description: ${profile.description}
        
        **Task:**
        Identify key climate-related vulnerabilities across the **entire value chain** (Upstream, Operations, Downstream).
        Focus on Scope 3 dependencies.
        
        **Output JSON:**
        {
            "impacts": [
                {
                    "stage": "Upstream | DirectOperations | Downstream",
                    "affectedStakeholder": "Specific stakeholder (e.g., 'Tier 1 Chip Suppliers')",
                    "riskDescription": "Specific vulnerability (e.g., 'Drought in Taiwan impacting semiconductor supply')",
                    "concentrationRisk": true/false
                }
            ],
            "consultant_message": "Summary of value chain hotspots.",
            "follow_up_questions": ["Question about specific suppliers"]
        }
        Use Traditional Chinese.
        `;

        try {
            const result = await this.getModel().generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = this.cleanJson(result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
            const json = JSON.parse(text);
            return { data: json.impacts, message: json.consultant_message, suggestions: json.follow_up_questions };
        } catch (e) {
            console.error("ValueChainAgent Error", e);
            throw e;
        }
    }
}

// --- Main Service ---
export class TCFDAgentService {
    private apiKey: string;
    public scenarioAgent: ScenarioAgent;
    public governanceAgent: GovernanceAgent;
    public riskManagementAgent: RiskManagementAgent;
    public metricsAgent: MetricsAgent;
    public consultantAgent: ConsultantAgent;
    public riskAssetMappingAgent: RiskAssetMappingAgent;

    public reportRefinerAgent: ReportRefinerAgent;
    public financialImpactAgent: FinancialImpactAgent;
    public valueChainAgent: ValueChainAgent;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
        this.scenarioAgent = new ScenarioAgent(apiKey);
        this.governanceAgent = new GovernanceAgent(apiKey);
        this.riskManagementAgent = new RiskManagementAgent(apiKey);
        this.metricsAgent = new MetricsAgent(apiKey);
        this.consultantAgent = new ConsultantAgent(apiKey);
        this.riskAssetMappingAgent = new RiskAssetMappingAgent(apiKey);

        this.reportRefinerAgent = new ReportRefinerAgent(apiKey);
        this.financialImpactAgent = new FinancialImpactAgent(apiKey);
        this.valueChainAgent = new ValueChainAgent(apiKey);
    }
}

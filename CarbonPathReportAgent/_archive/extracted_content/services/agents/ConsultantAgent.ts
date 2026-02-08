import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';

export class ConsultantAgent extends BaseAgent {
    /**
     * Handles conversational interactions with the user.
     */
    public async chat(
        message: string,
        profile: any,
        history: { role: string, content: string }[],
        currentStep: number,
        contextData: any
    ): Promise<{ reply: string, extractedInfo?: any }> {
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
            4. **Suggest Topics:** At the end of your response, suggest 1-2 relevant follow-up topics or questions to deepen the user's understanding.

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
            const model = this.getModel();
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const text = result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
            const cleanJson = this.cleanJsonOutput(text);
            const json = JSON.parse(cleanJson);
            return { reply: json.reply, extractedInfo: json.extractedInfo };
        } catch (error: any) {
            console.error('ConsultantAgent chat failed:', error);
            return { reply: "抱歉，我目前無法處理您的請求，請稍後再試。", extractedInfo: {} };
        }
    }

    /**
     * Provides specific contextual help for a UI element or section.
     */
    public async provideContextualHelp(
        step: number,
        fieldOrSection: string,
        currentValue: any,
        profile: any
    ): Promise<AgentResponse<string>> {
        const prompt = `
            You are a helpful TCFD Consultant.
            The user is currently at Step ${step}.
            They are looking at the field/section: "${fieldOrSection}".
            Current Value: "${currentValue || '(Empty)'}"
            Company Industry: "${profile.industry || 'General'}"

            **Task:**
            Provide a short, helpful explanation (Tooltip style) for this field.
            1. Explain **what** this field is for (TCFD context).
            2. Give a concrete **example** relevant to the "${profile.industry}" industry.
            3. Keep it under 150 words.

            **Output:**
            Return ONLY the explanation text in Traditional Chinese. Do not use JSON.
        `;

        try {
            const model = this.getModel();
            const result = await model.generateContent(prompt);
            const text = result.response.text();
            return {
                success: true,
                data: text.trim()
            };
        } catch (error: any) {
            console.error('ConsultantAgent help failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

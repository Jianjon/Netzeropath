import { BaseAgent } from './BaseAgent';
import { RiskDetectiveAgent } from './RiskDetectiveAgent';
import { ComplianceOfficerAgent } from './ComplianceOfficerAgent';
import { ContentEditorAgent } from './ContentEditorAgent';
import { ConsultantAgent } from './ConsultantAgent';
import { FinancialAnalystAgent } from './FinancialAnalystAgent';
import { AgentResponse } from './types';
import { AgentRole } from '../../components/AgentCouncil/types';

export interface ReportContext {
    profile: any;
    currentStep: number;
    stepData: any; // Data relevant to the current step
}

export interface ChatResponse {
    message: string;
    agentId: AgentRole;
    actions?: {
        label: string;
        type: string;
        payload: any;
    }[];
}

export class TCFDReportOrchestrator extends BaseAgent {
    public riskDetective: RiskDetectiveAgent;
    public complianceOfficer: ComplianceOfficerAgent;
    public contentEditor: ContentEditorAgent;
    public consultant: ConsultantAgent;
    public financialAnalyst: FinancialAnalystAgent;

    private context: ReportContext;

    constructor(apiKey: string, initialContext: ReportContext) {
        super(apiKey);
        this.riskDetective = new RiskDetectiveAgent(apiKey);
        this.complianceOfficer = new ComplianceOfficerAgent(apiKey);
        this.contentEditor = new ContentEditorAgent(apiKey);
        this.consultant = new ConsultantAgent(apiKey);
        this.financialAnalyst = new FinancialAnalystAgent(apiKey);
        this.context = initialContext;
    }

    public updateContext(newContext: Partial<ReportContext>) {
        this.context = { ...this.context, ...newContext };
    }

    public async chat(userMessage: string): Promise<AgentResponse<ChatResponse>> {
        // ... (intent classification)
        let targetAgent: AgentRole = 'coordinator';

        if (userMessage.includes('風險') || userMessage.includes('氣候') || userMessage.includes('災害')) {
            targetAgent = 'risk_detective';
        } else if (userMessage.includes('法規') || userMessage.includes('合規') || userMessage.includes('檢查') || userMessage.includes('標準')) {
            targetAgent = 'compliance_officer';
        } else if (userMessage.includes('潤飾') || userMessage.includes('改寫') || userMessage.includes('建議')) {
            targetAgent = 'editor';
        } else if (userMessage.includes('財務') || userMessage.includes('成本') || userMessage.includes('營收') || userMessage.includes('ROI') || userMessage.includes('折現率')) {
            targetAgent = 'financial_analyst';
        }

        try {
            let responseContent = '';
            let actions: any[] = [];

            switch (targetAgent) {
                case 'risk_detective':
                    // ... (risk detective logic)
                    if (userMessage.includes('有哪些風險') || userMessage.includes('分析')) {
                        const analysis = await this.riskDetective.analyzeIndustryRisks(
                            this.context.profile.industry || 'General',
                            this.context.profile.description,
                            this.context.profile.regions?.join(', ')
                        );
                        if (analysis.success && analysis.data) {
                            responseContent = `根據貴公司所在的 ${this.context.profile.industry} 產業，我偵測到以下主要風險：\n\n` +
                                analysis.data.risks.map(r => `• **${r.risk}** (${r.category}): ${r.description}`).join('\n');
                        } else {
                            responseContent = "抱歉，我目前無法分析風險。請確認您的公司資料是否完整。";
                        }
                    } else {
                        responseContent = await this.generateAgentChatResponse('Risk Detective', userMessage);
                    }
                    break;

                case 'compliance_officer':
                    responseContent = await this.generateAgentChatResponse('Compliance Officer', userMessage);
                    break;

                case 'editor':
                    if (userMessage.includes('潤飾這段')) {
                        responseContent = "請提供您想要潤飾的文字內容。";
                    } else {
                        responseContent = await this.generateAgentChatResponse('Content Editor', userMessage);
                    }
                    break;

                case 'financial_analyst':
                    const financialResponse = await this.financialAnalyst.analyzeFinancialQuery(userMessage, {
                        industry: this.context.profile.industry,
                        region: this.context.profile.regions?.join(', '),
                        currentStep: this.context.currentStep
                    });
                    responseContent = financialResponse.data || "抱歉，我無法回答此財務問題。";
                    break;

                case 'coordinator':
                default:
                    // Use ConsultantAgent for general coordination
                    const consultantResponse = await this.consultant.chat(
                        userMessage,
                        this.context.profile,
                        [], // TODO: Pass history if available
                        this.context.currentStep,
                        this.context.stepData
                    );
                    responseContent = consultantResponse.reply;
                    break;
            }

            return {
                success: true,
                data: {
                    message: responseContent,
                    agentId: targetAgent,
                    actions
                }
            };

        } catch (error: any) {
            console.error('Orchestrator chat failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Helper to generate a persona-based chat response using the LLM.
     */
    private async generateAgentChatResponse(persona: string, userMessage: string): Promise<string> {
        const prompt = `
            You are the ${persona} in a TCFD Report Agent Council.
            
            Current Context:
            - Step: ${this.context.currentStep}
            - Industry: ${this.context.profile.industry}

            User Message: "${userMessage}"

            Respond helpfuly and professionally in Traditional Chinese (Taiwan).
            Keep it concise (under 100 words).
        `;

        const model = this.getModel();
        const result = await model.generateContent(prompt);
        return result.response.text();
    }
}

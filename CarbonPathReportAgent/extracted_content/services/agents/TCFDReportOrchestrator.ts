import { BaseAgent } from './BaseAgent';
import { AgentResponse } from './types';
import { TCFDCoreAgent, TCFDConsultantAgent } from '../TCFDAgentService';

export interface ReportContext {
    profile: any;
    currentStep: number;
    stepData: any;
}

export interface ChatResponse {
    message: string;
    agentId: string;
    actions: any[];
}

export class TCFDReportOrchestrator extends BaseAgent {
    public consultant: TCFDConsultantAgent;
    public core: TCFDCoreAgent;
    private context: ReportContext;

    constructor(apiKey: string, initialContext: ReportContext) {
        super(apiKey);
        this.consultant = new TCFDConsultantAgent(apiKey);
        this.core = new TCFDCoreAgent(apiKey);
        this.context = initialContext;
    }

    public updateContext(newContext: Partial<ReportContext>) {
        this.context = { ...this.context, ...newContext };
    }

    public async chat(userMessage: string): Promise<AgentResponse<ChatResponse>> {
        try {
            // Delegate all chat to the Consultant Agent
            const response = await this.consultant.chat(
                userMessage,
                this.context.profile,
                [], // History not passed yet, can be added later
                this.context.currentStep,
                this.context.stepData
            );

            return {
                success: true,
                data: {
                    message: response.reply,
                    agentId: 'coordinator', // Unified agent role
                    actions: [] // Actions can be added if needed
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
}

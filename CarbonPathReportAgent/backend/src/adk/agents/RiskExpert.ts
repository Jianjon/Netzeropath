import { BaseAgent } from '../core/BaseAgent';
import { AgentMessage } from '../core/types';

export class RiskExpert extends BaseAgent {
    constructor() {
        super(
            'RiskExpert',
            'Risk Analyst',
            'Identifies climate risks based on industry',
            'You are a cautious and thorough risk expert.'
        );
    }

    async onMessage(message: AgentMessage): Promise<AgentMessage | void> {
        if (message.type === 'ACTION' && message.content.task === 'Identify risks') {
            const industry = message.content.industry;
            this.log(`Analyzing risks for ${industry}...`);

            // Mock logic - in real life, this would call LLM
            let risks = ['General Climate Risk'];
            if (industry === 'Semiconductor Manufacturing') {
                risks = ['Water Shortage', 'Power Instability', 'Supply Chain Disruption'];
            }

            return this.createMessage(message.from, 'INFORM', {
                industry,
                risks
            }, message);
        }
    }
}

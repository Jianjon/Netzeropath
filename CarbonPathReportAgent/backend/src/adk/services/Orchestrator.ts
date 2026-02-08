import { IAgent, AgentMessage, AgentContext } from '../core/types';
import { EventEmitter } from 'events';

export class Orchestrator extends EventEmitter {
    private agents: Map<string, IAgent> = new Map();
    private messageLog: AgentMessage[] = [];

    constructor() {
        super();
    }

    async registerAgent(agent: IAgent) {
        if (this.agents.has(agent.id)) {
            throw new Error(`Agent ${agent.id} already registered`);
        }

        const context: AgentContext = {
            orchestrator: this,
            logger: (msg) => console.log(`[ORCHESTRATOR] ${msg}`)
        };

        await agent.onRegister(context);
        this.agents.set(agent.id, agent);
        this.agents.set(agent.name, agent); // Allow lookup by name for convenience
        console.log(`Agent registered: ${agent.name} (${agent.role})`);
    }

    getAgent(idOrName: string): IAgent | undefined {
        return this.agents.get(idOrName);
    }

    async sendMessage(message: AgentMessage) {
        this.messageLog.push(message);
        this.emit('message', message);

        if (message.to === 'ALL') {
            // Broadcast
            for (const agent of this.agents.values()) {
                if (agent.id !== message.from) {
                    this.routeMessageToAgent(agent, message);
                }
            }
        } else {
            // Direct
            const target = this.agents.get(message.to);
            if (target) {
                this.routeMessageToAgent(target, message);
            } else {
                console.warn(`Target agent not found: ${message.to}`);
            }
        }
    }

    private async routeMessageToAgent(agent: IAgent, message: AgentMessage) {
        try {
            // console.log(`[ORCHESTRATOR] Routing message ${message.id} to ${agent.name}`);
            const response = await agent.onMessage(message);
            if (response) {
                console.log(`[ORCHESTRATOR] Agent ${agent.name} replied with ${response.type} to ${response.to}`);
                await this.sendMessage(response);
            } else {
                // console.log(`[ORCHESTRATOR] Agent ${agent.name} did not reply`);
            }
        } catch (error) {
            console.error(`Error in agent ${agent.name}:`, error);
        }
    }

    public getHistory(): AgentMessage[] {
        return this.messageLog;
    }
}

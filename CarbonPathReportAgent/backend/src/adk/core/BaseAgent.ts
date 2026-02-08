import { IAgent, AgentMessage, AgentContext, Tool, MessageType } from './types';
import { v4 as uuidv4 } from 'uuid';
import { LLMService } from '../services/LLMService';

export abstract class BaseAgent implements IAgent {
    id: string;
    name: string;
    role: string;
    description: string;
    manifesto: string;
    tools: Tool[] = [];
    protected llmService: LLMService;

    protected context: AgentContext | null = null;

    constructor(name: string, role: string, description: string, manifesto: string) {
        this.id = uuidv4();
        this.name = name;
        this.role = role;
        this.description = description;
        this.manifesto = manifesto;
        this.llmService = new LLMService(); // Use env variable
    }

    async onRegister(context: AgentContext): Promise<void> {
        this.context = context;
        this.log(`Registered as ${this.role}`);
    }

    abstract onMessage(message: AgentMessage): Promise<AgentMessage | void>;

    protected log(msg: string) {
        if (this.context) {
            this.context.logger(`[${this.name}] ${msg}`);
        } else {
            console.log(`[${this.name}] ${msg}`);
        }
    }

    protected createMessage(to: string, type: 'QUERY' | 'ACTION' | 'INFORM', content: any, replyTo?: AgentMessage): AgentMessage {
        return {
            id: uuidv4(),
            type,
            from: this.name,
            to,
            content,
            timestamp: Date.now(),
            context: replyTo?.context
        };
    }
}

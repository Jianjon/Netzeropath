
export type MessageType = 
  | 'QUERY'       // Asking for information
  | 'ACTION'      // Requesting an action be performed
  | 'INFORM'      // Sharing information (proactive)
  | 'BROADCAST'   // Announcement to all
  | 'SYSTEM';     // System-level events

export interface AgentMessage {
  id: string;
  type: MessageType;
  from: string; // Agent ID
  to: string | 'ALL'; // Agent ID or Broadcast
  content: any; // The payload
  context?: {
    taskId?: string;
    threadId?: string;
    priority?: 'LOW' | 'NORMAL' | 'HIGH';
  };
  timestamp: number;
}

export interface AgentContext {
  orchestrator: any; // Type defined later to avoid circular dependency
  logger: (msg: string) => void;
}

export interface Tool {
  name: string;
  description: string;
  execute: (args: any) => Promise<any>;
}

export interface IAgent {
  id: string;
  name: string;
  role: string;
  description: string;
  manifesto: string;
  tools: Tool[];
  
  onRegister(context: AgentContext): Promise<void>;
  onMessage(message: AgentMessage): Promise<AgentMessage | void>;
}

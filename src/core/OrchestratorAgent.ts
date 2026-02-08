/**
 * Orchestrator Agent
 * 
 * Central coordinator for all module agents.
 * Manages agent lifecycle, inter-agent communication,
 * and workflow execution.
 */

import { v4 as uuidv4 } from 'uuid';
import type {
    AgentRole,
    AgentContext,
    AgentResponse,
    A2AMessage,
    A2AContextPass,
    A2UIMessage,
    ModuleId,
    ModuleProgress,
} from '@/types';
import { BaseAgent, StreamCallback } from './BaseAgent';

export interface RegisteredAgent {
    agent: BaseAgent;
    moduleId: ModuleId;
    isActive: boolean;
}

export interface WorkflowStep {
    agentRole: AgentRole;
    action: string;
    inputFrom?: AgentRole[];
    outputTo?: AgentRole[];
}

export class OrchestratorAgent {
    private agents: Map<AgentRole, RegisteredAgent> = new Map();
    private _activeWorkflow: WorkflowStep[] = [];
    private workflowContext: Map<AgentRole, Record<string, unknown>> = new Map();
    private streamCallback?: StreamCallback;
    private _apiKey: string;

    constructor(apiKey: string) {
        this._apiKey = apiKey;
    }

    /**
     * Get current active workflow
     */
    get activeWorkflow(): WorkflowStep[] {
        return this._activeWorkflow;
    }

    /**
     * Get API key (for agent creation)
     */
    get apiKey(): string {
        return this._apiKey;
    }

    /**
     * Set callback for streaming UI messages
     */
    setStreamCallback(callback: StreamCallback): void {
        this.streamCallback = callback;
        // Propagate to all registered agents
        this.agents.forEach(({ agent }) => {
            agent.setStreamCallback(callback);
        });
    }

    /**
     * Register an agent with the orchestrator
     */
    registerAgent(agent: BaseAgent, moduleId: ModuleId): void {
        const info = agent.getInfo();
        this.agents.set(info.role, {
            agent,
            moduleId,
            isActive: true,
        });

        if (this.streamCallback) {
            agent.setStreamCallback(this.streamCallback);
        }
    }

    /**
     * Unregister an agent
     */
    unregisterAgent(role: AgentRole): void {
        this.agents.delete(role);
    }

    /**
     * Get a registered agent
     */
    getAgent(role: AgentRole): BaseAgent | undefined {
        return this.agents.get(role)?.agent;
    }

    /**
     * Execute a single agent task
     */
    async executeAgentTask(
        role: AgentRole,
        userMessage: string,
        context: AgentContext
    ): Promise<AgentResponse> {
        const registered = this.agents.get(role);
        if (!registered) {
            return {
                success: false,
                content: '',
                error: `Agent ${role} not found`,
            };
        }

        // Inject previous workflow context
        const enhancedContext: AgentContext = {
            ...context,
            previousOutputs: {
                ...context.previousOutputs,
                ...Object.fromEntries(this.workflowContext),
            },
        };

        const response = await registered.agent.process(userMessage, enhancedContext);

        // Store output for downstream agents
        if (response.success && response.structuredData) {
            this.workflowContext.set(role, response.structuredData);
        }

        return response;
    }

    /**
     * Execute a multi-agent workflow
     */
    async executeWorkflow(
        steps: WorkflowStep[],
        initialContext: AgentContext,
        onStepComplete?: (step: WorkflowStep, response: AgentResponse) => void
    ): Promise<Map<AgentRole, AgentResponse>> {
        this._activeWorkflow = steps;
        this.workflowContext.clear();

        const results = new Map<AgentRole, AgentResponse>();

        for (const step of steps) {
            // Gather inputs from upstream agents
            const upstreamOutputs: Record<string, unknown> = {};
            if (step.inputFrom) {
                for (const upstreamRole of step.inputFrom) {
                    const upstreamResult = results.get(upstreamRole);
                    if (upstreamResult?.structuredData) {
                        upstreamOutputs[upstreamRole] = upstreamResult.structuredData;
                    }
                }
            }

            // Build context for this step
            const stepContext: AgentContext = {
                ...initialContext,
                previousOutputs: {
                    ...initialContext.previousOutputs,
                    ...upstreamOutputs,
                },
            };

            // Execute the step
            this.sendUIMessage('thinking', {
                text: `正在執行: ${step.action}`,
            });

            const response = await this.executeAgentTask(
                step.agentRole,
                step.action,
                stepContext
            );

            results.set(step.agentRole, response);

            if (onStepComplete) {
                onStepComplete(step, response);
            }

            // If step failed, stop workflow
            if (!response.success) {
                this.sendUIMessage('error', {
                    error: `Workflow stopped at ${step.agentRole}: ${response.error}`,
                });
                break;
            }
        }

        return results;
    }

    /**
     * Pass context between modules (A2A Context Pass)
     */
    async passContext(contextPass: A2AContextPass): Promise<boolean> {
        const sourceModule = contextPass.sourceModule as ModuleId;
        const targetModule = contextPass.targetModule as ModuleId;

        // Find agents for both modules
        let sourceAgent: RegisteredAgent | undefined;
        let targetAgent: RegisteredAgent | undefined;

        this.agents.forEach((registered, _role) => {
            if (registered.moduleId === sourceModule) {
                sourceAgent = registered;
            }
            if (registered.moduleId === targetModule) {
                targetAgent = registered;
            }
        });

        if (!sourceAgent || !targetAgent) {
            console.error('Source or target agent not found for context pass');
            return false;
        }

        // Create A2A message
        const message: A2AMessage = {
            id: uuidv4(),
            fromAgent: sourceAgent.agent.getInfo().role,
            toAgent: targetAgent.agent.getInfo().role,
            messageType: 'context-pass',
            payload: {
                dataType: contextPass.dataType,
                data: contextPass.data,
            },
            timestamp: new Date(),
        };

        // Send to target agent
        await targetAgent.agent.receiveA2AMessage(message);

        return true;
    }

    /**
     * Get module progress based on agent activity
     */
    getModuleProgress(moduleId: ModuleId): ModuleProgress | null {
        const moduleAgents = Array.from(this.agents.values())
            .filter(reg => reg.moduleId === moduleId);

        if (moduleAgents.length === 0) return null;

        // Calculate progress based on workflow context
        const moduleData = Object.fromEntries(
            Array.from(this.workflowContext.entries())
                .filter(([role]) => {
                    const reg = this.agents.get(role);
                    return reg?.moduleId === moduleId;
                })
        );

        return {
            moduleId,
            currentStep: 0, // Would be calculated from actual step tracking
            totalSteps: moduleAgents.length,
            completedSteps: Object.keys(moduleData),
            data: moduleData,
            lastUpdated: new Date(),
        };
    }

    /**
     * Clear workflow state
     */
    clearWorkflow(): void {
        this._activeWorkflow = [];
        this.workflowContext.clear();
    }

    /**
     * Send UI message via stream callback
     */
    private sendUIMessage(type: A2UIMessage['type'], payload: A2UIMessage['payload']): void {
        if (this.streamCallback) {
            this.streamCallback({
                type,
                agentId: 'orchestrator',
                payload,
                timestamp: new Date(),
            });
        }
    }
}

export default OrchestratorAgent;

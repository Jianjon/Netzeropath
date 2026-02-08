/**
 * Base Agent Interface
 * 
 * All agents in the platform extend this base class.
 * Provides common functionality for AI interaction, context management,
 * and inter-agent communication.
 */

import { GoogleGenerativeAI, GenerativeModel, Content } from '@google/generative-ai';
import type {
    AgentRole,
    AgentContext,
    AgentResponse,
    A2AMessage,
    A2UIMessage,
    A2UIMessageType
} from '@/types';
import { v4 as uuidv4 } from 'uuid';

export interface AgentConfig {
    role: AgentRole;
    name: string;
    description: string;
    systemPrompt: string;
    temperature?: number;
    maxTokens?: number;
}

export type StreamCallback = (message: A2UIMessage) => void;

import { geminiService } from '@/services/GeminiService';

export abstract class BaseAgent {
    protected role: AgentRole;
    protected name: string;
    protected description: string;
    protected systemPrompt: string;
    protected model: GenerativeModel;
    protected chatHistory: Content[] = [];
    protected streamCallback?: StreamCallback;

    constructor(config: AgentConfig, apiKey: string) {
        this.role = config.role;
        this.name = config.name;
        this.description = config.description;
        this.systemPrompt = config.systemPrompt;

        // Initialize the shared service to support agents using it
        if (!geminiService.isInitialized()) {
            geminiService.initialize(apiKey);
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        this.model = genAI.getGenerativeModel({
            model: 'gemini-2.0-flash-exp',
            generationConfig: {
                temperature: config.temperature ?? 0.7,
                maxOutputTokens: config.maxTokens ?? 8192,
            },
        });
    }

    /**
     * Set callback for streaming A2UI messages
     */
    setStreamCallback(callback: StreamCallback): void {
        this.streamCallback = callback;
    }

    /**
     * Send A2UI message to the frontend
     */
    protected sendUIMessage(type: A2UIMessageType, payload: A2UIMessage['payload']): void {
        if (this.streamCallback) {
            this.streamCallback({
                type,
                agentId: this.role,
                payload,
                timestamp: new Date(),
            });
        }
    }

    /**
     * Process user input and generate response
     */
    async process(
        userMessage: string,
        context: AgentContext
    ): Promise<AgentResponse> {
        try {
            // Notify UI that agent is thinking
            this.sendUIMessage('thinking', { text: `${this.name} 正在思考...` });

            // Build the prompt with context
            const enhancedPrompt = this.buildPrompt(userMessage, context);

            // Add user message to history
            this.chatHistory.push({
                role: 'user',
                parts: [{ text: enhancedPrompt }],
            });

            // Generate response
            this.sendUIMessage('progress', { progress: 30, text: '分析中...' });

            const result = await this.model.generateContent({
                contents: [
                    { role: 'user', parts: [{ text: this.systemPrompt }] },
                    ...this.chatHistory,
                ],
            });

            const response = result.response;
            const text = response.text();

            // Add assistant response to history
            this.chatHistory.push({
                role: 'model',
                parts: [{ text }],
            });

            // Process response
            this.sendUIMessage('progress', { progress: 80, text: '生成內容...' });
            const processedResponse = await this.processResponse(text, context);

            // Notify completion
            this.sendUIMessage('complete', { text: '完成' });

            return {
                success: true,
                content: processedResponse.content,
                structuredData: processedResponse.structuredData,
                nextActions: processedResponse.nextActions,
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            this.sendUIMessage('error', { error: errorMessage });
            return {
                success: false,
                content: '',
                error: errorMessage,
            };
        }
    }

    /**
     * Build enhanced prompt with context
     */
    protected buildPrompt(userMessage: string, context: AgentContext): string {
        const contextStr = Object.keys(context.previousOutputs).length > 0
            ? `\n\n前置模組輸出:\n${JSON.stringify(context.previousOutputs, null, 2)}`
            : '';

        const userInputStr = Object.keys(context.userInputs).length > 0
            ? `\n\n用戶已輸入資料:\n${JSON.stringify(context.userInputs, null, 2)}`
            : '';

        return `${userMessage}${contextStr}${userInputStr}`;
    }

    /**
     * Process and structure the AI response
     * Override in subclasses for specific parsing logic
     */
    protected async processResponse(
        rawResponse: string,
        _context: AgentContext
    ): Promise<AgentResponse> {
        return {
            success: true,
            content: rawResponse,
        };
    }

    /**
     * Receive message from another agent (A2A)
     */
    async receiveA2AMessage(message: A2AMessage): Promise<A2AMessage> {
        // Process inter-agent message
        const response = await this.handleA2AMessage(message);

        return {
            id: uuidv4(),
            fromAgent: this.role,
            toAgent: message.fromAgent,
            messageType: 'response',
            payload: response,
            timestamp: new Date(),
        };
    }

    /**
     * Handle A2A message - override in subclasses
     */
    protected async handleA2AMessage(
        message: A2AMessage
    ): Promise<Record<string, unknown>> {
        return { received: true, originalMessage: message.id };
    }

    /**
     * Clear chat history
     */
    clearHistory(): void {
        this.chatHistory = [];
    }

    /**
     * Get agent info
     */
    getInfo(): Pick<AgentConfig, 'role' | 'name' | 'description'> {
        return {
            role: this.role,
            name: this.name,
            description: this.description,
        };
    }
}

export default BaseAgent;

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// ===== Message Types =====
export interface AssistantMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    metadata?: {
        stepId?: number;
        agentName?: string;
        isEducational?: boolean;
    };
}

// ===== Context Interface =====
interface AIAssistantContextValue {
    messages: AssistantMessage[];
    isOpen: boolean;
    isLoading: boolean;
    setIsOpen: (isOpen: boolean) => void;
    toggleOpen: () => void;
    addMessage: (content: string, role: 'user' | 'assistant', metadata?: AssistantMessage['metadata']) => void;
    addUserMessage: (content: string) => void;
    addAssistantMessage: (content: string, metadata?: AssistantMessage['metadata']) => void;
    clearMessages: () => void;
    setIsLoading: (isLoading: boolean) => void;
}

const AIAssistantContext = createContext<AIAssistantContextValue | undefined>(undefined);

// ===== Provider Props =====
interface AIAssistantProviderProps {
    children: ReactNode;
    initialMessages?: AssistantMessage[];
}

// ===== Provider =====
export const AIAssistantProvider: React.FC<AIAssistantProviderProps> = ({
    children,
    initialMessages = [],
}) => {
    const [messages, setMessages] = useState<AssistantMessage[]>(
        initialMessages.length > 0
            ? initialMessages
            : [
                {
                    id: 'welcome',
                    role: 'assistant',
                    content: '您好！我是您的 AI 顧問助理。我可以幫助您理解每個步驟的重要性，並提供專業建議。有任何問題都可以問我！',
                    timestamp: new Date(),
                },
            ]
    );
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const toggleOpen = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    const addMessage = useCallback(
        (content: string, role: 'user' | 'assistant', metadata?: AssistantMessage['metadata']) => {
            const newMessage: AssistantMessage = {
                id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                role,
                content,
                timestamp: new Date(),
                metadata,
            };
            setMessages((prev) => [...prev, newMessage]);
        },
        []
    );

    const addUserMessage = useCallback(
        (content: string) => {
            addMessage(content, 'user');
        },
        [addMessage]
    );

    const addAssistantMessage = useCallback(
        (content: string, metadata?: AssistantMessage['metadata']) => {
            addMessage(content, 'assistant', metadata);
        },
        [addMessage]
    );

    const clearMessages = useCallback(() => {
        setMessages([]);
    }, []);

    return (
        <AIAssistantContext.Provider
            value={{
                messages,
                isOpen,
                isLoading,
                setIsOpen,
                toggleOpen,
                addMessage,
                addUserMessage,
                addAssistantMessage,
                clearMessages,
                setIsLoading,
            }}
        >
            {children}
        </AIAssistantContext.Provider>
    );
};

// ===== Hook =====
export const useAIAssistant = (): AIAssistantContextValue => {
    const context = useContext(AIAssistantContext);
    if (!context) {
        throw new Error('useAIAssistant must be used within an AIAssistantProvider');
    }
    return context;
};

export default AIAssistantContext;

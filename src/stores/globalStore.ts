/**
 * Zustand Store - Global State Management
 * 
 * Manages global application state including user session,
 * theme preferences, and AI assistant state.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// ============================================================================
// Types
// ============================================================================

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: Date;
    attachments?: {
        type: 'suggestion' | 'data-table' | 'chart';
        content: unknown;
    }[];
}

export interface GlobalState {
    // Session
    session: {
        isLoggedIn: boolean;
        userId?: string;
        language: 'zh-TW' | 'en';
    };

    // Theme
    theme: 'light' | 'dark' | 'system';

    // AI Assistant
    aiAssistant: {
        isOpen: boolean;
        messages: ChatMessage[];
        isLoading: boolean;
    };

    // Current Project
    currentProjectId: string | null;
}

export interface GlobalActions {
    // Session
    setLanguage: (language: 'zh-TW' | 'en') => void;

    // Theme
    setTheme: (theme: 'light' | 'dark' | 'system') => void;

    // AI Assistant
    toggleAIAssistant: () => void;
    openAIAssistant: () => void;
    closeAIAssistant: () => void;
    addAIMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
    clearAIMessages: () => void;
    setAILoading: (loading: boolean) => void;

    // Project
    setCurrentProject: (projectId: string | null) => void;
}

// ============================================================================
// Store
// ============================================================================

export const useGlobalStore = create<GlobalState & GlobalActions>()(
    persist(
        immer((set) => ({
            // Initial State
            session: {
                isLoggedIn: false,
                language: 'zh-TW',
            },
            theme: 'system',
            aiAssistant: {
                isOpen: false,
                messages: [],
                isLoading: false,
            },
            currentProjectId: null,

            // Actions
            setLanguage: (language) =>
                set((state) => {
                    state.session.language = language;
                }),

            setTheme: (theme) =>
                set((state) => {
                    state.theme = theme;
                }),

            toggleAIAssistant: () =>
                set((state) => {
                    state.aiAssistant.isOpen = !state.aiAssistant.isOpen;
                }),

            openAIAssistant: () =>
                set((state) => {
                    state.aiAssistant.isOpen = true;
                }),

            closeAIAssistant: () =>
                set((state) => {
                    state.aiAssistant.isOpen = false;
                }),

            addAIMessage: (message) =>
                set((state) => {
                    state.aiAssistant.messages.push({
                        ...message,
                        id: crypto.randomUUID(),
                        timestamp: new Date(),
                    });
                }),

            clearAIMessages: () =>
                set((state) => {
                    state.aiAssistant.messages = [];
                }),

            setAILoading: (loading) =>
                set((state) => {
                    state.aiAssistant.isLoading = loading;
                }),

            setCurrentProject: (projectId) =>
                set((state) => {
                    state.currentProjectId = projectId;
                }),
        })),
        {
            name: 'netzeropath-global',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                session: state.session,
                theme: state.theme,
                currentProjectId: state.currentProjectId,
                // Don't persist AI messages
            }),
        }
    )
);

export default useGlobalStore;

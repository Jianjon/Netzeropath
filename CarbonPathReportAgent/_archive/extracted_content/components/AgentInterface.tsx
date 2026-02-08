import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Conversation message type
interface ConversationMessage {
    id: string;
    module: 'tcfd' | 'ifrs-s2' | 'esg-report' | 'sasb' | 'sbti' | 'carbon-mgmt';
    step?: number;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AgentInterfaceProps {
    currentModule: 'tcfd' | 'ifrs-s2' | 'esg-report' | 'sasb' | 'sbti' | 'carbon-mgmt';
    currentStep?: number;
    contextData?: any;
    onSuggestionApply?: (suggestion: any) => void;
}

const CONVERSATION_HISTORY_KEY = 'carbonpath_conversation_history';
const MAX_HISTORY_LENGTH = 50;

export const AgentInterface: React.FC<AgentInterfaceProps> = ({
    currentModule,
    currentStep,
    contextData,
    onSuggestionApply
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ConversationMessage[]>([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || '';

    // Load conversation history from localStorage
    useEffect(() => {
        const stored = localStorage.getItem(CONVERSATION_HISTORY_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setMessages(parsed.map((m: any) => ({
                    ...m,
                    timestamp: new Date(m.timestamp)
                })));
            } catch (e) {
                console.error('Failed to load conversation history:', e);
            }
        }
    }, []);

    // Save conversation history to localStorage
    useEffect(() => {
        if (messages.length > 0) {
            const toSave = messages.slice(-MAX_HISTORY_LENGTH);
            localStorage.setItem(CONVERSATION_HISTORY_KEY, JSON.stringify(toSave));
        }
    }, [messages]);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!inputText.trim() || !apiKey) return;

        const userMessage: ConversationMessage = {
            id: Date.now().toString(),
            module: currentModule,
            step: currentStep,
            role: 'user',
            content: inputText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsLoading(true);

        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

            // Build context-aware prompt
            const moduleNames = {
                'tcfd': 'TCFD 氣候揭露模擬器',
                'ifrs-s2': 'IFRS S2 財務量化模擬器',
                'esg-report': 'ESG 永續報告書',
                'sasb': 'SASB 永續會計準則',
                'sbti': 'SBTi 科學基礎減量目標',
                'carbon-mgmt': '碳管理與盤查'
            };

            const recentHistory = messages.slice(-10).map(m =>
                `${m.role === 'user' ? '用戶' : '顧問'} [${moduleNames[m.module]}${m.step ? ` Step ${m.step}` : ''}]: ${m.content}`
            ).join('\n');

            const systemPrompt = `你是 CarbonPath 的 AI 氣候顧問，專精於 TCFD、IFRS S2、ESG 報告等永續揭露標準。

當前模組：${moduleNames[currentModule]}
${currentStep ? `當前步驟：Step ${currentStep}` : ''}
${contextData ? `當前數據：${JSON.stringify(contextData, null, 2).substring(0, 500)}...` : ''}

對話歷史：
${recentHistory}

用戶問題：${inputText}

請以專業、友善的方式回答用戶問題。如果可以提供具體建議（如數值範圍、策略選項），請明確列出。
如果建議可以直接應用到系統中，請在回答最後加上 [可應用建議] 標記。`;

            const result = await model.generateContent(systemPrompt);
            const responseText = result.response.text();

            const assistantMessage: ConversationMessage = {
                id: (Date.now() + 1).toString(),
                module: currentModule,
                step: currentStep,
                role: 'assistant',
                content: responseText,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, assistantMessage]);

            // Check if response contains actionable suggestion
            if (responseText.includes('[可應用建議]') && onSuggestionApply) {
                // Extract suggestion (simplified - in real implementation, parse structured data)
                // onSuggestionApply({ type: 'suggestion', content: responseText });
            }

        } catch (error) {
            console.error('AI response error:', error);
            const errorMessage: ConversationMessage = {
                id: (Date.now() + 1).toString(),
                module: currentModule,
                step: currentStep,
                role: 'assistant',
                content: '抱歉，我遇到了一些問題。請稍後再試。',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const clearHistory = () => {
        if (confirm('確定要清除所有對話歷史嗎？')) {
            setMessages([]);
            localStorage.removeItem(CONVERSATION_HISTORY_KEY);
        }
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 group"
                title="AI 顧問"
            >
                {isOpen ? (
                    <i className="fa-solid fa-times text-2xl"></i>
                ) : (
                    <>
                        <i className="fa-solid fa-robot text-2xl"></i>
                        {messages.length > 0 && (
                            <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full text-xs flex items-center justify-center">
                                {messages.filter(m => m.role === 'assistant').length}
                            </span>
                        )}
                    </>
                )}
            </button>

            {/* Chat Panel */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200">
                    {/* Header */}
                    <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-lg flex items-center">
                                <i className="fa-solid fa-robot mr-2"></i>
                                AI 氣候顧問
                            </h3>
                            <p className="text-xs opacity-90">
                                {currentModule === 'tcfd' && 'TCFD 模擬器'}
                                {currentModule === 'ifrs-s2' && `IFRS S2 模擬器${currentStep ? ` - Step ${currentStep}` : ''}`}
                                {currentModule === 'esg-report' && 'ESG 報告書'}
                                {currentModule === 'sasb' && 'SASB 模擬器'}
                                {currentModule === 'sbti' && 'SBTi 模擬器'}
                                {currentModule === 'carbon-mgmt' && '碳管理'}
                            </p>
                        </div>
                        <button
                            onClick={clearHistory}
                            className="text-white hover:bg-white/20 rounded p-2 transition-colors"
                            title="清除歷史"
                        >
                            <i className="fa-solid fa-trash text-sm"></i>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 mt-8">
                                <i className="fa-solid fa-comments text-4xl mb-3 opacity-50"></i>
                                <p className="text-sm">開始與 AI 顧問對話</p>
                                <p className="text-xs mt-2">我可以幫您解答 TCFD、IFRS S2 等永續揭露相關問題</p>
                            </div>
                        )}

                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                                    <div className={`rounded-lg p-3 ${msg.role === 'user'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white border border-gray-200 text-gray-800'
                                        }`}>
                                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1 px-2">
                                        {msg.timestamp.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}
                                        {msg.module !== currentModule && (
                                            <span className="ml-2 text-blue-600">
                                                [{msg.module === 'tcfd' ? 'TCFD' : msg.module === 'ifrs-s2' ? 'IFRS S2' : msg.module}]
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 rounded-lg p-3">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
                        <div className="flex space-x-2">
                            <textarea
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="輸入您的問題..."
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                rows={2}
                                disabled={isLoading}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!inputText.trim() || isLoading}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                            >
                                <i className="fa-solid fa-paper-plane"></i>
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            💡 提示：對話歷史會跨模組保留，我能記住您之前的討論
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

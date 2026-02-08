import React, { useState, useEffect, useRef, useMemo } from 'react';
import { TCFDAgentService, CompanyProfile } from '../services/TCFDAgentService';
import { useModuleContext } from '../context/ModuleContext';

// 擴展 CompanyProfile 以包含 UI 特定的字段
interface ExtendedCompanyProfile extends CompanyProfile {
    sector?: string;
    timeHorizons?: { short: string; medium: string; long: string };
    memo?: string;
    [key: string]: any;
}

interface GlobalAssistantProps {
    profile: ExtendedCompanyProfile;
    setProfile: React.Dispatch<React.SetStateAction<ExtendedCompanyProfile>>;
    agentService: TCFDAgentService;
    currentStep: number;
    contextData: any;
    messages: { role: 'user' | 'assistant', content: string }[];
    setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'assistant', content: string }[]>>;
    isOpen: boolean;
    onClose: () => void;
    sidebarWidth: number;
    setSidebarWidth: React.Dispatch<React.SetStateAction<number>>;
}

export const GlobalAssistant: React.FC<GlobalAssistantProps> = ({
    profile,
    setProfile,
    agentService,
    currentStep,
    contextData,
    messages,
    setMessages,
    isOpen,
    onClose,
    sidebarWidth,
    setSidebarWidth
}) => {
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [selectedText, setSelectedText] = useState('');
    const [isResizing, setIsResizing] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const lastStepRef = useRef(currentStep);
    const minPanelWidth = 300;
    const maxPanelWidth = 800;

    // Use Module Context
    const { moduleData, currentModuleId } = useModuleContext();

    // Merge props context with module context
    const effectiveContextData = useMemo(() => ({
        ...contextData,
        ...moduleData,
        activeModuleId: currentModuleId
    }), [contextData, moduleData, currentModuleId]);

    // 主動洞察狀態
    const [proactiveInsights, setProactiveInsights] = useState<Array<{
        type: 'missing_info' | 'potential_blind_spot' | 'opportunity' | 'best_practice';
        importance: 'critical' | 'high' | 'medium';
        title: string;
        description: string;
        suggestedAction: string;
    }>>([]);

    // 文字選取監聽
    useEffect(() => {
        const handleSelection = () => {
            const selection = window.getSelection();
            const text = selection?.toString().trim();
            if (text && text.length > 3) {
                setSelectedText(text);
            }
        };
        document.addEventListener('mouseup', handleSelection);
        return () => document.removeEventListener('mouseup', handleSelection);
    }, []);

    // 側邊欄拖曳調整寬度
    useEffect(() => {
        const stopResizing = () => setIsResizing(false);
        const resizePanel = (e: MouseEvent) => {
            if (isResizing) {
                const newWidth = window.innerWidth - e.clientX;
                setSidebarWidth(Math.max(minPanelWidth, Math.min(maxPanelWidth, newWidth)));
            }
        };
        window.addEventListener('mousemove', resizePanel);
        window.addEventListener('mouseup', stopResizing);
        return () => {
            window.removeEventListener('mousemove', resizePanel);
            window.removeEventListener('mouseup', stopResizing);
        };
    }, [isResizing, setSidebarWidth]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isOpen]);

    // 生成主動洞察（當步驟或資料變化時）
    useEffect(() => {
        /* 
        // 暫時停用主動洞察提醒功能
        const generateInsights = async () => {
            if (!agentService) return;
            try {
                const insights = await agentService.consultantAgent.generateProactiveInsights(
                    profile,
                    currentStep,
                    effectiveContextData
                );
                setProactiveInsights(insights);
            } catch (e) {
                console.error('Error generating insights:', e);
            }
        };

        const timer = setTimeout(generateInsights, 1000);
        return () => clearTimeout(timer);
        */
        setProactiveInsights([]); // Ensure insights are cleared
    }, [profile, currentStep, effectiveContextData, agentService]);

    // Proactive greeting on step change or view change
    useEffect(() => {
        // Skip if step hasn't changed AND view hasn't changed (need to track view change too)
        // For now, we rely on currentStep changes or initial load.
        // But if we want to greet when entering "Carbon Inventory", we need to track activeView.

        if (currentStep === lastStepRef.current && !effectiveContextData.activeView) return;
        lastStepRef.current = currentStep;

        const triggerGreeting = async () => {
            if (!agentService) return;
            setIsTyping(true);
            try {
                const activeView = effectiveContextData.activeView || '';
                let systemMsg = `User has entered Step ${currentStep}. Briefly explain the goal of this step and suggest a starting point.`;

                // Custom greetings for non-step-based modules
                if (activeView.includes('carbon') || activeView.includes('ghg')) {
                    systemMsg = `User has entered the Carbon Management module (View: ${activeView}). Welcome them as a Carbon Specialist and ask how you can help with their inventory or reduction goals.`;
                } else if (activeView.includes('ai-learning')) {
                    systemMsg = `User has entered the AI Learning Center. Welcome them and offer to help generate a personalized curriculum.`;
                } else if (activeView.includes('tcfd')) {
                    systemMsg = `User has entered TCFD Step ${currentStep}. Briefly explain the goal of this step.`;
                }

                const history = messages.map(m => ({ role: m.role, content: m.content }));
                const result = await agentService.consultantAgent.chat(systemMsg, profile, history, currentStep, effectiveContextData);
                setMessages(prev => [...prev, { role: 'assistant', content: result.reply }]);
            } catch (e) {
                console.error("Auto-greeting error:", e);
            } finally {
                setIsTyping(false);
            }
        };
        // Only trigger if messages are empty (first load) or step changed
        if (messages.length === 0 || currentStep !== lastStepRef.current) {
            triggerGreeting();
        }
    }, [currentStep, agentService, profile, effectiveContextData, messages, setMessages]);

    const handleSend = async () => {
        if (!input.trim() || !agentService) return;
        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setIsTyping(true);

        try {
            const history = messages.map(m => ({ role: m.role, content: m.content }));

            let contextualMsg = userMsg;
            if (selectedText) {
                contextualMsg = `用戶選取的內容：「${selectedText}」\n\n用戶問題：${userMsg}`;
            }

            const result = await agentService.consultantAgent.chat(contextualMsg, profile, history, currentStep, effectiveContextData);

            setMessages(prev => [...prev, { role: 'assistant', content: result.reply }]);

            if (result.extractedInfo) {
                setProfile(prev => {
                    const newProfile = { ...prev };
                    if (result.extractedInfo?.industry) newProfile.industry = result.extractedInfo.industry;
                    if (result.extractedInfo?.revenue) newProfile.revenue = result.extractedInfo.revenue;
                    if (result.extractedInfo?.governance) {
                        newProfile.governance = {
                            ...prev.governance || {},
                            ...result.extractedInfo.governance
                        } as any;
                    }
                    if (result.extractedInfo?.memo) {
                        const existingMemo = prev.memo || '';
                        const newMemo = `[Step ${currentStep} Note]: ${result.extractedInfo.memo}`;
                        if (!existingMemo.includes(newMemo)) {
                            newProfile.memo = existingMemo ? existingMemo + '\n' + newMemo : newMemo;
                        }
                    }
                    return newProfile;
                });
            }
        } catch (e) {
            console.error(e);
            setMessages(prev => [...prev, { role: 'assistant', content: '抱歉，我現在有點忙碌，請稍後再試。' }]);
        } finally {
            setIsTyping(false);
            setSelectedText('');
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed top-0 right-0 h-screen bg-white shadow-2xl flex flex-col z-50 border-l border-gray-200"
            style={{ width: sidebarWidth }}
        >
            {/* Resizer Handle */}
            <div
                className="absolute top-0 left-0 w-1 h-full cursor-ew-resize bg-gray-300 hover:bg-blue-500 transition-colors duration-100"
                onMouseDown={(e) => {
                    setIsResizing(true);
                    e.preventDefault();
                }}
            />

            {/* Header */}
            <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="bg-white/20 p-1.5 rounded-full">
                        <i className="fa-solid fa-robot"></i>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">Agent 小助理</h3>
                        <p className="text-xs text-blue-100">陪您一起探索，而非給答案</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                    <i className="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>



            {/* Proactive Insights Panel */}
            {proactiveInsights.length > 0 && (
                <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 border-b border-yellow-200">
                    <div className="flex items-start gap-2">
                        <i className="fa-solid fa-lightbulb text-yellow-600 mt-1 text-lg"></i>
                        <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-900 mb-2">
                                💡 我注意到 {proactiveInsights.length} 個重要的事情
                            </div>
                            <div className="space-y-2">
                                {proactiveInsights.slice(0, 2).map((insight, i) => (
                                    <div key={i} className="bg-white rounded-lg p-2 shadow-sm border border-yellow-200">
                                        <div className="flex items-start gap-2">
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${insight.importance === 'critical' ? 'bg-red-100 text-red-700' :
                                                insight.importance === 'high' ? 'bg-orange-100 text-orange-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {insight.importance === 'critical' ? '🔴 關鍵' :
                                                    insight.importance === 'high' ? '🟡 重要' : '🟢 建議'}
                                            </span>
                                            <div className="flex-1">
                                                <div className="text-xs font-medium text-gray-900">{insight.title}</div>
                                                <div className="text-xs text-gray-600 mt-0.5">{insight.description}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {proactiveInsights.length > 2 && (
                                    <button
                                        className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                                        onClick={() => {
                                            const insightsMessage = proactiveInsights.map((insight, i) =>
                                                `${i + 1}. **${insight.title}**\n${insight.description}\n建議：${insight.suggestedAction}`
                                            ).join('\n\n');
                                            setMessages(prev => [...prev, {
                                                role: 'assistant',
                                                content: `💡 **主動洞察摘要**\n\n${insightsMessage}`
                                            }]);
                                        }}
                                    >
                                        查看全部 {proactiveInsights.length} 個洞察 →
                                    </button>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => setProactiveInsights([])}
                            className="text-gray-400 hover:text-gray-600"
                            title="關閉洞察"
                        >
                            <i className="fa-solid fa-times text-sm"></i>
                        </button>
                    </div>
                </div>
            )}

            {/* Messages - ChatGPT Style */}
            <div className="flex-1 overflow-y-auto bg-white">
                {messages.length === 0 && (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <div className="text-center">
                            <i className="fa-solid fa-robot text-5xl mb-4 opacity-30"></i>
                            <p className="text-base">開始與 Agent 小助理對話</p>
                            <p className="text-sm mt-2">我會根據您的需求提供專業建議</p>
                        </div>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`py-6 px-6 border-b border-gray-100 ${msg.role === 'user' ? 'bg-white' : 'bg-gray-50'}`}
                    >
                        <div className="max-w-3xl mx-auto">
                            <div className="flex items-start gap-4">
                                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-green-600 text-white'
                                    }`}>
                                    <i className={`fa-solid ${msg.role === 'user' ? 'fa-user' : 'fa-robot'} text-sm`}></i>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-gray-700 mb-2">
                                        {msg.role === 'user' ? '您' : 'Agent 小助理'}
                                    </div>
                                    <div className="text-gray-800 leading-7">
                                        {msg.role === 'assistant' ? (
                                            <div className="prose prose-base max-w-none">
                                                {msg.content.split('\n').map((line, i) => {
                                                    if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
                                                        return (
                                                            <div key={i} className="flex items-start gap-3 mb-2 ml-0">
                                                                <span className="text-blue-600 mt-1.5 text-lg">•</span>
                                                                <span className="flex-1 text-base">{line.trim().replace(/^[-•]\s*/, '')}</span>
                                                            </div>
                                                        );
                                                    }
                                                    if (/^\d+\.\s/.test(line.trim())) {
                                                        return (
                                                            <div key={i} className="flex items-start gap-3 mb-2 ml-0">
                                                                <span className="text-blue-600 font-semibold text-base min-w-[24px]">{line.trim().match(/^\d+\./)?.[0]}</span>
                                                                <span className="flex-1 text-base">{line.trim().replace(/^\d+\.\s*/, '')}</span>
                                                            </div>
                                                        );
                                                    }
                                                    if (line.includes('**')) {
                                                        const parts = line.split(/(\*\*.*?\*\*)/g);
                                                        return (
                                                            <p key={i} className="mb-3 text-base leading-7">
                                                                {parts.map((part, j) =>
                                                                    part.startsWith('**') && part.endsWith('**')
                                                                        ? <strong key={j} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>
                                                                        : part
                                                                )}
                                                            </p>
                                                        );
                                                    }
                                                    return line.trim() ? <p key={i} className="mb-3 text-base leading-7">{line}</p> : <div key={i} className="h-2" />;
                                                })}
                                            </div>
                                        ) : (
                                            <div className="text-base leading-7">{msg.content}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="py-6 px-6 bg-gray-50">
                        <div className="max-w-3xl mx-auto">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
                                    <i className="fa-solid fa-robot text-sm"></i>
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-gray-700 mb-2">Agent 小助理</div>
                                    <div className="flex gap-1.5">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200">
                <div className="max-w-3xl mx-auto relative">
                    {/* Selected Text Indicator */}
                    {selectedText && (
                        <div className="mb-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-lg">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <p className="text-xs text-blue-600 font-medium mb-1">已選取內容：</p>
                                    <p className="text-xs text-gray-700 line-clamp-2">"{selectedText}"</p>
                                </div>
                                <button
                                    onClick={() => setSelectedText('')}
                                    className="ml-2 text-gray-400 hover:text-gray-600"
                                >
                                    <i className="fa-solid fa-times text-xs"></i>
                                </button>
                            </div>
                        </div>
                    )}
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="輸入您的問題，或選取網頁文字進行詢問..."
                        className="w-full p-4 pr-12 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-base shadow-sm"
                        rows={3}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isTyping}
                        className={`absolute right-3 bottom-3 p-2 rounded-xl transition-all duration-200 ${input.trim() && !isTyping
                            ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        <i className="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">
                    AI 顧問可能會產生不準確的資訊，請核實重要內容。
                </p>
            </div>
        </div>
    );
};

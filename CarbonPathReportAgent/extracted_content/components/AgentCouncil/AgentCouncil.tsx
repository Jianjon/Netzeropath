import React, { useState, useEffect, useRef } from 'react';
import { TCFDAgentService, CompanyProfile } from '../../services/TCFDAgentService';
import { TCFDReportOrchestrator } from '../../services/agents/TCFDReportOrchestrator';
import { AgentRole, AGENT_PERSONAS, InsightItem } from './types';
import { AgentAvatar } from './AgentAvatar';
import { InsightDashboard } from './InsightDashboard';
import { AdaptiveCard } from '../design-system/AdaptiveCard';

// Re-using the ExtendedCompanyProfile from GlobalAssistant for compatibility
interface ExtendedCompanyProfile extends CompanyProfile {
    sector?: string;
    timeHorizons?: { short: string; medium: string; long: string };
    memo?: string;
    [key: string]: any;
}

interface AgentCouncilProps {
    profile: ExtendedCompanyProfile;
    setProfile: React.Dispatch<React.SetStateAction<ExtendedCompanyProfile>>;
    agentService: TCFDAgentService;
    currentStep: number;
    contextData: any;
    messages: { role: 'user' | 'assistant', content: string, agentId?: AgentRole }[];
    setMessages: React.Dispatch<React.SetStateAction<{ role: 'user' | 'assistant', content: string, agentId?: AgentRole }[]>>;
    isOpen: boolean;
    onClose: () => void;
    sidebarWidth: number;
    setSidebarWidth: React.Dispatch<React.SetStateAction<number>>;
}

export const AgentCouncil: React.FC<AgentCouncilProps> = ({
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
    const [activeAgent, setActiveAgent] = useState<AgentRole>('coordinator'); // Default to Coordinator
    const [selectedText, setSelectedText] = useState('');
    const [isResizing, setIsResizing] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const lastStepRef = useRef(currentStep);
    const minPanelWidth = 320;
    const maxPanelWidth = 800;

    // Initialize Orchestrator
    const orchestrator = useRef<TCFDReportOrchestrator | null>(null);

    useEffect(() => {
        if (!orchestrator.current) {
            orchestrator.current = new TCFDReportOrchestrator(
                import.meta.env.VITE_GOOGLE_API_KEY || '',
                {
                    profile,
                    currentStep,
                    stepData: contextData
                }
            );
        } else {
            orchestrator.current.updateContext({
                profile,
                currentStep,
                stepData: contextData
            });
        }
    }, [profile, currentStep, contextData]);

    // Insights State
    const [insights, setInsights] = useState<InsightItem[]>([]);

    // --- 1. Keep: Text Selection ---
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

    // --- 2. Keep: Resizable Sidebar ---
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

    useEffect(scrollToBottom, [messages, isOpen, isTyping]);

    // --- 3. Optimize: Proactive Insights (Mock for now, will connect to real logic later) ---
    useEffect(() => {
        // Simulate insights generation based on step
        if (currentStep === 1 && !profile.revenue) {
            setInsights([{
                id: 'missing-revenue',
                agentId: 'data_analyst',
                type: 'missing_info',
                title: '缺少營收數據',
                description: '為了進行財務衝擊估算，我們需要貴公司的年度營收數據。',
                importance: 'high',
                actionLabel: '立即填寫',
                onAction: () => console.log('Focus revenue input')
            }]);
        } else {
            setInsights([]);
        }
    }, [currentStep, profile]);

    // --- 4. Optimize: Auto-Greeting with Persona ---
    useEffect(() => {
        if (currentStep === lastStepRef.current) return;
        lastStepRef.current = currentStep;

        const triggerGreeting = async () => {
            setIsTyping(true);
            setActiveAgent('coordinator'); // Coordinator greets

            // Simulate delay for natural feel
            setTimeout(() => {
                const greeting = `歡迎來到 Step ${currentStep}！我是您的專案經理。這一步驟的目標是...`;
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: greeting,
                    agentId: 'coordinator'
                }]);
                setIsTyping(false);
            }, 1000);
        };
        triggerGreeting();
    }, [currentStep, setMessages]);

    const handleSend = async () => {
        if (!input.trim() || !orchestrator.current) return;
        const userMsg = selectedText ? `"${selectedText}"\n\n${input}` : input;

        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setSelectedText(''); // Clear selection after sending
        setIsTyping(true);
        setActiveAgent('coordinator'); // Start with coordinator

        try {
            const response = await orchestrator.current.chat(userMsg);

            if (response.success && response.data) {
                setActiveAgent(response.data.agentId);
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: response.data!.message,
                    agentId: response.data!.agentId
                }]);
            } else {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: "抱歉，我目前無法處理您的請求。",
                    agentId: 'coordinator'
                }]);
            }
        } catch (e) {
            console.error(e);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: "發生錯誤，請稍後再試。",
                agentId: 'coordinator'
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed top-0 right-0 h-screen bg-white shadow-2xl flex flex-col z-50 border-l border-gray-200 font-sans"
            style={{ width: sidebarWidth }}
        >
            {/* Resizer Handle */}
            <div
                className="absolute top-0 left-0 w-1 h-full cursor-ew-resize bg-gray-300 hover:bg-blue-500 transition-colors duration-100 z-10"
                onMouseDown={(e) => {
                    setIsResizing(true);
                    e.preventDefault();
                }}
            />

            {/* Header */}
            <div className="h-16 bg-slate-900 text-white flex justify-between items-center px-4 shadow-md flex-shrink-0">
                <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-lg">
                        <i className="fa-solid fa-people-group text-blue-300"></i>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm tracking-wide">Agent Council</h3>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">AI Advisory Board</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
                    <i className="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>

            {/* Dashboard (Optimized Insights) */}
            <InsightDashboard
                insights={insights}
                onDismiss={(id) => setInsights(prev => prev.filter(i => i.id !== id))}
                onAction={(id) => console.log('Action', id)}
            />

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-6">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        {/* Avatar */}
                        <div className="flex-shrink-0 mt-1">
                            {msg.role === 'user' ? (
                                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600">
                                    <i className="fa-solid fa-user text-xs"></i>
                                </div>
                            ) : (
                                <AgentAvatar role={msg.agentId || 'coordinator'} size="sm" />
                            )}
                        </div>

                        {/* Bubble */}
                        <div className={`max-w-[85%] space-y-1`}>
                            {msg.role === 'assistant' && (
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">
                                    {AGENT_PERSONAS[msg.agentId || 'coordinator'].title}
                                </div>
                            )}
                            <div
                                className={`
                                    p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                                    ${msg.role === 'user'
                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                        : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'}
                                `}
                            >
                                {msg.content}
                            </div>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex gap-3">
                        <div className="flex-shrink-0 mt-1">
                            <AgentAvatar role={activeAgent} size="sm" className="animate-pulse" />
                        </div>
                        <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm">
                            <div className="flex gap-1.5">
                                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Contextual Input Area */}
            <div className="p-4 bg-white border-t border-slate-200">
                {selectedText && (
                    <div className="mb-3 p-2 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-2">
                        <i className="fa-solid fa-quote-left text-blue-300 text-xs mt-1"></i>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-blue-800 line-clamp-2 font-medium italic">"{selectedText}"</p>
                        </div>
                        <button onClick={() => setSelectedText('')} className="text-blue-400 hover:text-blue-600">
                            <i className="fa-solid fa-times text-xs"></i>
                        </button>
                    </div>
                )}

                <div className="relative">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder={selectedText ? "針對選取內容提問..." : "詢問 Agent Council..."}
                        className="w-full p-3 pr-10 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-sm transition-all"
                        rows={1}
                        style={{ minHeight: '44px', maxHeight: '120px' }}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isTyping}
                        className={`absolute right-2 bottom-2 p-1.5 rounded-lg transition-all ${input.trim() && !isTyping
                            ? 'text-blue-600 hover:bg-blue-50'
                            : 'text-slate-300 cursor-not-allowed'
                            }`}
                    >
                        <i className="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

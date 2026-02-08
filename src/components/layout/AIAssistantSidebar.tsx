import { X, Sparkles, Send, Bot } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { OrchestratorAgent } from '@/agents/orchestrator/OrchestratorAgent';
import { MermaidDiagram } from '@/components/visual/MermaidDiagram';
import { DynamicChart } from '@/components/visual/DynamicChart';
import { RiskMatrix } from '@/components/visual/RiskMatrix';

interface AIAssistantSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    role: 'user' | 'assistant';
    content: string;
    visual?: {
        type: 'mermaid' | 'recharts' | 'risk-matrix';
        data: any;
    };
}

export function AIAssistantSidebar({ isOpen, onClose }: AIAssistantSidebarProps) {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: '您好！我是您的永續報告智能助手。我可以幫您繪製圖表、分析數據或回答問題。' },
    ]);
    const [isThinking, setIsThinking] = useState(false);
    const [input, setInput] = useState('');
    const { sharedContext } = useProjectStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isThinking]);

    const handleSend = async () => {
        if (!input.trim() || isThinking) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setIsThinking(true);

        try {
            const apiKey = import.meta.env.VITE_GOOGLE_API_KEY || '';
            const agent = new OrchestratorAgent(apiKey);

            // Special handling for "draw" keywords to inject prompt engineering
            let messageToSend = userMsg;
            if (userMsg.includes('畫') || userMsg.includes('圖') || userMsg.includes('chart') || userMsg.includes('diagram')) {
                messageToSend += `\n\n[SYSTEM INSTRUCTION]: If the user is asking for a visualization, please output a JSON block at the end of your response like this:
\`\`\`json-visual
{
  "type": "mermaid" | "recharts" | "risk-matrix",
  "data": ...
}
\`\`\`
For mermaid, "data" is the mermaid code string.
For recharts, "data" is { type: "bar"|"line"|"pie", tooltip: "...", data: [...] }.
For risk-matrix, "data" is array of { id, name, likelihood, impact }.
`;
            }

            const responseText = await agent.chat(messageToSend, sharedContext);

            // Parse response for visual blocks
            const { content, visual } = parseResponse(responseText);

            setMessages(prev => [...prev, { role: 'assistant', content, visual }]);
        } catch (error) {
            console.error('Sidebar Agent Error:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: '抱歉，發生連線錯誤，請檢查 API Key 或網路狀態。' }]);
        } finally {
            setIsThinking(false);
        }
    };

    // Parser to extract special visual blocks
    const parseResponse = (text: string): { content: string, visual?: any } => {
        const visualBlockRegex = /```json-visual([\s\S]*?)```/;
        const match = text.match(visualBlockRegex);

        if (match) {
            try {
                const jsonStr = match[1].trim();
                const visualData = JSON.parse(jsonStr);
                const cleanContent = text.replace(visualBlockRegex, '').trim();
                return { content: cleanContent, visual: visualData };
            } catch (e) {
                console.error('Failed to parse visual block', e);
            }
        }
        return { content: text };
    };

    return (
        <aside className={`
            fixed top-16 right-0 z-40 h-[calc(100vh-4rem)] w-96 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 shadow-xl
            transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
            <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-primary-600 text-white flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Agent 小助理</h3>
                            <p className="text-xs text-primary-100">視覺化圖表與數據分析</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-white/10 rounded transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                            {/* Text Bubble */}
                            <div className="flex items-start max-w-[95%] space-x-2">
                                {msg.role === 'assistant' && (
                                    <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center shrink-0 mt-1">
                                        <Bot className="w-5 h-5 text-white" />
                                    </div>
                                )}
                                <div className={`
                                    p-3 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap
                                    ${msg.role === 'user'
                                        ? 'bg-primary-600 text-white rounded-tr-none'
                                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-700'}
                                `}>
                                    {msg.content}
                                </div>
                            </div>

                            {/* Visual Attachment */}
                            {msg.visual && (
                                <div className="mt-2 w-full max-w-[95%] pl-10">
                                    {msg.visual.type === 'mermaid' && (
                                        <MermaidDiagram code={msg.visual.data} />
                                    )}
                                    {msg.visual.type === 'recharts' && (
                                        <DynamicChart
                                            type={msg.visual.data.type || 'bar'}
                                            data={msg.visual.data.data}
                                            dataKeys={msg.visual.data.keys || Object.keys(msg.visual.data.data[0] || {}).filter(k => k !== 'name')}
                                            title={msg.visual.data.title}
                                        />
                                    )}
                                    {msg.visual.type === 'risk-matrix' && (
                                        <RiskMatrix data={msg.visual.data} title="風險矩陣" />
                                    )}
                                </div>
                            )}
                        </div>
                    ))}

                    {isThinking && (
                        <div className="flex justify-start">
                            <div className="flex items-start max-w-[85%] space-x-2">
                                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center shrink-0 mt-1">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-tl-none">
                                    <span className="text-xs text-slate-400 animate-pulse">思考中...</span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="relative">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                            placeholder="輸入問題，或試著說「幫我畫出組織架構圖」..."
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 pr-10 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none h-20"
                        />
                        <button
                            onClick={handleSend}
                            disabled={isThinking || !input.trim()}
                            className={`absolute bottom-3 right-3 p-1.5 rounded-lg transition-all ${input.trim() ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                    <p className="text-[10px] text-center text-slate-400 mt-2">
                        AI 顧問可能會產生不準確的資訊，請核實重要內容。
                    </p>
                </div>
            </div>
        </aside>
    );
}

function BotIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
        </svg>
    )
}


import React, { useState, useEffect, useRef } from 'react';

interface Message {
    id: string;
    from: string;
    content: any;
    type: 'QUERY' | 'ACTION' | 'INFORM';
    timestamp: number;
}

export const TCFDAgentPage: React.FC = () => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [history]);

    // Poll for history
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/adk/history`);
                const data = await res.json();
                setHistory(data);
            } catch (error) {
                console.error('Failed to fetch history:', error);
            }
        };

        const interval = setInterval(fetchHistory, 2000);
        return () => clearInterval(interval);
    }, []);

    const handleSend = async () => {
        if (!input.trim()) return;

        setLoading(true);
        try {
            await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/adk/message`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    to: 'ConsultantAgent',
                    content: { task: input },
                    type: 'ACTION'
                })
            });

            setInput('');
        } catch (error) {
            console.error('Failed to send message:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-200px)] bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 hidden md:block">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">TCFD 2.0 Agent Team</h2>
                <ul className="space-y-2">
                    {['Governance', 'Consultant', 'Risk Mapping', 'Scenario', 'Metrics', 'Risk Mgmt', 'Report Refiner'].map((agent) => (
                        <li key={agent} className="flex items-center text-gray-600 p-2 rounded hover:bg-gray-100">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {agent}
                        </li>
                    ))}
                </ul>
                <div className="mt-8 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-400">System Status: Online</p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
                    {history.map((msg) => {
                        const isUser = msg.from === 'USER';
                        return (
                            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg p-3 shadow-sm ${isUser ? 'bg-green-600 text-white' : 'bg-white text-gray-800 border border-gray-200'
                                    }`}>
                                    {!isUser && (
                                        <div className="text-xs font-bold text-gray-500 mb-1">
                                            {msg.from}
                                        </div>
                                    )}
                                    <div className="text-sm whitespace-pre-wrap">
                                        {typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content, null, 2)}
                                    </div>
                                    <div className={`text-xs mt-1 ${isUser ? 'text-green-200' : 'text-gray-400'}`}>
                                        {new Date(msg.timestamp).toLocaleTimeString()}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 bg-white border-t border-gray-200">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Ask the TCFD Team (e.g., 'Identify Risks for Semiconductor in Taiwan')"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            disabled={loading}
                        />
                        <button
                            className={`px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            onClick={handleSend}
                            disabled={loading}
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

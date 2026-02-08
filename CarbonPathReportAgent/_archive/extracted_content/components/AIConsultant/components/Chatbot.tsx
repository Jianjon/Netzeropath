import React, { useState, useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { generateAssistantResponseStream } from '../services/geminiService';
import { XIcon, PaperAirplaneIcon, EllipsisHorizontalIcon, ChatBubbleLeftIcon } from './Icons';

interface ChatbotProps {
  unitTitle: string;
  unitContext: string;
  onClose: () => void;
}

const AssistantMessage: React.FC<{ message: ChatMessage }> = ({ message }) => {
    return (
        <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <ChatBubbleLeftIcon className="w-5 h-5 text-slate-600" />
            </div>
            <div className="bg-slate-100 p-3 rounded-lg rounded-tl-none max-w-xs sm:max-w-md">
                {message.isLoading ? (
                    <div className="flex items-center justify-center p-1">
                        <EllipsisHorizontalIcon className="w-6 h-6 text-slate-500 animate-pulse" />
                    </div>
                ) : (
                    <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{message.content}</p>
                )}
            </div>
        </div>
    );
};

const UserMessage: React.FC<{ message: ChatMessage }> = ({ message }) => {
    return (
        <div className="flex justify-end">
            <div className="bg-sky-500 text-white p-3 rounded-lg rounded-br-none max-w-xs sm:max-w-md">
                <p className="text-sm">{message.content}</p>
            </div>
        </div>
    );
};

const Chatbot: React.FC<ChatbotProps> = ({ unitTitle, unitContext, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Initial greeting
  useEffect(() => {
    setMessages([
        {
            role: 'assistant',
            content: `你好！我是這個單元的學習助教。對於「${unitTitle}」的內容有任何問題，隨時都可以問我喔！`,
        }
    ]);
  }, [unitTitle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating) return;

    const userMessage: ChatMessage = { role: 'user', content: input.trim() };
    const loadingMessage: ChatMessage = { role: 'assistant', content: '', isLoading: true };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setInput('');
    setIsGenerating(true);

    let fullResponse = '';
    try {
        const stream = generateAssistantResponseStream(unitTitle, unitContext, userMessage.content);
        for await (const chunk of stream) {
            fullResponse += chunk;
            setMessages(prev => {
                const newMessages = [...prev];
                const lastMessage = newMessages[newMessages.length - 1];
                if (lastMessage && lastMessage.isLoading) {
                    lastMessage.content = fullResponse;
                }
                return newMessages;
            });
        }
    } catch (error) {
        console.error("Chat failed:", error);
        fullResponse = "抱歉，處理您的請求時發生錯誤。";
    } finally {
        setMessages(prev => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage) {
                lastMessage.content = fullResponse;
                lastMessage.isLoading = false;
            }
            return newMessages;
        });
        setIsGenerating(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50">
      <div className="flex flex-col h-[70vh] max-h-[600px] w-[90vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <header className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <ChatBubbleLeftIcon className="w-6 h-6 text-sky-600" />
            <h3 className="font-semibold text-slate-800">學習助教</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
            aria-label="關閉助教"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) =>
            msg.role === 'assistant' ? (
              <AssistantMessage key={index} message={msg} />
            ) : (
              <UserMessage key={index} message={msg} />
            )
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <footer className="p-4 border-t border-slate-200 bg-white flex-shrink-0">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="問個問題..."
              disabled={isGenerating}
              className="flex-1 w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isGenerating}
              className="flex-shrink-0 w-10 h-10 rounded-full bg-sky-600 text-white flex items-center justify-center hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
              aria-label="傳送"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
};

export default Chatbot;
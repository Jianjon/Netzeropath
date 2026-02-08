import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';

export interface SmartTextAreaProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    aiSuggestion?: string;
    minRows?: number;
    maxRows?: number;
    required?: boolean;
    disabled?: boolean;
    helpText?: string;
    onUnknown?: () => void;
    className?: string;
}

export const SmartTextArea: React.FC<SmartTextAreaProps> = ({
    label,
    value,
    onChange,
    placeholder = '',
    aiSuggestion,
    minRows = 3,
    maxRows = 6,
    required = false,
    disabled = false,
    helpText,
    onUnknown,
    className = '',
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showAISuggestion, setShowAISuggestion] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Handle Tab key to accept AI suggestion
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Tab' && aiSuggestion && !value) {
            e.preventDefault();
            onChange(aiSuggestion);
            setShowAISuggestion(false);
        }
    };

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            const lineHeight = parseInt(getComputedStyle(textareaRef.current).lineHeight);
            const minHeight = minRows * lineHeight;
            const maxHeight = maxRows * lineHeight;
            textareaRef.current.style.height = `${Math.min(Math.max(scrollHeight, minHeight), maxHeight)}px`;
        }
    }, [value, minRows, maxRows]);

    // Show AI suggestion when focused and no value
    useEffect(() => {
        if (isFocused && aiSuggestion && !value) {
            setShowAISuggestion(true);
        } else {
            setShowAISuggestion(false);
        }
    }, [isFocused, aiSuggestion, value]);

    return (
        <div className={`smart-text-area space-y-2 ${className}`}>
            {/* Label Row */}
            <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {onUnknown && (
                    <button
                        type="button"
                        onClick={onUnknown}
                        className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 transition-colors"
                    >
                        <HelpCircle className="w-3 h-3" />
                        我不確定
                    </button>
                )}
            </div>

            {/* Textarea Container */}
            <div className="relative">
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={disabled}
                    rows={minRows}
                    className={`
                        w-full px-4 py-3 border rounded-lg text-sm text-slate-900 resize-none
                        transition-all duration-200
                        ${isFocused
                            ? 'border-blue-500 ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }
                        ${disabled ? 'bg-slate-50 cursor-not-allowed' : 'bg-white'}
                        focus:outline-none
                    `}
                />

                {/* AI Suggestion Overlay */}
                {showAISuggestion && aiSuggestion && (
                    <div className="absolute top-0 left-0 right-0 px-4 py-3 pointer-events-none">
                        <span className="text-slate-400 text-sm line-clamp-3">{aiSuggestion}</span>
                        <span className="ml-2 text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                            按 Tab 接受
                        </span>
                    </div>
                )}

                {/* AI Suggestion Badge */}
                {aiSuggestion && !value && !isFocused && (
                    <div className="absolute right-3 top-3 flex items-center gap-1 text-xs text-blue-600">
                        <Sparkles className="w-3 h-3" />
                        <span>AI 建議</span>
                    </div>
                )}
            </div>

            {/* Help Text */}
            {helpText && (
                <p className="text-xs text-slate-500">{helpText}</p>
            )}
        </div>
    );
};

export default SmartTextArea;

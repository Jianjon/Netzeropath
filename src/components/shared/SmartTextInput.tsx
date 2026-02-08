import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, HelpCircle, Check, X } from 'lucide-react';

export interface SmartTextInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    aiSuggestion?: string;
    autoComplete?: string[];
    required?: boolean;
    disabled?: boolean;
    helpText?: string;
    onUnknown?: () => void;
    className?: string;
}

export const SmartTextInput: React.FC<SmartTextInputProps> = ({
    label,
    value,
    onChange,
    placeholder = '',
    aiSuggestion,
    autoComplete = [],
    required = false,
    disabled = false,
    helpText,
    onUnknown,
    className = '',
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [showAISuggestion, setShowAISuggestion] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Filter autocomplete suggestions based on current value
    const filteredSuggestions = autoComplete.filter(
        (item) => item.toLowerCase().includes(value.toLowerCase()) && item !== value
    );

    // Handle Tab key to accept AI suggestion
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Tab' && aiSuggestion && !value) {
            e.preventDefault();
            onChange(aiSuggestion);
            setShowAISuggestion(false);
        }
    };

    // Show AI suggestion when focused and no value
    useEffect(() => {
        if (isFocused && aiSuggestion && !value) {
            setShowAISuggestion(true);
        } else {
            setShowAISuggestion(false);
        }
    }, [isFocused, aiSuggestion, value]);

    return (
        <div className={`smart-text-input space-y-2 ${className}`}>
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

            {/* Input Container */}
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => {
                        setIsFocused(true);
                        if (filteredSuggestions.length > 0) setShowSuggestions(true);
                    }}
                    onBlur={() => {
                        setIsFocused(false);
                        // Delay hiding to allow click on suggestion
                        setTimeout(() => setShowSuggestions(false), 150);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={disabled}
                    className={`
                        w-full px-4 py-3 border rounded-lg text-sm text-slate-900
                        transition-all duration-200
                        ${isFocused
                            ? 'border-blue-500 ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }
                        ${disabled ? 'bg-slate-50 cursor-not-allowed' : 'bg-white'}
                        focus:outline-none
                    `}
                />

                {/* AI Suggestion Overlay (Tab to accept) */}
                {showAISuggestion && aiSuggestion && (
                    <div className="absolute inset-0 flex items-center px-4 pointer-events-none">
                        <span className="text-slate-400 text-sm">{aiSuggestion}</span>
                        <span className="ml-2 text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                            按 Tab 接受
                        </span>
                    </div>
                )}

                {/* AI Suggestion Badge */}
                {aiSuggestion && !value && !isFocused && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-blue-600">
                        <Sparkles className="w-3 h-3" />
                        <span>AI 建議</span>
                    </div>
                )}

                {/* Autocomplete Dropdown */}
                {showSuggestions && filteredSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {filteredSuggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => {
                                    onChange(suggestion);
                                    setShowSuggestions(false);
                                }}
                                className="w-full px-4 py-2 text-left text-sm text-slate-900 hover:bg-slate-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                            >
                                {suggestion}
                            </button>
                        ))}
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

export default SmartTextInput;

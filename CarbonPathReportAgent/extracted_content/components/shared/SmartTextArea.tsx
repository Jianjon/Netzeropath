import React, { useRef, useEffect, useState } from 'react';

interface SmartTextAreaProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    aiSuggestion?: string;
    required?: boolean;
    error?: string;
    minRows?: number;
    maxRows?: number;
    className?: string;
}

export const SmartTextArea: React.FC<SmartTextAreaProps> = ({
    value,
    onChange,
    placeholder = '',
    label,
    aiSuggestion,
    required = false,
    error,
    minRows = 3,
    maxRows = 10,
    className = '',
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [showGhostSuggestion, setShowGhostSuggestion] = useState(true);

    // Auto-resize textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        // Reset height to get accurate scrollHeight
        textarea.style.height = 'auto';

        // Calculate new height
        const lineHeight = parseInt(getComputedStyle(textarea).lineHeight);
        const minHeight = lineHeight * minRows;
        const maxHeight = lineHeight * maxRows;
        const newHeight = Math.min(Math.max(textarea.scrollHeight, minHeight), maxHeight);

        textarea.style.height = `${newHeight}px`;
    }, [value, minRows, maxRows]);

    // Handle Tab key for ghost suggestion
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Tab' && aiSuggestion && !value && showGhostSuggestion) {
            e.preventDefault();
            onChange(aiSuggestion);
            setShowGhostSuggestion(false);
        }
    };

    return (
        <div className={`smart-textarea ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => {
                        onChange(e.target.value);
                        if (e.target.value) {
                            setShowGhostSuggestion(false);
                        }
                    }}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setShowGhostSuggestion(true)}
                    placeholder={placeholder}
                    className={`
            w-full px-3 py-2
            border rounded-md
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-colors
            resize-none
            ${error ? 'border-red-500' : 'border-gray-300'}
          `}
                    style={{
                        minHeight: `${minRows * 1.5}rem`,
                        maxHeight: `${maxRows * 1.5}rem`,
                    }}
                />

                {/* Ghost Suggestion */}
                {!value && aiSuggestion && showGhostSuggestion && (
                    <div className="absolute top-2 left-3 right-3 pointer-events-none">
                        <div className="flex items-start gap-2">
                            <span className="text-gray-400 select-none flex-1">{aiSuggestion}</span>
                            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded whitespace-nowrap">
                                按 Tab 接受
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

            {/* Character count (optional) */}
            {value && (
                <p className="mt-1 text-xs text-gray-500 text-right">
                    {value.length} 字元
                </p>
            )}
        </div>
    );
};

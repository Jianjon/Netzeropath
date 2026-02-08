import React, { useState, useRef, useEffect } from 'react';

interface SmartTextInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    aiSuggestion?: string;
    autoComplete?: string[];
    required?: boolean;
    error?: string;
    className?: string;
}

export const SmartTextInput: React.FC<SmartTextInputProps> = ({
    value,
    onChange,
    placeholder = '',
    label,
    aiSuggestion,
    autoComplete = [],
    required = false,
    error,
    className = '',
}) => {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);

    // Filter suggestions based on input
    useEffect(() => {
        if (value && autoComplete.length > 0) {
            const filtered = autoComplete.filter((suggestion) =>
                suggestion.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredSuggestions(filtered);
            setShowSuggestions(filtered.length > 0);
        } else {
            setShowSuggestions(false);
        }
    }, [value, autoComplete]);

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Tab' && aiSuggestion && !value) {
            e.preventDefault();
            onChange(aiSuggestion);
        } else if (e.key === 'ArrowDown' && showSuggestions) {
            e.preventDefault();
            setSelectedIndex((prev) =>
                prev < filteredSuggestions.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === 'ArrowUp' && showSuggestions) {
            e.preventDefault();
            setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            onChange(filteredSuggestions[selectedIndex]);
            setShowSuggestions(false);
            setSelectedIndex(-1);
        } else if (e.key === 'Escape') {
            setShowSuggestions(false);
            setSelectedIndex(-1);
        }
    };

    const handleSuggestionClick = (suggestion: string) => {
        onChange(suggestion);
        setShowSuggestions(false);
        setSelectedIndex(-1);
        inputRef.current?.focus();
    };

    return (
        <div className={`smart-text-input ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (filteredSuggestions.length > 0) {
                            setShowSuggestions(true);
                        }
                    }}
                    onBlur={() => {
                        // Delay to allow click on suggestion
                        setTimeout(() => setShowSuggestions(false), 200);
                    }}
                    placeholder={placeholder}
                    className={`
            w-full px-3 py-2
            border rounded-md
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-colors
            ${error ? 'border-red-500' : 'border-gray-300'}
            ${!value && aiSuggestion ? 'ghost-suggestion' : ''}
          `}
                    style={{
                        backgroundImage:
                            !value && aiSuggestion
                                ? `linear-gradient(to right, transparent, transparent)`
                                : 'none',
                    }}
                />

                {/* Ghost Suggestion */}
                {!value && aiSuggestion && (
                    <div className="absolute inset-0 px-3 py-2 pointer-events-none flex items-center">
                        <span className="text-gray-400 select-none">{aiSuggestion}</span>
                        <span className="ml-2 text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                            按 Tab 接受
                        </span>
                    </div>
                )}

                {/* Auto-Complete Dropdown */}
                {showSuggestions && filteredSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                        {filteredSuggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className={`
                  w-full px-3 py-2 text-left text-sm
                  hover:bg-blue-50
                  ${index === selectedIndex ? 'bg-blue-100' : ''}
                  transition-colors
                `}
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

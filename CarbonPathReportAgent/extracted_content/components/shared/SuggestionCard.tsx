import React, { useState } from 'react';

export interface Tag {
    label: string;
    color: 'red' | 'yellow' | 'green' | 'blue';
}

interface SuggestionCardProps {
    title: string;
    tags?: Tag[];
    description: string;
    aiReasoning?: string;
    onAccept: () => void;
    onEdit: () => void;
    onDelete: () => void;
    isExpanded?: boolean;
    className?: string;
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({
    title,
    tags = [],
    description,
    aiReasoning,
    onAccept,
    onEdit,
    onDelete,
    isExpanded: initialExpanded = false,
    className = '',
}) => {
    const [isExpanded, setIsExpanded] = useState(initialExpanded);
    const [isDeleting, setIsDeleting] = useState(false);

    const tagColorMap = {
        red: 'bg-red-100 text-red-700 border-red-300',
        yellow: 'bg-yellow-100 text-yellow-700 border-yellow-300',
        green: 'bg-green-100 text-green-700 border-green-300',
        blue: 'bg-blue-100 text-blue-700 border-blue-300',
    };

    const handleDelete = () => {
        setIsDeleting(true);
        setTimeout(() => {
            onDelete();
        }, 200);
    };

    return (
        <div
            className={`
        suggestion-card
        bg-white rounded-lg border border-gray-200 shadow-sm
        hover:shadow-md transition-all duration-200
        ${isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
        ${className}
      `}
        >
            {/* Header */}
            <div className="p-4 border-b border-gray-100">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {title}
                        </h3>
                        {tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className={`
                      px-2 py-1 text-xs font-medium rounded-md border
                      ${tagColorMap[tag.color]}
                    `}
                                    >
                                        {tag.label}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Expand/Collapse Button */}
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                        aria-label={isExpanded ? 'Collapse' : 'Expand'}
                    >
                        <svg
                            className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''
                                }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Expandable Content */}
            {isExpanded && (
                <div className="p-4 space-y-4 animate-fadeIn">
                    {/* Description */}
                    <div>
                        <p className="text-gray-700 leading-relaxed">{description}</p>
                    </div>

                    {/* AI Reasoning */}
                    {aiReasoning && (
                        <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                            <div className="flex items-start gap-2">
                                <svg
                                    className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <div>
                                    <p className="text-sm font-medium text-blue-900 mb-1">
                                        AI 建議理由
                                    </p>
                                    <p className="text-sm text-blue-700">{aiReasoning}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-2">
                {/* Delete Button */}
                <button
                    onClick={handleDelete}
                    className="
            px-3 py-2 text-sm font-medium text-gray-600
            hover:text-red-600 hover:bg-red-50
            rounded-md transition-colors
            flex items-center gap-1.5
          "
                    aria-label="Delete"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                    刪除
                </button>

                {/* Edit Button */}
                <button
                    onClick={onEdit}
                    className="
            px-3 py-2 text-sm font-medium text-gray-700
            border border-gray-300 hover:bg-gray-100
            rounded-md transition-colors
            flex items-center gap-1.5
          "
                    aria-label="Edit"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                    </svg>
                    修改
                </button>

                {/* Accept Button */}
                <button
                    onClick={onAccept}
                    className="
            px-4 py-2 text-sm font-medium text-white
            bg-green-600 hover:bg-green-700
            rounded-md transition-colors
            flex items-center gap-1.5
          "
                    aria-label="Accept"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                    接受
                </button>
            </div>
        </div>
    );
};

// Add CSS for fade-in animation (add to your global CSS or styled-components)
const styles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeIn {
    animation: fadeIn 0.2s ease-out;
  }
`;

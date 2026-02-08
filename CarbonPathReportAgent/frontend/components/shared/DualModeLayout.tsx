import React, { useState } from 'react';

type Mode = 'input' | 'output';

interface DualModeLayoutProps {
    mode: Mode;
    onModeChange: (mode: Mode) => void;
    inputContent: React.ReactNode;
    outputContent: React.ReactNode;
    onJumpToEdit?: (sectionId: string) => void;
    className?: string;
}

export const DualModeLayout: React.FC<DualModeLayoutProps> = ({
    mode,
    onModeChange,
    inputContent,
    outputContent,
    onJumpToEdit,
    className = '',
}) => {
    return (
        <div className={`dual-mode-layout ${className}`}>
            {/* Mode Tabs */}
            <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex gap-4">
                        <button
                            onClick={() => onModeChange('input')}
                            className={`
                px-4 py-3 text-sm font-medium
                border-b-2 transition-colors
                ${mode === 'input'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                                }
              `}
                        >
                            <div className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                                表單模式
                            </div>
                        </button>

                        <button
                            onClick={() => onModeChange('output')}
                            className={`
                px-4 py-3 text-sm font-medium
                border-b-2 transition-colors
                ${mode === 'output'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                                }
              `}
                        >
                            <div className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                                報告預覽
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto px-6 py-6">
                {mode === 'input' ? (
                    <div className="input-mode animate-fadeIn">{inputContent}</div>
                ) : (
                    <div className="output-mode animate-fadeIn">
                        {/* Output content with click-to-edit */}
                        <div
                            onClick={(e) => {
                                const target = e.target as HTMLElement;
                                const sectionId = target.getAttribute('data-section-id');
                                if (sectionId && onJumpToEdit) {
                                    onJumpToEdit(sectionId);
                                    onModeChange('input');
                                }
                            }}
                        >
                            {outputContent}
                        </div>

                        {/* Edit hint */}
                        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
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
                                <p className="text-sm text-blue-700">
                                    點擊任意段落可直接跳轉至對應的表單位置進行編輯
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Helper component for making sections clickable in output mode
interface EditableSectionProps {
    sectionId: string;
    children: React.ReactNode;
    className?: string;
}

export const EditableSection: React.FC<EditableSectionProps> = ({
    sectionId,
    children,
    className = '',
}) => {
    return (
        <div
            data-section-id={sectionId}
            className={`
        editable-section
        cursor-pointer
        hover:bg-blue-50
        hover:border-l-4 hover:border-blue-500
        hover:pl-3
        transition-all
        rounded
        ${className}
      `}
        >
            {children}
        </div>
    );
};

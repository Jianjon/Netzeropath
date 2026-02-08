import React from 'react';

interface UnderDevelopmentPageProps {
    title: string;
    description: string;
    moduleNumber?: string;
}

export const UnderDevelopmentPage: React.FC<UnderDevelopmentPageProps> = ({
    title,
    description,
    moduleNumber
}) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <i className="fa-solid fa-person-digging text-4xl text-gray-400"></i>
            </div>

            {moduleNumber && (
                <span className="text-sm font-semibold text-primary-600 tracking-wider uppercase mb-2">
                    {moduleNumber}
                </span>
            )}

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {title}
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed">
                {description}
            </p>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-6 py-4 max-w-md">
                <div className="flex items-center gap-3 text-yellow-800">
                    <i className="fa-solid fa-clock"></i>
                    <span className="font-medium">功能開發中 (Coming Soon)</span>
                </div>
                <p className="text-sm text-yellow-700 mt-2 text-left">
                    此模組正在積極開發中。我們將依據 Platform Architecture 規劃逐步釋出功能。
                </p>
            </div>
        </div>
    );
};

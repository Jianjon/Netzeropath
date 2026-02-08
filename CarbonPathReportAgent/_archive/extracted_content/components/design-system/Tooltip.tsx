import React, { useState } from 'react';

interface TooltipProps {
    text: string;
    children?: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div className="relative inline-block ml-2" onClick={(e) => e.stopPropagation()}>
            <div
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
                className="cursor-help"
            >
                {children || <i className="fa-regular fa-circle-question text-gray-400 hover:text-blue-500"></i>}
            </div>

            {isVisible && (
                <div className="absolute z-50 w-64 p-3 mt-2 -ml-32 text-sm text-white bg-gray-800 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 left-1/2 transform -translate-x-1/2 pointer-events-none">
                    {text}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-b-gray-800"></div>
                </div>
            )}
        </div>
    );
};

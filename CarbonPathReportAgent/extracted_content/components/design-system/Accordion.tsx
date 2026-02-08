import React, { useState } from 'react';

interface AccordionProps {
    title: string;
    icon?: string;
    color?: string;
    children: React.ReactNode;
    initialOpen?: boolean;
    tooltip?: string;
    className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
    title,
    icon,
    color,
    children,
    initialOpen = false,
    tooltip,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    return (
        <div className={`border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 text-left font-bold text-lg flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors focus:outline-none"
                aria-expanded={isOpen}
            >
                <span className="flex items-center">
                    {icon && <i className={`${icon} ${color || 'text-gray-600'} mr-3 fa-fw`}></i>}
                    {title}
                    {tooltip && (
                        <span className="ml-2 text-gray-400 font-normal text-sm" title={tooltip}>
                            <i className="fa-regular fa-circle-question"></i>
                        </span>
                    )}
                </span>
                <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
            </button>
            <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="p-4 border-t border-gray-200">
                    {children}
                </div>
            </div>
        </div>
    );
};

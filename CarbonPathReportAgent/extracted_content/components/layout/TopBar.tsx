import React from 'react';
import { Button } from '../design-system/Button';
import { View } from '../../types';

interface TopBarProps {
    activeView: View;
    onToggleAssistant: () => void;
    isAssistantOpen: boolean;
    onLogout: () => void;
    breadcrumbs?: string[];
    projectName?: string;
}

const VIEW_LABELS: Record<View, string> = {
    'profile-manager': '專案管理',
    'carbon-mgmt': '碳管理',
    'esg-report': 'ESG 報告書',
    'sasb': 'SASB + IFRS S1',
    'tcfd': 'TCFD',
    'ifrs-s2': 'IFRS S2',
    'ai-learning': 'AI 教學',
    'sbti': 'SBTi', // Added missing key
};

export const TopBar: React.FC<TopBarProps> = ({
    activeView,
    onToggleAssistant,
    isAssistantOpen,
    onLogout,
    breadcrumbs,
    projectName,
}) => {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm">
            {/* Left: Search & Breadcrumbs */}
            <div className="flex items-center gap-6 flex-1">
                {/* Global Search Placeholder */}
                <div className="relative w-64 hidden md:block group">
                    <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors"></i>
                    <input
                        type="text"
                        placeholder={projectName ? `Search in ${projectName}...` : "Search..."}
                        className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                    />
                </div>

                {projectName && (
                    <div className="hidden lg:flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100 animate-fade-in">
                        <i className="fa-solid fa-folder-open mr-2"></i>
                        {projectName}
                    </div>
                )}

                <div className="h-6 w-px bg-gray-200 hidden md:block"></div>

                {/* Breadcrumbs */}
                <div className="flex items-center text-sm">
                    <span className="font-semibold text-gray-900">{VIEW_LABELS[activeView]}</span>
                    {breadcrumbs && breadcrumbs.length > 0 && (
                        <>
                            <i className="fa-solid fa-chevron-right text-xs text-gray-400 mx-3"></i>
                            {breadcrumbs.map((crumb, index) => (
                                <React.Fragment key={index}>
                                    <span className={`${index === breadcrumbs.length - 1 ? 'text-gray-600' : 'text-gray-500'}`}>
                                        {crumb}
                                    </span>
                                    {index < breadcrumbs.length - 1 && (
                                        <i className="fa-solid fa-chevron-right text-xs text-gray-400 mx-3"></i>
                                    )}
                                </React.Fragment>
                            ))}
                        </>
                    )}
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                <Button
                    variant={isAssistantOpen ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={onToggleAssistant}
                    leftIcon={<i className="fa-solid fa-robot"></i>}
                    className={isAssistantOpen ? 'bg-primary-600 hover:bg-primary-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}
                >
                    AI Assistant
                </Button>

                <div className="h-6 w-px bg-gray-200 mx-1"></div>

                <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <i className="fa-regular fa-bell"></i>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <button
                    onClick={onLogout}
                    className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
                    title="登出"
                >
                    <i className="fa-solid fa-right-from-bracket"></i>
                </button>
            </div>
        </header>
    );
};

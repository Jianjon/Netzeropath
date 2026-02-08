import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    Settings,
    Database,
    PieChart,
    FileText,
    ArrowLeft,
    Factory
} from 'lucide-react';

export const Scope12Layout: React.FC<{ children?: React.ReactNode; showStepper?: boolean }> = ({ children, showStepper = true }) => {
    const location = useLocation();
    const navigate = useNavigate();

    // const isIntroPage = location.pathname === '/carbon-inventory-scope12'; // Removed in favor of explicit prop

    const steps = [
        {
            id: 'setup',
            label: '設定',
            icon: <Settings className="w-5 h-5" />,
            path: '/carbon-inventory-scope12-exec' // Setup happens in Exec Step 1
        },
        {
            id: 'inventory',
            label: '盤查',
            icon: <Database className="w-5 h-5" />,
            path: '/carbon-inventory-scope12-exec' // Inventory happens in Exec Steps 2-4
        },
        {
            id: 'analysis',
            label: '分析',
            icon: <PieChart className="w-5 h-5" />,
            path: '/carbon-inventory-scope12-analysis'
        },
        {
            id: 'report',
            label: '報告',
            icon: <FileText className="w-5 h-5" />,
            path: '/carbon-inventory-scope12-report'
        }
    ];

    // Determine active step based on path and potential internal state (mocked for now)
    // For now, if we are in exec, we default to 'setup' or 'inventory' based on... 
    // actually, the Orchestrator manages the fine-grained steps.
    // Let's just highlight 'setup' for now when entering exec, or maybe we need a way to know.
    // For this fix, we just want to hide the stepper on Intro.

    const activeStepId = steps.find(s => location.pathname === s.path)?.id || 'setup';

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-8 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => navigate('/carbon-inventory')}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-500" />
                        </button>
                        {showStepper && (
                            <div>
                                <h1 className="text-xl font-bold text-gray-900 flex items-center">
                                    <Factory className="w-6 h-6 mr-2 text-blue-600" />
                                    範疇一 & 二盤查 (Scope 1 & 2)
                                </h1>
                                <p className="text-sm text-gray-500">營運邊界內直接與能源間接排放</p>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Progress Bar - Hidden on Intro Page */}
            {showStepper && (
                <div className="bg-white border-b border-gray-200 px-8 py-2">
                    <div className="max-w-7xl mx-auto flex items-center justify-center space-x-8">
                        {steps.map((step, index) => {
                            // Simple logic: if path matches, it's active. 
                            // Since 'setup' and 'inventory' share the same path, we might need more logic later.
                            // For now, let's just highlight 'setup' if we are in exec and it's the first render.
                            // To do this properly, we'd need state from Orchestrator, but let's keep it simple for this UI fix.
                            const isActive = step.id === activeStepId;

                            return (
                                <div key={step.id} className="flex items-center">
                                    <div
                                        className={`
                                            flex items-center space-x-2 px-4 py-2 rounded-full transition-all cursor-pointer
                                            ${isActive ? 'bg-blue-50 text-blue-700 ring-2 ring-blue-500 ring-opacity-50' : 'text-gray-500 hover:bg-gray-50'}
                                        `}
                                        onClick={() => navigate(step.path)}
                                    >
                                        <div className={`
                                            p-1.5 rounded-full 
                                            ${isActive ? 'bg-blue-200' : 'bg-gray-200'}
                                        `}>
                                            {step.icon}
                                        </div>
                                        <span className="font-medium text-sm">{step.label}</span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className="w-8 h-0.5 bg-gray-200 mx-2" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Content */}
            <main className="flex-1 max-w-7xl mx-auto w-full p-8">
                {children}
            </main>
        </div>
    );
};

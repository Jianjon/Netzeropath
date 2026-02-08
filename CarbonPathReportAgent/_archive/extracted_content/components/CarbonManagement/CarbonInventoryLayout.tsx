import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
    Factory,
    Truck,
    Globe,
    FileCheck,
    BarChart3,
    ArrowLeft
} from 'lucide-react';

export const CarbonInventoryLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const steps = [
        {
            id: 'scope12',
            label: '範疇一 & 二',
            icon: <Factory className="w-5 h-5" />,
            path: '/carbon-inventory-scope12'
        },
        {
            id: 'scope3-iso',
            label: '範疇三 (ISO)',
            icon: <Truck className="w-5 h-5" />,
            path: '/carbon-inventory-scope3-iso'
        },
        {
            id: 'scope3-ghg',
            label: '範疇三 (GHG)',
            icon: <Globe className="w-5 h-5" />,
            path: '/carbon-inventory-scope3-ghg'
        },
        {
            id: 'verification',
            label: '第三方查證',
            icon: <FileCheck className="w-5 h-5" />,
            path: '/carbon-inventory-verification'
        }
    ];

    const currentStep = steps.find(s => location.pathname.includes(s.path));

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 px-8 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => navigate('/carbon-mgmt')}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-500" />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 flex items-center">
                                <BarChart3 className="w-6 h-6 mr-2 text-green-600" />
                                碳盤查 (Carbon Inventory)
                            </h1>
                            <p className="text-sm text-gray-500">ISO 14064-1:2018 / GHG Protocol</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Progress Bar */}
            <div className="bg-white border-b border-gray-200 px-8 py-2">
                <div className="max-w-7xl mx-auto flex items-center justify-center space-x-8">
                    {steps.map((step, index) => {
                        const isActive = location.pathname.includes(step.path);
                        const isCompleted = false; // TODO: Implement completion logic

                        return (
                            <div key={step.id} className="flex items-center">
                                <div
                                    className={`
                                        flex items-center space-x-2 px-4 py-2 rounded-full transition-all cursor-pointer
                                        ${isActive ? 'bg-green-50 text-green-700 ring-2 ring-green-500 ring-opacity-50' : 'text-gray-500 hover:bg-gray-50'}
                                    `}
                                    onClick={() => navigate(step.path)}
                                >
                                    <div className={`
                                        p-1.5 rounded-full 
                                        ${isActive ? 'bg-green-200' : 'bg-gray-200'}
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

            {/* Content */}
            <main className="flex-1 max-w-7xl mx-auto w-full p-8">
                {children || <div className="text-center text-gray-500 mt-10">請選擇上方功能模組以開始</div>}
            </main>
        </div>
    );
};

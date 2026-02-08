import React from 'react';
import { View } from '../../types';

export interface Stage {
    title: string;
    description: string;
    agent: string;
    status: 'pending' | 'processing' | 'completed';
    link?: View; // New: Target route ID
}

export interface SimplifiedStep {
    icon: string;
    title: string;
    description: string;
}

export interface ModuleData {
    id: string;
    title: string;
    breadcrumbs: string[];
    badge: {
        text: string;
        color: 'green' | 'yellow' | 'gray' | 'blue'; // green=Live, yellow=Dev, gray=Planned, blue=Core
    };
    standard: string;
    objective: string;
    valueProposition?: string; // New: One-line value prop
    simplifiedFlow?: SimplifiedStep[]; // New: 3-step high-level flow
    auditReadiness?: boolean; // New: Show verification readiness score
    stages: Stage[];
    deliverables: string[];
}

interface ModuleDashboardLayoutProps {
    data: ModuleData;
    onStart?: () => void;
    onNavigate?: (view: View) => void; // New prop for navigation
    subNavigation?: React.ReactNode; // New prop for custom sub-navigation
}

export const ModuleDashboardLayout: React.FC<ModuleDashboardLayoutProps> = ({ data, onStart, onNavigate, subNavigation }) => {
    const getStatusColor = (color: string) => {
        switch (color) {
            case 'green': return 'bg-green-100 text-green-800 border-green-200';
            case 'yellow': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'blue': return 'bg-blue-100 text-blue-800 border-blue-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 p-6 pb-20">
            {/* 1. Header */}
            <header className="space-y-4">
                {/* Breadcrumbs */}
                <nav className="text-sm text-gray-500 flex items-center gap-2">
                    {data.breadcrumbs.map((crumb, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <i className="fa-solid fa-chevron-right text-xs text-gray-400"></i>}
                            <span>{crumb}</span>
                        </React.Fragment>
                    ))}
                </nav>

                <div className="flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold text-gray-900">{data.title}</h1>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(data.badge.color)}`}>
                                {data.badge.text}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <i className="fa-solid fa-book-bookmark text-primary-600"></i>
                            <span className="font-medium">依循標準:</span>
                            <span>{data.standard}</span>
                        </div>
                    </div>

                    {onStart && (
                        <button
                            onClick={onStart}
                            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2"
                        >
                            <i className="fa-solid fa-play"></i>
                            開始執行專案
                        </button>
                    )}
                </div>
            </header>

            {/* Sub Navigation */}
            {subNavigation && (
                <div>
                    {subNavigation}
                </div>
            )}

            {/* 2. Objective */}
            <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="fa-solid fa-bullseye text-red-500"></i>
                    專案目標
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                    {data.objective}
                </p>
            </section>

            {/* 3. Workflow Stages */}
            <section>
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-list-check text-blue-500"></i>
                    執行流程與 Agent 協作
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {data.stages.map((stage, index) => (
                        <div
                            key={index}
                            onClick={() => stage.link && onNavigate?.(stage.link)}
                            className={`bg-white rounded-lg border border-gray-200 p-5 relative overflow-hidden group transition-all duration-200 ${stage.link
                                ? 'hover:border-primary-300 hover:shadow-md cursor-pointer'
                                : 'hover:border-gray-300'
                                }`}
                        >
                            <div className="absolute top-0 right-0 p-3 opacity-10 font-bold text-4xl text-gray-400 group-hover:text-primary-200 transition-colors">
                                {index + 1}
                            </div>

                            <div className="mb-3">
                                <span className={`inline-block w-2 h-2 rounded-full mb-1 ${stage.status === 'completed' ? 'bg-green-500' :
                                    stage.status === 'processing' ? 'bg-blue-500' : 'bg-gray-300'
                                    }`}></span>
                                <h3 className={`font-bold text-lg leading-tight ${stage.link ? 'text-primary-700 group-hover:text-primary-900' : 'text-gray-900'}`}>
                                    {stage.title}
                                </h3>
                            </div>

                            <p className="text-sm text-gray-600 mb-4 h-10 line-clamp-2">
                                {stage.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-2 text-xs text-purple-700 bg-purple-50 px-2 py-1.5 rounded w-fit">
                                    <i className="fa-solid fa-robot"></i>
                                    {stage.agent}
                                </div>
                                {stage.link && (
                                    <i className="fa-solid fa-arrow-right text-gray-300 group-hover:text-primary-500 transition-colors"></i>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Deliverables */}
            <section className="bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-file-signature text-green-600"></i>
                    關鍵產出 (Deliverables)
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {data.deliverables.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                <i className="fa-solid fa-check text-green-600 text-sm"></i>
                            </div>
                            <span className="text-gray-700 font-medium text-sm">{item}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

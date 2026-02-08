import React, { useState } from 'react';
import { MaterialityEditor } from './ESGReport/Materiality/MaterialityEditor';
import { ReportEditor } from './ESGReport/Editor/ReportEditor';
import { RegulationsExplorer } from './ESGReport/Regulations/RegulationsExplorer';

type ModuleType = 'materiality' | 'editor' | 'regulations';

export const ESGReportSimulator: React.FC = () => {
    const [activeModule, setActiveModule] = useState<ModuleType>('materiality');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Navigation Header */}
            <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <h1 className="text-xl font-bold text-gray-800 flex items-center">
                                    <i className="fa-solid fa-file-contract text-green-600 mr-2"></i>
                                    ESG 報告書模組
                                </h1>
                            </div>
                            <nav className="ml-8 flex space-x-8">
                                <button
                                    onClick={() => setActiveModule('materiality')}
                                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${activeModule === 'materiality'
                                            ? 'border-green-500 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                        }`}
                                >
                                    <i className="fa-solid fa-chart-pie mr-2"></i>
                                    重大議題編輯器
                                </button>
                                <button
                                    onClick={() => setActiveModule('editor')}
                                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${activeModule === 'editor'
                                            ? 'border-green-500 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                        }`}
                                >
                                    <i className="fa-solid fa-pen-to-square mr-2"></i>
                                    報告書編輯器
                                </button>
                                <button
                                    onClick={() => setActiveModule('regulations')}
                                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${activeModule === 'regulations'
                                            ? 'border-green-500 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                        }`}
                                >
                                    <i className="fa-solid fa-scale-balanced mr-2"></i>
                                    法規標準對照
                                </button>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-hidden flex flex-col">
                <div className="max-w-7xl mx-auto w-full h-full flex flex-col">
                    {activeModule === 'materiality' && (
                        <div className="bg-white rounded-lg shadow-lg border border-gray-200 h-full overflow-hidden flex flex-col animate-fade-in">
                            <MaterialityEditor />
                        </div>
                    )}
                    {activeModule === 'editor' && (
                        <div className="h-full flex flex-col animate-fade-in">
                            <ReportEditor />
                        </div>
                    )}
                    {activeModule === 'regulations' && (
                        <div className="h-full overflow-y-auto animate-fade-in">
                            <RegulationsExplorer />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

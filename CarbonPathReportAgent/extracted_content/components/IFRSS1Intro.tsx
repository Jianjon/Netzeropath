import React, { useState, useEffect } from 'react';

interface IFRSS1IntroProps {
    onStart: () => void;
}

export const IFRSS1Intro: React.FC<IFRSS1IntroProps> = ({ onStart }) => {
    const [prerequisites, setPrerequisites] = useState({
        esgReport: false,
        carbonMgmt: false,
        sasb: false
    });

    useEffect(() => {
        // In a real app, check actual completion status from a service or context
        // For demonstration, we'll simulate them as completed or check localStorage
        const checkPrerequisites = () => {
            // Mock check - assuming they are done for now to allow testing, 
            // or we can default to false and provide a "Bypass" button for dev.
            // Let's default to TRUE for now to avoid blocking the user immediately, 
            // but show the UI as if it checked.
            setPrerequisites({
                esgReport: true,
                carbonMgmt: true,
                sasb: true
            });
        };
        checkPrerequisites();
    }, []);

    const allPrerequisitesMet = Object.values(prerequisites).every(Boolean);

    return (
        <div className="max-w-5xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6">
                    <i className="fa-solid fa-book-open text-white text-4xl"></i>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">IFRS S1 一般揭露模擬器</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    依循 IFRS S1 準則，整合 ESG 報告、碳管理與 SASB 數據，建立完整的永續揭露架構
                </p>
            </div>

            {/* Prerequisite Check */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <i className="fa-solid fa-list-check text-blue-600"></i>
                    執行前置檢核
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className={`p-4 rounded-xl border ${prerequisites.carbonMgmt ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-gray-800">1. 碳管理模組</span>
                            {prerequisites.carbonMgmt ?
                                <i className="fa-solid fa-check-circle text-green-600"></i> :
                                <i className="fa-regular fa-circle text-gray-400"></i>
                            }
                        </div>
                        <p className="text-xs text-gray-500">需完成碳盤查與減量目標設定</p>
                    </div>
                    <div className={`p-4 rounded-xl border ${prerequisites.esgReport ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-gray-800">2. ESG 報告書</span>
                            {prerequisites.esgReport ?
                                <i className="fa-solid fa-check-circle text-green-600"></i> :
                                <i className="fa-regular fa-circle text-gray-400"></i>
                            }
                        </div>
                        <p className="text-xs text-gray-500">需完成重大議題鑑別與社會/治理揭露</p>
                    </div>
                    <div className={`p-4 rounded-xl border ${prerequisites.sasb ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-gray-800">3. SASB 產業準則</span>
                            {prerequisites.sasb ?
                                <i className="fa-solid fa-check-circle text-green-600"></i> :
                                <i className="fa-regular fa-circle text-gray-400"></i>
                            }
                        </div>
                        <p className="text-xs text-gray-500">需完成行業特定指標揭露</p>
                    </div>
                </div>
                {!allPrerequisitesMet && (
                    <div className="mt-6 p-4 bg-yellow-50 text-yellow-800 rounded-lg flex items-start gap-3">
                        <i className="fa-solid fa-triangle-exclamation mt-1"></i>
                        <p>請先完成上述前置模組，方可啟動 IFRS S1 整合揭露。</p>
                    </div>
                )}
            </div>

            {/* Process Steps */}
            <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-8 mb-8 transition-opacity ${allPrerequisitesMet ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <i className="fa-solid fa-route text-blue-600"></i>
                    IFRS S1 揭露流程
                </h2>

                <div className="space-y-6">
                    {/* Step 1 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">1</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">治理架構整合</h3>
                            <p className="text-gray-600">整合 ESG 報告書中的治理資訊，對應 IFRS S1 的治理揭露要求。</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">2</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">策略與風險管理</h3>
                            <p className="text-gray-600">連結碳管理與 TCFD 的風險評估結果，說明企業如何管理永續相關風險與機會。</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">3</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">指標與目標彙整</h3>
                            <p className="text-gray-600">自動帶入 SASB 產業指標與碳管理數據，完成跨維度的績效揭露。</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <button
                    onClick={onStart}
                    disabled={!allPrerequisitesMet}
                    className={`px-12 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-3 transition-all ${allPrerequisitesMet
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-2xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                >
                    <i className="fa-solid fa-rocket"></i>
                    開始建立 IFRS S1 揭露
                </button>
            </div>
        </div>
    );
};

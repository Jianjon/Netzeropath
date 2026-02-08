import React from 'react';

interface IFRSS2IntroProps {
    onStart: () => void;
}

export const IFRSS2Intro: React.FC<IFRSS2IntroProps> = ({ onStart }) => {
    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-6">
                    <i className="fa-solid fa-chart-line text-white text-4xl"></i>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">IFRS S2 氣候相關揭露模擬器</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    依循 IFRS S2 準則，協助您完成氣候相關財務揭露，從風險識別到財務量化，一站式完成
                </p>
            </div>

            {/* Process Steps */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <i className="fa-solid fa-route text-purple-600"></i>
                    完整流程說明
                </h2>

                <div className="space-y-6">
                    {/* Step 1 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold">
                                1
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">導入 TCFD 數據</h3>
                            <p className="text-gray-600 mb-2">
                                如果您已完成 TCFD 分析，可以直接導入數據；若尚未完成，系統將引導您進行基礎風險識別。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">TCFD 導入</span>
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">風險識別</span>
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">資產盤點</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center text-white font-bold">
                                2
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">資產財務數據輸入</h3>
                            <p className="text-gray-600 mb-2">
                                針對受影響的資產，輸入關鍵財務數據。AI 將根據產業特性提供數據建議與範圍參考。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">營收數據</span>
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">成本結構</span>
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">資產價值</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                                3
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">財務影響量化</h3>
                            <p className="text-gray-600 mb-2">
                                AI 將自動計算每個風險對資產的財務影響，包含短期、中期、長期的影響評估。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">影響計算</span>
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">時間範圍</span>
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">情境分析</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold">
                                4
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">應對策略與成本</h3>
                            <p className="text-gray-600 mb-2">
                                制定應對策略（如遷移、保險、設備升級等），並估算一次性成本與年度成本。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">策略選擇</span>
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">成本估算</span>
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">淨影響計算</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 5 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center text-white font-bold">
                                5
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">價值鏈分析</h3>
                            <p className="text-gray-600 mb-2">
                                分析氣候風險對上下游價值鏈的影響，識別供應鏈風險與機會。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">上游影響</span>
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">下游影響</span>
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">建議措施</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 6 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-white font-bold">
                                6
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">IFRS S2 報告生成</h3>
                            <p className="text-gray-600 mb-2">
                                自動生成符合 IFRS S2 準則的完整揭露報告，包含治理、策略、風險管理、指標與目標四大支柱。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">報告生成</span>
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">合規檢查</span>
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">格式匯出</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* IFRS S2 vs TCFD */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <i className="fa-solid fa-lightbulb text-purple-600"></i>
                    IFRS S2 與 TCFD 的關係
                </h2>
                <p className="text-gray-700 mb-4">
                    IFRS S2 建立在 TCFD 框架之上，但更強調<strong>財務量化</strong>與<strong>可比較性</strong>。
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/60 rounded-xl p-4">
                        <h3 className="font-bold text-gray-900 mb-2">✅ TCFD 重點</h3>
                        <ul className="text-sm text-gray-700 space-y-1">
                            <li>• 風險與機會識別</li>
                            <li>• 治理架構說明</li>
                            <li>• 策略與情境分析</li>
                        </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                        <h3 className="font-bold text-gray-900 mb-2">✅ IFRS S2 額外要求</h3>
                        <ul className="text-sm text-gray-700 space-y-1">
                            <li>• 財務影響量化（必須）</li>
                            <li>• 跨期間可比較性</li>
                            <li>• 更詳細的揭露要求</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-calculator text-purple-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">自動財務量化</h3>
                    <p className="text-gray-600 text-sm">
                        AI 根據資產數據自動計算財務影響，支援多種情境與時間範圍
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-link text-blue-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">TCFD 數據整合</h3>
                    <p className="text-gray-600 text-sm">
                        可直接導入 TCFD 分析結果，無需重複輸入風險資訊
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-check-circle text-pink-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">準則合規</h3>
                    <p className="text-gray-600 text-sm">
                        確保報告符合 IFRS S2 最新準則要求，包含所有必要揭露項目
                    </p>
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <button
                    onClick={onStart}
                    className="px-12 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all inline-flex items-center gap-3"
                >
                    <i className="fa-solid fa-rocket"></i>
                    開始建立 IFRS S2 揭露
                </button>
                <p className="text-sm text-gray-500 mt-4">預計完成時間：40-70 分鐘（含 TCFD 數據）</p>
            </div>
        </div>
    );
};

import React from 'react';

interface TCFDIntroProps {
    onStart: () => void;
}

export const TCFDIntro: React.FC<TCFDIntroProps> = ({ onStart }) => {
    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl mb-6">
                    <i className="fa-solid fa-cloud-sun-rain text-white text-4xl"></i>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">TCFD 氣候相關財務揭露模擬器</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    依循 TCFD 框架，協助您識別氣候風險與機會，並產生結構化的應對策略與財務影響分析
                </p>
            </div>

            {/* Process Steps */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <i className="fa-solid fa-route text-green-600"></i>
                    完整流程說明
                </h2>

                <div className="space-y-6">
                    {/* Step 1 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">
                                1
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">公司基本資料設定</h3>
                            <p className="text-gray-600 mb-2">
                                輸入公司產業、規模、地理位置等基本資訊，系統將根據這些資訊提供客製化的風險建議。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">產業類別</span>
                                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">公司規模</span>
                                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">營運地點</span>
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
                            <h3 className="text-lg font-bold text-gray-900 mb-2">風險與機會識別</h3>
                            <p className="text-gray-600 mb-2">
                                AI 將根據您的產業特性，自動產生相關的氣候風險與機會清單，您可以選擇適用的項目。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">轉型風險</span>
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">實體風險</span>
                                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">氣候機會</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold">
                                3
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">風險評估與優先排序</h3>
                            <p className="text-gray-600 mb-2">
                                評估每個風險的發生可能性、影響程度和時間範圍，系統將自動計算風險分數並排序。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">可能性評估</span>
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">影響程度</span>
                                <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">優先排序</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                                4
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">情境分析</h3>
                            <p className="text-gray-600 mb-2">
                                選擇氣候情境（如 2°C、4°C），AI 將模擬不同情境下的財務影響與應對策略。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">情境選擇</span>
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">影響模擬</span>
                                <span className="text-xs bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">策略建議</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 5 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold">
                                5
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">策略與行動方案</h3>
                            <p className="text-gray-600 mb-2">
                                制定具體的應對策略，包括減緩、調適措施，以及相關的成本與效益分析。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">策略制定</span>
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">成本估算</span>
                                <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">效益分析</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 6 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center text-white font-bold">
                                6
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">治理與指標設定</h3>
                            <p className="text-gray-600 mb-2">
                                設定氣候治理架構、責任分工，以及關鍵績效指標（KPI）與目標。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">治理架構</span>
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">KPI 設定</span>
                                <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full">目標制定</span>
                            </div>
                        </div>
                    </div>

                    {/* Step 7 */}
                    <div className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-white font-bold">
                                7
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">報告生成與匯出</h3>
                            <p className="text-gray-600 mb-2">
                                一鍵生成符合 TCFD 框架的完整報告，支援匯出為 PDF 或 Word 格式。
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">報告生成</span>
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">格式匯出</span>
                                <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1 rounded-full">審閱修改</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-robot text-green-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">AI 智能輔助</h3>
                    <p className="text-gray-600 text-sm">
                        根據產業特性自動產生風險清單、策略建議與財務影響分析
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-save text-blue-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">自動儲存</h3>
                    <p className="text-gray-600 text-sm">
                        所有資料即時同步至雲端，隨時可以暫停並繼續您的工作
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                        <i className="fa-solid fa-file-export text-purple-600 text-2xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">一鍵匯出</h3>
                    <p className="text-gray-600 text-sm">
                        完成後可匯出完整的 TCFD 報告，支援多種格式
                    </p>
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <button
                    onClick={onStart}
                    className="px-12 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all inline-flex items-center gap-3"
                >
                    <i className="fa-solid fa-rocket"></i>
                    開始建立 TCFD 報告
                </button>
                <p className="text-sm text-gray-500 mt-4">預計完成時間：30-60 分鐘</p>
            </div>
        </div>
    );
};

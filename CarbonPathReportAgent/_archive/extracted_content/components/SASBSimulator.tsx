import React from 'react';

export const SASBSimulator: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <div className="inline-block px-4 py-2 bg-yellow-100 border-2 border-yellow-400 rounded-lg mb-4">
                        <span className="text-yellow-800 font-bold">
                            <i className="fa-solid fa-hammer mr-2"></i>
                            開發中 (Under Development)
                        </span>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        SASB 永續會計準則模擬器
                    </h1>
                    <p className="text-gray-600">
                        Sustainability Accounting Standards Board - 行業特定永續揭露
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* 行業選擇 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-indigo-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-industry text-3xl text-indigo-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">行業分類</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                            SASB 將企業分為 11 個產業部門，77 個行業：
                        </p>
                        <ul className="text-sm text-gray-600 space-y-1">
                            <li>• 消費品 (Consumer Goods)</li>
                            <li>• 提取與礦產加工 (Extractives & Minerals Processing)</li>
                            <li>• 金融 (Financials)</li>
                            <li>• 食品與飲料 (Food & Beverage)</li>
                            <li>• 醫療保健 (Health Care)</li>
                            <li>• 基礎設施 (Infrastructure)</li>
                            <li>• 再生資源與替代能源 (Renewable Resources & Alternative Energy)</li>
                            <li>• 資源轉型 (Resource Transformation)</li>
                            <li>• 服務 (Services)</li>
                            <li>• 科技與通訊 (Technology & Communications)</li>
                            <li>• 運輸 (Transportation)</li>
                        </ul>
                    </div>

                    {/* 重大性議題 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-purple-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-list-check text-3xl text-purple-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">重大性議題</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                            SASB 識別 26 個一般性永續議題：
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                            <div>
                                <p className="font-semibold text-gray-700 mb-1">環境</p>
                                <ul className="space-y-1">
                                    <li>• GHG 排放</li>
                                    <li>• 空氣品質</li>
                                    <li>• 能源管理</li>
                                    <li>• 水資源管理</li>
                                    <li>• 廢棄物管理</li>
                                    <li>• 生態影響</li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700 mb-1">社會資本</p>
                                <ul className="space-y-1">
                                    <li>• 人權與社區關係</li>
                                    <li>• 客戶隱私</li>
                                    <li>• 數據安全</li>
                                    <li>• 產品品質與安全</li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700 mb-1">人力資本</p>
                                <ul className="space-y-1">
                                    <li>• 勞工實務</li>
                                    <li>• 員工健康與安全</li>
                                    <li>• 員工參與多樣性</li>
                                </ul>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700 mb-1">商業模式與創新</p>
                                <ul className="space-y-1">
                                    <li>• 產品設計與生命週期</li>
                                    <li>• 商業模式韌性</li>
                                    <li>• 供應鏈管理</li>
                                    <li>• 原料採購與效率</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 指標與數據 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-pink-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-chart-bar text-3xl text-pink-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">量化指標</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                            每個行業都有特定的量化指標要求：
                        </p>
                        <ul className="text-sm text-gray-600 space-y-2">
                            <li>• <strong>會計指標</strong>：可量化的 KPI（如排放量、用水量）</li>
                            <li>• <strong>活動指標</strong>：業務規模指標（如產量、員工數）</li>
                            <li>• <strong>技術協議</strong>：計算方法與定義</li>
                            <li>• <strong>揭露主題</strong>：定性描述要求</li>
                        </ul>
                    </div>

                    {/* 報告整合 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-teal-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-puzzle-piece text-3xl text-teal-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">整合應用</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                            SASB 與其他框架的整合：
                        </p>
                        <ul className="text-sm text-gray-600 space-y-2">
                            <li>• <strong>TCFD</strong>：氣候相關財務揭露</li>
                            <li>• <strong>GRI</strong>：全面性永續報告</li>
                            <li>• <strong>IFRS S1/S2</strong>：永續揭露準則</li>
                            <li>• <strong>CDP</strong>：碳揭露專案</li>
                            <li>• <strong>整合性報告</strong>：價值創造故事</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <h3 className="font-bold text-blue-900 mb-3">
                        <i className="fa-solid fa-info-circle mr-2"></i>
                        開發規劃
                    </h3>
                    <p className="text-blue-800 text-sm">
                        SASB 模擬器將提供行業特定的永續會計指標收集、計算與報告功能。
                        系統將根據用戶選擇的行業，自動顯示相關的重大性議題和量化指標要求，
                        並提供與 TCFD、IFRS S2 的整合對照，幫助企業完成符合投資人需求的永續揭露。
                    </p>
                </div>
            </div>
        </div>
    );
};

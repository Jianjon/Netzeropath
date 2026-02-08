import React from 'react';

export const SBTiSimulator: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <div className="inline-block px-4 py-2 bg-yellow-100 border-2 border-yellow-400 rounded-lg mb-4">
                        <span className="text-yellow-800 font-bold">
                            <i className="fa-solid fa-hammer mr-2"></i>
                            開發中 (Under Development)
                        </span>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        SBTi 科學基礎減量目標模擬器
                    </h1>
                    <p className="text-gray-600">
                        Science Based Targets initiative - 符合巴黎協定的減碳目標設定
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* 目標設定 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-bullseye text-3xl text-blue-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">目標設定方法</h3>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-3">
                            <li>
                                <strong className="text-gray-800">絕對減量法 (Absolute Contraction)</strong>
                                <p className="text-xs mt-1">適用於大多數企業，設定絕對排放量減少目標</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">部門脫碳法 (SDA)</strong>
                                <p className="text-xs mt-1">適用於高排放產業（鋼鐵、水泥、航空等）</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">經濟強度法 (Economic Intensity)</strong>
                                <p className="text-xs mt-1">以每單位營收或附加價值的排放量計算</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">實體強度法 (Physical Intensity)</strong>
                                <p className="text-xs mt-1">以每單位產品或服務的排放量計算</p>
                            </li>
                        </ul>
                    </div>

                    {/* 目標野心等級 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-cyan-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-temperature-arrow-down text-3xl text-cyan-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">目標野心等級</h3>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-3">
                            <li>
                                <strong className="text-gray-800">1.5°C 路徑（最高野心）</strong>
                                <p className="text-xs mt-1">• Scope 1+2：每年減少 4.2%</p>
                                <p className="text-xs">• Scope 3：每年減少 2.5%</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">遠低於 2°C 路徑</strong>
                                <p className="text-xs mt-1">• Scope 1+2：每年減少 2.5%</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">2°C 路徑（最低要求）</strong>
                                <p className="text-xs mt-1">• Scope 1+2：每年減少 2.0%</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">淨零目標 (Net-Zero)</strong>
                                <p className="text-xs mt-1">• 2050 年達成淨零排放</p>
                                <p className="text-xs">• 需包含長期深度減排 + 中和措施</p>
                            </li>
                        </ul>
                    </div>

                    {/* Scope 覆蓋要求 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-green-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-layer-group text-3xl text-green-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">範疇覆蓋要求</h3>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-3">
                            <li>
                                <strong className="text-gray-800">Scope 1 + 2（必須）</strong>
                                <p className="text-xs mt-1">• 必須涵蓋至少 95% 的 Scope 1+2 排放</p>
                                <p className="text-xs">• 目標期間：5-10 年</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">Scope 3（條件性必須）</strong>
                                <p className="text-xs mt-1">• 若 Scope 3 &gt; 40% 總排放，則必須設定目標</p>
                                <p className="text-xs">• 必須涵蓋至少 2/3 的 Scope 3 排放</p>
                                <p className="text-xs">• 目標期間：5-15 年</p>
                            </li>
                            <li>
                                <strong className="text-gray-800">旗艦類別（Flag Categories）</strong>
                                <p className="text-xs mt-1">• 類別 11（售出產品使用）</p>
                                <p className="text-xs">• 類別 15（投資）- 金融業</p>
                            </li>
                        </ul>
                    </div>

                    {/* 驗證流程 */}
                    <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-purple-500">
                        <div className="flex items-center mb-4">
                            <i className="fa-solid fa-certificate text-3xl text-purple-600 mr-4"></i>
                            <h3 className="text-xl font-bold text-gray-800">目標驗證流程</h3>
                        </div>
                        <ol className="text-sm text-gray-600 space-y-2">
                            <li><strong>1. 承諾 (Commit)</strong> - 公開承諾設定 SBTi 目標</li>
                            <li><strong>2. 提交 (Submit)</strong> - 提交目標至 SBTi 審核（6-12個月內）</li>
                            <li><strong>3. 驗證 (Validate)</strong> - SBTi 技術團隊審核目標</li>
                            <li><strong>4. 公告 (Announce)</strong> - 目標通過驗證後公開發布</li>
                            <li><strong>5. 揭露 (Disclose)</strong> - 每年揭露進度（CDP 或永續報告）</li>
                        </ol>
                        <div className="mt-4 p-3 bg-purple-50 rounded">
                            <p className="text-xs text-purple-800">
                                <i className="fa-solid fa-clock mr-1"></i>
                                <strong>時間要求：</strong>承諾後 24 個月內必須完成目標驗證
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <h3 className="font-bold text-blue-900 mb-3">
                        <i className="fa-solid fa-info-circle mr-2"></i>
                        開發規劃
                    </h3>
                    <p className="text-blue-800 text-sm mb-3">
                        SBTi 模擬器將提供完整的科學基礎減量目標設定工具，包括：
                    </p>
                    <ul className="text-blue-800 text-sm space-y-1">
                        <li>• <strong>自動計算工具</strong>：根據產業和方法學自動計算減量目標</li>
                        <li>• <strong>情境模擬</strong>：比較不同野心等級（1.5°C vs 2°C）的減量路徑</li>
                        <li>• <strong>Scope 3 分析</strong>：識別重大類別並設定相應目標</li>
                        <li>• <strong>進度追蹤</strong>：年度排放數據輸入與目標達成率監控</li>
                        <li>• <strong>驗證準備</strong>：生成符合 SBTi 要求的目標提交文件</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

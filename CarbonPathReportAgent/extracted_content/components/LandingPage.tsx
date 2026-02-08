import React from 'react';

export const LandingPage: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
            {/* Navigation */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                                <i className="fa-solid fa-leaf text-white text-xl"></i>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">NetZeroPath</h1>
                                <p className="text-xs text-gray-600">ESG × AI 平台</p>
                            </div>
                        </div>
                        <button
                            onClick={onGetStarted}
                            className="px-6 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                        >
                            開始使用
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 md:py-32">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-gray-200">
                        <i className="fa-solid fa-sparkles text-purple-600"></i>
                        <span className="text-sm font-medium text-gray-700">AI 驅動的永續管理平台</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        AI 驅動的<br />
                        <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                            ESG 與 IFRS 模擬平台
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
                        以新世代 AI 工具為核心，協助企業快速掌握永續報告脈絡，從重大議題識別、IFRS S2 氣候揭露到 ESG 指標追蹤，一站式完成永續轉型所需的關鍵流程。
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <button
                            onClick={onGetStarted}
                            className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl transition-all text-lg"
                        >
                            <i className="fa-solid fa-rocket mr-2"></i>
                            探索我們的工具
                        </button>
                        <a
                            href="#features"
                            className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold hover:shadow-lg transition-all text-lg border border-gray-200"
                        >
                            <i className="fa-solid fa-circle-info mr-2"></i>
                            了解更多
                        </a>
                    </div>

                    <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check-circle text-green-600"></i>
                            <span>免費使用</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check-circle text-green-600"></i>
                            <span>AI 輔助</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check-circle text-green-600"></i>
                            <span>即時生成</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="bg-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">關於 NetZeroPath 平台</h2>
                            <p className="text-xl text-gray-600">
                                專業的 ESG 與永續策略輔助平台，透過 AI、資料分析與情境模擬，<br />
                                協助使用者以更低門檻、更高效率的方式完成永續資訊揭露。
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200">
                                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                                    <i className="fa-solid fa-sitemap text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">建立永續管理邏輯</h3>
                                <p className="text-gray-700">
                                    透過互動式引導與 AI 顧問，逐步完成重大議題判定、利害關係人溝通與各面向治理架構設定。
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
                                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                                    <i className="fa-solid fa-chart-line text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">快速生成 IFRS 揭露</h3>
                                <p className="text-gray-700">
                                    依循 IFRS S2 準則，模擬氣候風險與機會，並產生具結構性的財務影響分析與揭露草稿。
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200">
                                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-4">
                                    <i className="fa-solid fa-chart-line text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">自動化數據蒐集</h3>
                                <p className="text-gray-700">
                                    協助建立初步 KPI、追蹤資料架構與行動建議，為永續報告書的撰寫奠定基礎。
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl border border-indigo-200">
                                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
                                    <i className="fa-solid fa-lightbulb text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">策略工具而非負擔</h3>
                                <p className="text-gray-700">
                                    透過 AI，使永續不只是"交差"，而是"創造價值"的策略工具。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">六大核心模組</h2>
                            <p className="text-xl text-gray-600">依據國際準則打造的完整永續管理生態系</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {/* Module 0 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    已上線
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🏢</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">專案管理 (Project Nexus)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    建立公司基礎資料檔案，作為所有模組的資料來源。自動分析官網與文件。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: Profile Manager, Website Analyzer
                                </div>
                            </div>

                            {/* Module 1 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group border-2 border-dashed border-gray-200">
                                <div className="absolute top-0 right-0 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    開發中
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🌫️</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">碳管理 (Carbon Management)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    從盤查到中和的完整循環。支援 ISO 14064-1, ISO 14067, SBTi, CBAM。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: 碳盤查, 碳足跡, 減量目標, 碳費申報
                                </div>
                            </div>

                            {/* Module 2 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group border-2 border-dashed border-gray-200">
                                <div className="absolute top-0 right-0 bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    開發中
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">📝</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">ESG 報告書 (ESG Report)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    符合 GRI 標準的完整報告書編製。涵蓋重大性鑑別與 E/S/G 各章節撰寫。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: 重大性分析, 績效追蹤, 第三方確信
                                </div>
                            </div>

                            {/* Module 3 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    已上線
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">📊</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">永續揭露準則 (SASB + S1)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    產出符合 IFRS S1 的永續相關財務資訊揭露。整合 SASB 產業指標。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: SASB 產業分類, S1 四大支柱揭露
                                </div>
                            </div>

                            {/* Module 4 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    已上線
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">⛈️</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">氣候財務揭露 (TCFD + S2)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    氣候風險財務量化與情境分析。產出符合 TCFD 與 IFRS S2 的報告。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: 風險矩陣, 財務衝擊量化, 氣候韌性評估
                                </div>
                            </div>

                            {/* Module 5 */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    已上線
                                </div>
                                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🎓</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">AI 教學 (AI Learning)</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    提供客製化的 ESG/永續知識學習路徑。Notion 風格互動式教學。
                                </p>
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                    包含: 個人化課程, 情境模擬測驗
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Disclaimer Section */}
            <section className="bg-yellow-50 border-y border-yellow-200 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-start gap-4">
                            <i className="fa-solid fa-triangle-exclamation text-yellow-600 text-2xl mt-1"></i>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">免責聲明</h3>
                                <p className="text-gray-700 mb-3">
                                    NetZeroPath 平台所提供之所有 AI 輔助內容，皆為依據使用者輸入資訊即時生成，僅供學習、內部討論與初步規劃參考。
                                </p>
                                <ul className="space-y-1 text-gray-700 text-sm">
                                    <li>• 不具法律效力</li>
                                    <li>• 不構成任何審計、查證或合規保證</li>
                                    <li>• 不代表任何政府或第三方機關立場</li>
                                </ul>
                                <p className="text-gray-600 text-sm mt-3">
                                    在正式導入永續管理制度、對外揭露或評鑑之前，建議使用者與具專業資格的顧問、審計機構或法遵團隊進行進一步確認。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-8 mb-8">
                            {/* Brand */}
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                                        <i className="fa-solid fa-leaf text-white"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">NetZeroPath</h3>
                                        <p className="text-sm text-gray-400">ESG × AI 平台</p>
                                    </div>
                                </div>
                                <p className="text-gray-400 text-sm">
                                    以 AI 推動永續知識轉譯與實務落地，期待與您一同打造兼具策略與實踐的永續藍圖。
                                </p>
                            </div>

                            {/* Quick Links */}
                            <div>
                                <h4 className="font-bold mb-4">快速連結</h4>
                                <ul className="space-y-2 text-gray-400 text-sm">
                                    <li><a href="#about" className="hover:text-white transition-colors">關於我們</a></li>
                                    <li><a href="#features" className="hover:text-white transition-colors">功能介紹</a></li>
                                    <li><button onClick={onGetStarted} className="hover:text-white transition-colors">開始使用</button></li>
                                </ul>
                            </div>

                            {/* Contact */}
                            <div>
                                <h4 className="font-bold mb-4">聯絡我們</h4>
                                <div className="space-y-3 text-gray-400 text-sm">
                                    <div className="flex items-center gap-2">
                                        <i className="fa-solid fa-user"></i>
                                        <span>Jon Chang（平台主理人）</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <i className="fa-solid fa-envelope"></i>
                                        <a href="mailto:jonchang1980@gmail.com" className="hover:text-white transition-colors">
                                            jonchang1980@gmail.com
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <i className="fa-brands fa-line"></i>
                                        <span>LINE: jonchang54</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
                            <p>© {new Date().getFullYear()} NetZeroPath. All rights reserved.</p>
                            <p className="mt-2">讓永續不再複雜。讓決策更有方向。</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

import React, { useState } from 'react';
import { SBTiSimulator } from './SBTiSimulator';

export const CarbonManagementSimulator: React.FC<{ initialProfile?: any }> = ({ initialProfile }) => {
    const [activeTab, setActiveTab] = useState<'inventory' | 'footprint' | 'neutrality' | 'sbti' | 'reduction'>('inventory');
    const [inventorySubTab, setInventorySubTab] = useState<'scope12' | 'scope3'>('scope12');

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        全方位碳管理平台
                    </h1>
                    <p className="text-gray-600">
                        整合 ISO 14064-1 盤查、ISO 14067 足跡、SBTi 目標與碳中和路徑
                    </p>
                </div>

                {/* Main Tab Navigation */}
                <div className="flex flex-wrap border-b border-gray-300 mb-8 bg-white rounded-t-xl shadow-sm overflow-hidden">
                    <button
                        onClick={() => setActiveTab('inventory')}
                        className={`flex-1 py-4 px-4 font-bold transition-all border-b-4 flex items-center justify-center gap-2 ${activeTab === 'inventory'
                            ? 'border-blue-600 text-blue-700 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-blue-600 hover:bg-gray-50'
                            }`}
                    >
                        <i className="fa-solid fa-list-check"></i>
                        碳盤查 (Inventory)
                    </button>
                    <button
                        onClick={() => setActiveTab('footprint')}
                        className={`flex-1 py-4 px-4 font-bold transition-all border-b-4 flex items-center justify-center gap-2 ${activeTab === 'footprint'
                            ? 'border-green-600 text-green-700 bg-green-50'
                            : 'border-transparent text-gray-500 hover:text-green-600 hover:bg-gray-50'
                            }`}
                    >
                        <i className="fa-solid fa-shoe-prints"></i>
                        碳足跡 (Footprint)
                    </button>
                    <button
                        onClick={() => setActiveTab('sbti')}
                        className={`flex-1 py-4 px-4 font-bold transition-all border-b-4 flex items-center justify-center gap-2 ${activeTab === 'sbti'
                            ? 'border-cyan-600 text-cyan-700 bg-cyan-50'
                            : 'border-transparent text-gray-500 hover:text-cyan-600 hover:bg-gray-50'
                            }`}
                    >
                        <i className="fa-solid fa-bullseye"></i>
                        SBTi 目標
                    </button>
                    <button
                        onClick={() => setActiveTab('reduction')}
                        className={`flex-1 py-4 px-4 font-bold transition-all border-b-4 flex items-center justify-center gap-2 ${activeTab === 'reduction'
                            ? 'border-orange-600 text-orange-700 bg-orange-50'
                            : 'border-transparent text-gray-500 hover:text-orange-600 hover:bg-gray-50'
                            }`}
                    >
                        <i className="fa-solid fa-arrow-trend-down"></i>
                        碳減量 (Reduction)
                    </button>
                    <button
                        onClick={() => setActiveTab('neutrality')}
                        className={`flex-1 py-4 px-4 font-bold transition-all border-b-4 flex items-center justify-center gap-2 ${activeTab === 'neutrality'
                            ? 'border-purple-600 text-purple-700 bg-purple-50'
                            : 'border-transparent text-gray-500 hover:text-purple-600 hover:bg-gray-50'
                            }`}
                    >
                        <i className="fa-solid fa-scale-balanced"></i>
                        碳中和 (Neutrality)
                    </button>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-b-xl shadow-sm min-h-[600px]">

                    {/* 1. Carbon Inventory (ISO 14064-1) */}
                    {activeTab === 'inventory' && (
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">ISO 14064-1 溫室氣體盤查</h2>
                                <div className="flex bg-gray-100 rounded-lg p-1">
                                    <button
                                        onClick={() => setInventorySubTab('scope12')}
                                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inventorySubTab === 'scope12' ? 'bg-white shadow text-blue-700' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        範疇一 & 二
                                    </button>
                                    <button
                                        onClick={() => setInventorySubTab('scope3')}
                                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${inventorySubTab === 'scope3' ? 'bg-white shadow text-green-700' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        範疇三 (價值鏈)
                                    </button>
                                </div>
                            </div>

                            {inventorySubTab === 'scope12' ? (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="p-6 bg-orange-50 rounded-xl border border-orange-100">
                                            <div className="flex items-center mb-4">
                                                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                                                    <i className="fa-solid fa-fire text-orange-600"></i>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-800">範疇一：直接排放</h3>
                                            </div>
                                            <ul className="space-y-3 text-sm text-gray-600">
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">固定燃燒源</strong>
                                                        <p>鍋爐、發電機、加熱爐等設備燃料燃燒</p>
                                                    </div>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">移動燃燒源</strong>
                                                        <p>公務車、堆高機、運輸車輛等燃料使用</p>
                                                    </div>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">逸散排放源</strong>
                                                        <p>冷氣冷媒、化糞池、滅火器等逸散氣體</p>
                                                    </div>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">製程排放源</strong>
                                                        <p>生產過程中化學反應產生的溫室氣體</p>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
                                            <div className="flex items-center mb-4">
                                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                                    <i className="fa-solid fa-bolt text-blue-600"></i>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-800">範疇二：能源間接排放</h3>
                                            </div>
                                            <ul className="space-y-3 text-sm text-gray-600">
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">外購電力</strong>
                                                        <p>向台電或其他售電業購買之電力</p>
                                                    </div>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <i className="fa-solid fa-check text-green-500 mt-1"></i>
                                                    <div>
                                                        <strong className="text-gray-900">外購蒸汽/熱能</strong>
                                                        <p>工業區或園區統一供應之蒸汽或熱能</p>
                                                    </div>
                                                </li>
                                            </ul>
                                            <div className="mt-4 p-3 bg-white rounded-lg border border-blue-100 text-xs text-blue-800">
                                                <i className="fa-solid fa-info-circle mr-1"></i>
                                                支援「地點別 (Location-based)」與「市場別 (Market-based)」雙軌計算
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6 animate-fade-in">
                                    <div className="p-6 bg-green-50 rounded-xl border border-green-100 mb-6">
                                        <h3 className="text-lg font-bold text-gray-800 mb-2">範疇三：價值鏈排放 (15項類別)</h3>
                                        <p className="text-sm text-gray-600">涵蓋上游供應鏈與下游產品使用/處置產生的間接排放，通常佔企業總排放的 70% 以上。</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="font-bold text-gray-700 mb-3 border-b pb-2">上游活動 (Upstream)</h4>
                                            <ul className="space-y-2 text-sm text-gray-600">
                                                <li>1. 購買的商品與服務</li>
                                                <li>2. 資本商品 (設備/廠房)</li>
                                                <li>3. 燃料與能源相關活動 (未含於 Scope 1,2)</li>
                                                <li>4. 上游運輸與配送</li>
                                                <li>5. 營運產生之廢棄物</li>
                                                <li>6. 商務旅行</li>
                                                <li>7. 員工通勤</li>
                                                <li>8. 上游租賃資產</li>
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-700 mb-3 border-b pb-2">下游活動 (Downstream)</h4>
                                            <ul className="space-y-2 text-sm text-gray-600">
                                                <li>9. 下游運輸與配送</li>
                                                <li>10. 售出產品之加工</li>
                                                <li>11. 售出產品之使用 (重要!)</li>
                                                <li>12. 售出產品之終處置</li>
                                                <li>13. 下游租賃資產</li>
                                                <li>14. 特許經營 (加盟店)</li>
                                                <li>15. 投資 (金融業適用)</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* 2. Carbon Footprint (ISO 14067) */}
                    {activeTab === 'footprint' && (
                        <div className="p-8 text-center animate-fade-in">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i className="fa-solid fa-shoe-prints text-green-600 text-3xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">ISO 14067 產品碳足跡</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                                計算產品從「搖籃到大門 (Cradle-to-Gate)」或「搖籃到墳墓 (Cradle-to-Grave)」生命週期各階段的碳排放量。
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-left max-w-4xl mx-auto">
                                <div className="p-4 border rounded-lg bg-gray-50">
                                    <div className="font-bold text-gray-800 mb-1">1. 原料取得</div>
                                    <div className="text-xs text-gray-500">開採、種植、運輸</div>
                                </div>
                                <div className="flex items-center justify-center text-gray-400">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                                <div className="p-4 border rounded-lg bg-gray-50">
                                    <div className="font-bold text-gray-800 mb-1">2. 製造生產</div>
                                    <div className="text-xs text-gray-500">加工、組裝、包裝</div>
                                </div>
                                <div className="flex items-center justify-center text-gray-400">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </div>
                                <div className="p-4 border rounded-lg bg-gray-50">
                                    <div className="font-bold text-gray-800 mb-1">3. 配送銷售</div>
                                    <div className="text-xs text-gray-500">倉儲、物流、零售</div>
                                </div>
                            </div>

                            <div className="mt-12 p-6 bg-yellow-50 rounded-xl border border-yellow-200 inline-block">
                                <h3 className="font-bold text-yellow-800 mb-2">
                                    <i className="fa-solid fa-hammer mr-2"></i>
                                    功能開發中
                                </h3>
                                <p className="text-sm text-yellow-700">
                                    產品碳足跡計算模組正在建置中，將支援 BOM 表匯入與係數自動匹配。
                                </p>
                            </div>
                        </div>
                    )}

                    {/* 3. SBTi */}
                    {activeTab === 'sbti' && (
                        <div className="animate-fade-in">
                            <SBTiSimulator />
                        </div>
                    )}

                    {/* 4. Carbon Reduction */}
                    {activeTab === 'reduction' && (
                        <div className="p-8 animate-fade-in">
                            <div className="text-center mb-8">
                                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i className="fa-solid fa-arrow-trend-down text-orange-600 text-3xl"></i>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">減量路徑規劃 (Decarbonization)</h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    透過 MACC (邊際減量成本曲線) 分析，找出最具成本效益的減碳措施。
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                                <div className="p-6 border rounded-xl hover:shadow-md transition-shadow">
                                    <h3 className="font-bold text-gray-800 mb-2">能源效率提升</h3>
                                    <p className="text-sm text-gray-600 mb-4">設備汰舊換新、製程優化、能源管理系統 (EMS)</p>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                                    </div>
                                    <div className="mt-2 text-xs text-green-600 font-medium">高成本效益</div>
                                </div>
                                <div className="p-6 border rounded-xl hover:shadow-md transition-shadow">
                                    <h3 className="font-bold text-gray-800 mb-2">再生能源替代</h3>
                                    <p className="text-sm text-gray-600 mb-4">自建太陽能、簽署 PPA、購買綠電憑證 (REC)</p>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                    </div>
                                    <div className="mt-2 text-xs text-yellow-600 font-medium">中等成本效益</div>
                                </div>
                                <div className="p-6 border rounded-xl hover:shadow-md transition-shadow">
                                    <h3 className="font-bold text-gray-800 mb-2">低碳技術轉型</h3>
                                    <p className="text-sm text-gray-600 mb-4">碳捕捉 (CCUS)、氫能應用、電氣化</p>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                                    </div>
                                    <div className="mt-2 text-xs text-red-600 font-medium">高成本 / 長期規劃</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 5. Carbon Neutrality */}
                    {activeTab === 'neutrality' && (
                        <div className="p-8 text-center animate-fade-in">
                            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i className="fa-solid fa-scale-balanced text-purple-600 text-3xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">碳中和與抵換 (Carbon Neutrality)</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                                依據 PAS 2060 或 ISO 14068 標準，針對剩餘排放進行高品質碳權抵換，達成碳中和宣告。
                            </p>

                            <div className="max-w-3xl mx-auto bg-gray-50 rounded-xl p-8 border border-gray-200">
                                <h3 className="font-bold text-gray-800 mb-4">碳中和四部曲</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">1</div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-800">承諾 (Commitment)</div>
                                            <div className="text-sm text-gray-600">宣告碳中和目標年與範疇</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">2</div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-800">減量 (Reduction)</div>
                                            <div className="text-sm text-gray-600">優先實施減量措施，證明減量績效</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">3</div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-800">抵換 (Offsetting)</div>
                                            <div className="text-sm text-gray-600">購買並註銷高品質碳權 (VCS, Gold Standard)</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">4</div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-800">宣告 (Declaration)</div>
                                            <div className="text-sm text-gray-600">第三方查證並發布碳中和聲明</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


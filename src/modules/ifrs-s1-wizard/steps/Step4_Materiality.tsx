import React, { useState } from 'react';
import { useS1 } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { ArrowUp, ArrowRight, ArrowDown, Info } from 'lucide-react';

const Step4_Materiality: React.FC = () => {
    const { data, updateRisk } = useS1();
    const { state } = useModule();

    // S1 defines materiality as information that could reasonably be expected to influence investor decisions.

    return (
        <div className="step-4-materiality space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">重大性評估 (Materiality)</h2>
                <p className="text-slate-600">
                    根據 IFRS S1 定義，篩選出對投資人決策具重大影響的風險與機會。
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* Material Risks */}
                <div className="bg-white rounded-xl border border-indigo-200 p-6">
                    <div className="flex items-center justify-between mb-4 border-b border-indigo-100 pb-2">
                        <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                            <ArrowUp className="w-5 h-5" />
                            具財務重大性 (Material)
                        </h3>
                        <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">
                            會納入報告
                        </span>
                    </div>

                    <div className="space-y-3">
                        {data.risks.filter(r => r.isMaterial).length > 0 ? (
                            data.risks.filter(r => r.isMaterial).map(risk => (
                                <div key={risk.id} className="p-4 bg-indigo-50 rounded-lg flex justify-between items-center group hover:bg-indigo-100 transition-colors">
                                    <div>
                                        <p className="font-bold text-slate-800">{risk.name}</p>
                                        <p className="text-xs text-slate-500">衝擊分數: {risk.impact * risk.likelihood}</p>
                                    </div>
                                    <button
                                        onClick={() => updateRisk(risk.id, { isMaterial: false })}
                                        className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded text-slate-600 hover:text-red-600 hover:border-red-200"
                                    >
                                        排除 ▼
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-400 text-center py-4">無重大風險</p>
                        )}
                    </div>
                </div>

                {/* Non-Material Risks */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 opacity-80">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-2">
                        <h3 className="font-bold text-slate-700 flex items-center gap-2">
                            <ArrowDown className="w-5 h-5" />
                            非重大 (Immaterial)
                        </h3>
                        <span className="bg-slate-200 text-slate-600 px-2 py-1 rounded text-xs">
                            僅內部追蹤
                        </span>
                    </div>

                    <div className="space-y-3">
                        {data.risks.filter(r => !r.isMaterial).length > 0 ? (
                            data.risks.filter(r => !r.isMaterial).map(risk => (
                                <div key={risk.id} className="p-4 bg-white rounded-lg flex justify-between items-center border border-slate-200">
                                    <div>
                                        <p className="font-medium text-slate-600">{risk.name}</p>
                                    </div>
                                    <button
                                        onClick={() => updateRisk(risk.id, { isMaterial: true })}
                                        className="text-xs px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded text-indigo-600 hover:bg-indigo-100"
                                    >
                                        納入 ▲
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-400 text-center py-4">無排除項目</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start border border-blue-100">
                <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <p className="font-bold mb-1">重大性判斷標準</p>
                    <p>
                        若省略、錯誤陳述或模糊該資訊，可合理預期將影響通用目的財務報告主要使用者之決策，則該資訊具重大性。
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Step4_Materiality;

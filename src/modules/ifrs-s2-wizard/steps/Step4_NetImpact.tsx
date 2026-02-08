import React, { useState, useEffect } from 'react';
import { useS2 } from '../context/S2Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { TrendingDown, RefreshCw, Percent } from 'lucide-react';

const Step4_NetImpact: React.FC = () => {
    const { data, calculateNetImpacts, setDiscountRate, addUnknownItem } = useS2();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isCalculating, setIsCalculating] = useState(false);

    const handleCalculate = async () => {
        setIsCalculating(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        calculateNetImpacts();
        setIsCalculating(false);

        addAssistantMessage(
            `已完成淨影響分析！\n\n**計算說明**：\n- 淨影響 = 風險損失 - 策略成本\n- NPV 採用 ${(data.discountRate * 100).toFixed(0)}% 折現率\n- 計算期間為 5 年`,
            { stepId: state.currentStep, agentName: 'NetImpactAgent' }
        );
    };

    useEffect(() => {
        if (data.financialImpacts.length > 0 || data.strategyCosts.length > 0) {
            calculateNetImpacts();
        }
    }, []);

    return (
        <div className="step-4-net-impact space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">淨影響分析</h2>
                <p className="text-slate-600">
                    綜合分析氣候風險損失與策略投資的淨財務影響。
                </p>
            </div>

            {/* Discount Rate */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-2 text-slate-700 mb-4">
                    <Percent className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold">折現率設定</h3>
                </div>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="0.03"
                        max="0.15"
                        step="0.01"
                        value={data.discountRate}
                        onChange={(e) => setDiscountRate(parseFloat(e.target.value))}
                        className="flex-1 accent-blue-600"
                    />
                    <span className="text-lg font-bold text-blue-700 w-16 text-center">
                        {(data.discountRate * 100).toFixed(0)}%
                    </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                    用於計算未來現金流的淨現值 (NPV)，通常使用公司的加權平均資金成本 (WACC)
                </p>
            </div>

            {/* Calculate Button */}
            <button
                onClick={handleCalculate}
                disabled={isCalculating}
                className={`
                    w-full flex items-center justify-center gap-2 p-4 rounded-xl font-medium
                    ${isCalculating
                        ? 'bg-teal-200 text-teal-700 cursor-wait'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }
                `}
            >
                {isCalculating ? (
                    <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        計算中...
                    </>
                ) : (
                    <>
                        <TrendingDown className="w-5 h-5" />
                        計算淨影響
                    </>
                )}
            </button>

            {/* Results */}
            {data.netImpacts.length > 0 && (
                <div className="space-y-4">
                    {data.netImpacts.map((result) => (
                        <div
                            key={result.scenarioType}
                            className={`rounded-xl border-2 p-6 ${result.scenarioType === 'lowCarbon'
                                    ? 'bg-green-50 border-green-200'
                                    : 'bg-red-50 border-red-200'
                                }`}
                        >
                            <h3 className={`font-semibold mb-4 ${result.scenarioType === 'lowCarbon' ? 'text-green-900' : 'text-red-900'
                                }`}>
                                {result.scenarioType === 'lowCarbon' ? '1.5°C 低碳情境' : '>2.7°C 高碳情境'}
                            </h3>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="p-4 bg-white rounded-lg">
                                    <p className="text-sm text-slate-500">風險總損失</p>
                                    <p className="text-xl font-bold text-red-600">
                                        ${result.totalRiskImpact.toLocaleString()}
                                    </p>
                                </div>
                                <div className="p-4 bg-white rounded-lg">
                                    <p className="text-sm text-slate-500">策略總成本</p>
                                    <p className="text-xl font-bold text-blue-600">
                                        ${result.totalStrategyCost.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className={`p-4 rounded-lg ${result.netImpact < 0 ? 'bg-red-100' : 'bg-green-100'
                                    }`}>
                                    <p className="text-sm text-slate-600">淨影響</p>
                                    <p className={`text-2xl font-bold ${result.netImpact < 0 ? 'text-red-700' : 'text-green-700'
                                        }`}>
                                        ${result.netImpact.toLocaleString()}
                                    </p>
                                </div>
                                <div className={`p-4 rounded-lg ${result.npvAtDiscountRate < 0 ? 'bg-orange-100' : 'bg-teal-100'
                                    }`}>
                                    <p className="text-sm text-slate-600">NPV @ {(data.discountRate * 100).toFixed(0)}%</p>
                                    <p className={`text-2xl font-bold ${result.npvAtDiscountRate < 0 ? 'text-orange-700' : 'text-teal-700'
                                        }`}>
                                        ${Math.round(result.npvAtDiscountRate).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                    💡 淨現值 (NPV) 為正表示策略投資的長期效益大於成本，為財務可行方案。
                </p>
            </div>
        </div>
    );
};

export default Step4_NetImpact;

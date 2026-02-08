import React from 'react';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';
import { FileText, Target, ArrowRight } from 'lucide-react';

export const Scope12Act: React.FC = () => {
    const contextData = {
        phase: 'Act',
        status: 'Pending'
    };

    return (
        <BaseModuleWrapper
            moduleId="CARBON_SCOPE_1_2"
            moduleName="範疇一 & 二盤查 - 行動階段"
            initialData={contextData}
        >
            <div className="max-w-4xl mx-auto pb-20">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">行動 (Act)</h2>
                    <p className="text-gray-600">生成盤查報告書，並設定減量目標。</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Report Generation */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">生成盤查報告書</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            自動彙整盤查數據、係數來源與不確定性分析，產出符合 ISO 14064-1 要求之報告草稿。
                        </p>
                        <div className="flex items-center text-blue-600 font-medium text-sm">
                            立即生成 <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>

                    {/* Target Setting */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <Target className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">設定減量目標</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            基於基準年排放量，設定短中長期減量路徑 (SBTi)。
                        </p>
                        <div className="flex items-center text-green-600 font-medium text-sm">
                            前往設定 <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                </div>
            </div>
        </BaseModuleWrapper>
    );
};

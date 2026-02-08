import React, { useEffect, useState } from 'react';
import { ProjectMemory } from '../../types/ProjectMemory';
import { ProjectMemoryService } from '../../services/ProjectMemoryService';
import {
    TrendingUp,
    Leaf,
    ShieldAlert,
    BookOpen
} from 'lucide-react';

interface ModuleSummaryCardsProps {
    companyId: string;
}

export const ModuleSummaryCards: React.FC<ModuleSummaryCardsProps> = ({ companyId }) => {
    const [summaries, setSummaries] = useState<ProjectMemory['summaries']>({});

    useEffect(() => {
        const fetchMemory = async () => {
            const memory = await ProjectMemoryService.getMemory(companyId);
            setSummaries(memory.summaries);
        };
        fetchMemory();
    }, [companyId]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Carbon Management Summary */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-green-200 transition-colors group">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
                        <Leaf className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-xs font-medium text-gray-400">碳管理</span>
                </div>
                <div>
                    <p className="text-sm text-gray-500">總排放量 (Scope 1+2+3)</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {summaries.carbon?.totalEmissions || '--'}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        最後更新: {summaries.carbon?.lastInventoryDate
                            ? new Date(summaries.carbon.lastInventoryDate).toLocaleDateString()
                            : '尚未盤查'}
                    </p>
                </div>
            </div>

            {/* ESG Report Summary */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-blue-200 transition-colors group">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-xs font-medium text-gray-400">ESG 報告</span>
                </div>
                <div>
                    <p className="text-sm text-gray-500">報告完成度</p>
                    <div className="flex items-end space-x-2 mt-1">
                        <p className="text-2xl font-bold text-gray-900">
                            {summaries.esg?.reportProgress || 0}%
                        </p>
                        <div className="w-full bg-gray-100 h-2 rounded-full mb-1.5 ml-2">
                            <div
                                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${summaries.esg?.reportProgress || 0}%` }}
                            />
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                        重大議題: {summaries.esg?.materialTopics?.length || 0} 項
                    </p>
                </div>
            </div>

            {/* TCFD Summary */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-amber-200 transition-colors group">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-amber-50 rounded-lg group-hover:bg-amber-100 transition-colors">
                        <ShieldAlert className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-xs font-medium text-gray-400">TCFD 氣候風險</span>
                </div>
                <div>
                    <p className="text-sm text-gray-500">高風險項目</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {summaries.tcfd?.topRisks?.length || 0}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        情境模擬: {summaries.tcfd?.scenariosRun || 0} 次
                    </p>
                </div>
            </div>

            {/* AI Learning Summary */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-purple-200 transition-colors group">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
                        <BookOpen className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-xs font-medium text-gray-400">AI 學習進度</span>
                </div>
                <div>
                    <p className="text-sm text-gray-500">已完成單元</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                        {summaries.learning?.completedUnits || 0}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                        當前等級: {summaries.learning?.currentLevel || '新手入門'}
                    </p>
                </div>
            </div>
        </div>
    );
};

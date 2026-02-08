import React from 'react';
import { useSASB } from '../context/SASBContext';
import { useModule } from '../../../contexts/ModuleContext';
import { AlertCircle, ArrowUp, Minus, ArrowDown } from 'lucide-react';

const Step3_Priority: React.FC = () => {
    const { data, updateTopic } = useSASB();
    const { state } = useModule();

    const selectedTopics = data.topics.filter(t => t.isMaterial);

    return (
        <div className="step-3-priority space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">議題優先級</h2>
                <p className="text-slate-600">
                    評估各項重大議題對公司的營運與財務衝擊程度，以決定管理優先順序。
                </p>
            </div>

            {selectedTopics.length === 0 ? (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    <p className="text-amber-800">請先返回上一步選擇重大議題。</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* High Priority Column */}
                    <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                        <div className="flex items-center gap-2 mb-4 text-red-800 font-bold border-b border-red-200 pb-2">
                            <ArrowUp className="w-5 h-5" />
                            高優先級
                            <span className="text-xs font-normal ml-auto bg-white px-2 py-1 rounded-full">
                                {selectedTopics.filter(t => t.priority === 'high').length}
                            </span>
                        </div>
                        <div className="space-y-3 min-h-[200px]">
                            {selectedTopics.filter(t => t.priority === 'high').map(topic => (
                                <div key={topic.id} className="bg-white p-3 rounded-lg shadow-sm border border-red-100">
                                    <p className="font-medium text-slate-800 mb-2">{topic.name}</p>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => updateTopic(topic.id, { priority: 'medium' })}
                                            className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-600"
                                            title="降為中優先級"
                                        >
                                            ▼ 降級
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Medium Priority Column */}
                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                        <div className="flex items-center gap-2 mb-4 text-amber-800 font-bold border-b border-amber-200 pb-2">
                            <Minus className="w-5 h-5" />
                            中優先級
                            <span className="text-xs font-normal ml-auto bg-white px-2 py-1 rounded-full">
                                {selectedTopics.filter(t => t.priority === 'medium').length}
                            </span>
                        </div>
                        <div className="space-y-3 min-h-[200px]">
                            {selectedTopics.filter(t => t.priority === 'medium').map(topic => (
                                <div key={topic.id} className="bg-white p-3 rounded-lg shadow-sm border border-amber-100">
                                    <p className="font-medium text-slate-800 mb-2">{topic.name}</p>
                                    <div className="flex gap-1 justify-between">
                                        <button
                                            onClick={() => updateTopic(topic.id, { priority: 'high' })}
                                            className="text-xs px-2 py-1 bg-red-100 hover:bg-red-200 rounded text-red-600"
                                            title="升為高優先級"
                                        >
                                            ▲ 升級
                                        </button>
                                        <button
                                            onClick={() => updateTopic(topic.id, { priority: 'low' })}
                                            className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-600"
                                            title="降為低優先級"
                                        >
                                            ▼ 降級
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Low Priority Column */}
                    <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                        <div className="flex items-center gap-2 mb-4 text-green-800 font-bold border-b border-green-200 pb-2">
                            <ArrowDown className="w-5 h-5" />
                            低優先級
                            <span className="text-xs font-normal ml-auto bg-white px-2 py-1 rounded-full">
                                {selectedTopics.filter(t => t.priority === 'low').length}
                            </span>
                        </div>
                        <div className="space-y-3 min-h-[200px]">
                            {selectedTopics.filter(t => t.priority === 'low').map(topic => (
                                <div key={topic.id} className="bg-white p-3 rounded-lg shadow-sm border border-green-100">
                                    <p className="font-medium text-slate-800 mb-2">{topic.name}</p>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => updateTopic(topic.id, { priority: 'medium' })}
                                            className="text-xs px-2 py-1 bg-amber-100 hover:bg-amber-200 rounded text-amber-600"
                                            title="升為中優先級"
                                        >
                                            ▲ 升級
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start border border-blue-100">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <p className="font-bold mb-1">為什麼要設定優先級？</p>
                    <p>
                        SASB 強調財務重大性。高優先級的議題通常意味著對公司的財務績效有顯著影響，
                        應在報告中給予更詳細的揭露與策略說明。
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Step3_Priority;

import React, { useEffect } from 'react';
import { useS1, S1ImportedTopic } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { getMockM0Data, getMockM1Data, getMockM3Data } from '../../../utils/mockDataHelpers'; // Assume helper or inline
import { ArrowRight, CheckCircle2, AlertCircle, Database } from 'lucide-react';

const Step1_ImportProject: React.FC = () => {
    const { data, setImportedTopics } = useS1();
    const { state } = useModule();
    const { addAssistantMessage } = useAIAssistant();

    useEffect(() => {
        // Auto-import logic simulation
        if (data.importedTopics.length === 0) {
            handleImport();
        }
    }, []);

    const handleImport = async () => {
        // Mock fetching from other modules
        const m1Topics: S1ImportedTopic[] = [
            { id: 't1', source: 'M1', topic: '客戶隱私 data privacy', description: '來自 SASB 軟體服務業重大議題' },
            { id: 't2', source: 'M1', topic: '數據安全 data security', description: '來自 SASB 軟體服務業重大議題' },
        ];

        const m3Risks: S1ImportedTopic[] = [
            { id: 't3', source: 'M3', topic: '氣候變遷 (轉型風險)', description: '來自 TCFD 氣候揭露' }
        ];

        setImportedTopics([...m1Topics, ...m3Risks]);

        addAssistantMessage(
            `已為您從 **SASB (M1)** 與 **TCFD (M3)** 導入共 ${m1Topics.length + m3Risks.length} 項永續議題。\n\nIFRS S1 要求揭露「一般性」永續相關資訊，這些議題將作為後續風險評估的基礎。`,
            { stepId: state.currentStep }
        );
    };

    return (
        <div className="step-1-import space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">專案導入</h2>
                <p className="text-slate-600">
                    整合 M1 (SASB) 與 M3 (TCFD) 的識別結果，確立 IFRS S1 的揭露範疇。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Source: M1 SASB */}
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
                            <Database className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">M1 SASB 議題</h3>
                            <p className="text-sm text-slate-500">產業重大永續議題</p>
                        </div>
                    </div>
                    {data.importedTopics.filter(t => t.source === 'M1').length > 0 ? (
                        <ul className="space-y-2">
                            {data.importedTopics.filter(t => t.source === 'M1').map(t => (
                                <li key={t.id} className="flex items-center gap-2 text-sm text-slate-700 bg-indigo-50 p-2 rounded">
                                    <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                                    {t.topic}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-4 text-slate-400 text-sm">
                            未偵測到 SASB 資料
                        </div>
                    )}
                </div>

                {/* Source: M3 TCFD */}
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-green-100 text-green-700 rounded-lg">
                            <Database className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">M3 TCFD 氣候</h3>
                            <p className="text-sm text-slate-500">氣候相關風險與機會</p>
                        </div>
                    </div>
                    {data.importedTopics.filter(t => t.source === 'M3').length > 0 ? (
                        <ul className="space-y-2">
                            {data.importedTopics.filter(t => t.source === 'M3').map(t => (
                                <li key={t.id} className="flex items-center gap-2 text-sm text-slate-700 bg-green-50 p-2 rounded">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                                    {t.topic}
                                    <span className="text-xs text-slate-400 ml-auto">(參照 IFRS S2)</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-4 text-slate-400 text-sm">
                            未偵測到 TCFD 資料
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start border border-blue-100">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <p className="font-bold mb-1">導入說明</p>
                    <p>
                        IFRS S1 作為"通則"，要求企業揭露所有重大的永續風險。氣候風險 (S2) 也是永續風險的一環，
                        因此我們將其一併納入，但在 S1 報告中通常會指引讀者參閱 S2 報告以獲取詳細氣候資訊。
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Step1_ImportProject;

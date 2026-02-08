import React, { useState } from 'react';
import { useS1 } from '../context/S1Context';
import { useModule } from '../../../contexts/ModuleContext';
import { useAIAssistant } from '../../../contexts/AIAssistantContext';
import { GapSummaryPanel } from '../../../components/shared';
import { FileText, RefreshCw, CheckCircle2, Download } from 'lucide-react';

const Step8_Report: React.FC = () => {
    const { data, setGeneratedReport } = useS1();
    const { state, markAsComplete } = useModule();
    const { addAssistantMessage } = useAIAssistant();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const materialRisks = data.risks.filter(r => r.isMaterial);

        const report = `
# IFRS S1 一般永續相關財務揭露報告

**編製日期**：${new Date().toLocaleDateString('zh-TW')}

---

## 1. 治理 (Governance)
**董事會監督**
${data.governance.boardOversight || '(未揭露)'}

**管理層職責**
${data.governance.managementRole || '(未揭露)'}

---

## 2. 策略 (Strategy)
本公司識別出對財務具重大影響的永續風險與機會：

${materialRisks.map(r => `### ${r.name} (${r.type === 'risk' ? '風險' : '機會'})
- **描述**：${r.description}
- **時程**：${r.timeHorizon}
- **衝擊**：${r.impact}/5, **機率**：${r.likelihood}/5
`).join('\n')}

---

## 3. 風險管理 (Risk Management)
(整合至公司 ERM 流程之說明...)

---

## 4. 指標與目標 (Metrics & Targets)

| 指標名稱 | 類別 | 單位 | 基準 | 目標 | 當前 |
|----------|------|------|------|------|------|
${data.metrics.map(m => `| ${m.name} | ${m.category} | ${m.unit} | ${m.baseline} | ${m.target} | ${m.value || '-'} |`).join('\n')}

---
`.trim();

        setGeneratedReport(report);
        setIsGenerating(false);
        addAssistantMessage('S1 報告已生成！', { stepId: state.currentStep });
    };

    const handleComplete = () => {
        markAsComplete();
        addAssistantMessage('恭喜！M2 IFRS S1 模組已完成！', { stepId: state.currentStep });
    };

    return (
        <div className="step-8-report space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">報告生成</h2>
                <p className="text-slate-600">IFRS S1 永續揭露報告預覽與匯出。</p>
            </div>

            <GapSummaryPanel
                items={data.unknownItems}
                onItemClick={(item) => { }}
            />

            <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`
                    w-full flex items-center justify-center gap-2 p-4 rounded-xl font-medium
                    ${isGenerating ? 'bg-indigo-300' : 'bg-indigo-600 text-white hover:bg-indigo-700'}
                `}
            >
                {isGenerating ? <RefreshCw className="animate-spin w-5 h-5" /> : <FileText className="w-5 h-5" />}
                {data.generatedReport ? '重新生成' : '生成報告'}
            </button>

            {data.generatedReport && (
                <div className="bg-white rounded-xl border border-slate-200 p-6 overflow-hidden">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                        {data.generatedReport}
                    </pre>
                </div>
            )}

            {data.generatedReport && (
                <div className="flex justify-end">
                    <button onClick={handleComplete} className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" /> 完成
                    </button>
                </div>
            )}
        </div>
    );
};

export default Step8_Report;

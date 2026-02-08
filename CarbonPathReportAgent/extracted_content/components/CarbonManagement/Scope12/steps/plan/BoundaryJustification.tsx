import React, { useState, useEffect } from 'react';
import { OrgEntity, Facility, ResponsibilityRule, BoundarySettings } from '../../types';
import { FileDown, Copy, CheckCircle2, FileText, Edit2, Save, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Props {
    settings: BoundarySettings;
    onComplete: () => void;
    onBack: () => void;
}

export const BoundaryJustification: React.FC<Props> = ({ settings, onComplete, onBack }) => {

    // Auto-Generate Logic (Traditional Chinese)
    const generateDoc = () => {
        const { organizationBoundary, orgChart = [], facilities = [], responsibilityMatrix = [] } = settings;

        const includedEntities = orgChart.filter(e => e.included);
        const excludedEntities = orgChart.filter(e => !e.included);
        const scope1Rules = responsibilityMatrix.filter(r => r.isScope1);
        const scope3Rules = responsibilityMatrix.filter(r => !r.isScope1);

        return `
# 溫室氣體盤查邊界定義說明書 (GHG Inventory Boundary Definition)
**版本:** 2024.1
**合併方法:** ${organizationBoundary === 'Operational Control' ? '營運控制權法 (Operational Control)' : organizationBoundary === 'Financial Control' ? '財務控制權法 (Financial Control)' : '股權比例法 (Equity Share)'}

## 1. 組織邊界 (Organizational Boundary)
本公司選擇採用 **${organizationBoundary === 'Operational Control' ? '營運控制權法' : organizationBoundary}** 作為溫室氣體排放量的彙整基礎。
此方法的選擇旨在符合財務報告需求並反映實際營運決策權。

### 納入之組織實體 (Reporting Boundary)
本次盤查範圍共包含 ${includedEntities.length} 個實體：
${includedEntities.map(e => `- **${e.name}** (${e.type}): 持股 ${e.equityShare}%, ${e.controlType === 'Operational' ? '具營運控制權' : e.controlType === 'Financial' ? '具財務控制權' : '無控制權'}`).join('\n')}

### 排除之組織實體 (Excluded Entities)
以下實體已被排除在盤查範圍之外：
${excludedEntities.length > 0 ? excludedEntities.map(e => `- **${e.name}** (${e.type}): 排除。理由: 無${organizationBoundary === 'Operational Control' ? '營運' : '財務'}控制權。`).join('\n') : '- 無。'}

## 2. 營運邊界 (Operational Boundary - Facilities)
本次盤查涵蓋 ${facilities.length} 個實體場址：
${facilities.map(f => `- **${f.name}** (${f.location}): ${f.type === 'Owned' ? '自有設施' : '租賃設施'}`).join('\n')}

## 3. 排放源歸屬責任 (Scope 1 識別分析)
為確保數據的完整性與準確性，針對資產擁有權與營運權分離之情況，定義如下：

### 納入範疇一 (Scope 1 - Direct Control)
${scope1Rules.map(r => `- **${r.sourceCategory}**: 納入。(${r.justification || '資產自有且自用'})`).join('\n')}

### 排除或列為範疇三 (Scope 3 / Out of Boundary)
${scope3Rules.map(r => `- **${r.sourceCategory}**: 列為範疇三或排除。理由: ${r.justification || '無直接營運控制權'}`).join('\n')}

---
*由 NetZeroPath ESGxAgent 自動生成*
        `.trim();
    };

    const [content, setContent] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    // Load initial content
    useEffect(() => {
        if (!content) {
            setContent(generateDoc());
        }
    }, [settings]);

    const handleRegenerate = () => {
        if (confirm('確定要重新生成嗎？您目前的修改將會遺失。')) {
            setContent(generateDoc());
            setIsEditing(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h3 className="font-bold text-blue-800 mb-2">Step 4: 邊界與盤查計畫總結 (Boundary & Plan Summary)</h3>
                <p className="text-sm text-blue-600 opacity-90">
                    AI 已根據您的設定自動生成「邊界定義說明書」。<br />
                    這是「規劃 (Plan)」階段的重點產出。您可以直接編輯此內容，確認無誤後即可進入「執行 (Do)」階段。
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[600px]">
                <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-b border-gray-200">
                    <h4 className="font-bold text-gray-700 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-blue-600" />
                        Boundary_Definition_v1.md
                    </h4>
                    <div className="flex gap-2">
                        {!isEditing ? (
                            <>
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-1 text-gray-600 hover:text-blue-600 px-3 py-1.5 rounded hover:bg-white border border-transparent hover:border-gray-200 text-sm transition-all"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    編輯
                                </button>
                                <button
                                    onClick={handleRegenerate}
                                    className="text-gray-500 hover:text-blue-600 p-2 rounded hover:bg-gray-100"
                                    title="重新生成 (Regenerate)"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => setIsEditing(false)}
                                className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 text-sm shadow-sm transition-all"
                            >
                                <Save className="w-4 h-4" />
                                完成編輯
                            </button>
                        )}
                        <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>
                        <button className="text-gray-500 hover:text-blue-600 p-2 rounded hover:bg-gray-100" title="複製內容">
                            <Copy className="w-4 h-4" />
                        </button>
                        <button className="text-gray-500 hover:text-blue-600 p-2 rounded hover:bg-gray-100" title="下載文件">
                            <FileDown className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-hidden relative">
                    {isEditing ? (
                        <textarea
                            className="w-full h-full p-6 text-sm font-mono text-gray-800 focus:outline-none resize-none bg-gray-50"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    ) : (
                        <div className="w-full h-full p-6 overflow-y-auto bg-gray-50">
                            <div className="bg-white border border-gray-200 p-8 shadow-sm max-w-3xl mx-auto min-h-full prose prose-sm prose-blue">
                                <ReactMarkdown>{content}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex justify-between pt-4">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors border border-gray-300 font-medium"
                >
                    上一步
                </button>
                <div className="flex gap-4">
                    <button
                        onClick={onComplete}
                        className="bg-green-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-green-700 transition-all shadow-sm flex items-center"
                    >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        確認並進入執行階段
                    </button>
                </div>
            </div>
        </div>
    );
};

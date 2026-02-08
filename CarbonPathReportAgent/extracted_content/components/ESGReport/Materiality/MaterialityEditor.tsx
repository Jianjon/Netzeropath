
import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { MATERIALITY_ISSUES } from '../../../constants/ESGReport/materialityIssues';
import type { MaterialIssue, StakeholderGroup, ImpactScores, FinancialImpactScores } from '../../../constants/ESGReport/types';
import { IssueList } from './IssueList';
import { SelectedIssues } from './SelectedIssues';
import { FINANCIAL_REGULATOR_FOCUS_IDS, INDUSTRY_PRESETS, STAKEHOLDER_PRESETS, INDUSTRIES } from '../../../constants/ESGReport/materialityPresets';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MaterialityMatrix } from './MaterialityMatrix';
import { MaterialityReportView } from './MaterialityReportView';
import { DoubleMaterialityMatrix } from './DoubleMaterialityMatrix';
import { EnhancedCompanyProfileService } from '../../../services/EnhancedCompanyProfileService';
import { AdaptiveCard } from '../../design-system/AdaptiveCard';
import { H3 } from '../../design-system/Typography';
import { BaseModuleWrapper } from '../../shared/BaseModuleWrapper';


const ESG_CATEGORIES: ('All' | MaterialIssue['category'])[] = ['All', '治理面', '環境面', '社會面'];
const STANDARDS = ['All', 'TCFD', 'SASB', 'CDP', 'CBAM', 'SBTi'];

const STEPS = [
    { number: 1, title: '選擇產業', description: '了解組織脈絡' },
    { number: 2, title: '鑑別重大議題', description: '篩選攸關議題' },
    { number: 3, title: '評估衝擊', description: '產生問卷腳本' },
    { number: 4, title: '排序與定案', description: '完成重大性矩陣' },
    { number: 5, title: '財務衝擊評估', description: '產生內部問卷' },
    { number: 6, title: '雙重重大性分析', description: '整合與定案' },
];

const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => (
    <div className="flex items-center justify-center">
        {STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
                <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${currentStep >= step.number ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'
                        }`}>
                        <span className="font-bold">{step.number}</span>
                    </div>
                    <p className={`mt-2 text-sm text-center font-semibold ${currentStep >= step.number ? 'text-gray-800' : 'text-gray-500'}`}>{step.title}</p>
                    <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < STEPS.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 transition-colors duration-300 ${currentStep > step.number ? 'bg-green-600' : 'bg-gray-200'}`}></div>
                )}
            </React.Fragment>
        ))}
    </div>
);

type AssessmentScenarios = Record<string, {
    positive: string;
    negative: string;
}>;


const GasCodeModal: React.FC<{
    code: string;
    onClose: () => void;
    title?: string;
}> = ({ code, onClose, title = "Google Apps Script (GAS) 程式碼" }) => {
    const [copySuccess, setCopySuccess] = useState('');

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code).then(() => {
            setCopySuccess('已成功複製！');
            setTimeout(() => setCopySuccess(''), 2000);
        }, () => {
            setCopySuccess('複製失敗。');
        });
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300 animate-fade-in-fast"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-11/12 max-w-4xl m-4 flex flex-col transform transition-transform duration-300 scale-100"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                        <i className="fa-brands fa-google mr-3 text-blue-500"></i>
                        {title}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
                </div>
                <div className="p-6 overflow-y-auto max-h-[70vh] grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold text-lg mb-2 text-gray-800">使用說明</h3>
                        <ol className="list-decimal list-inside space-y-3 text-sm text-gray-700">
                            <li>開啟一個新的 <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="text-green-600 font-semibold hover:underline">Google Sheet</a>。</li>
                            <li>點擊頂部選單的「擴充功能」 &gt; 「Apps Script」。</li>
                            <li>將右側的程式碼**完整複製**並貼上，取代編輯器中的所有內容。</li>
                            <li>點擊上方的「儲存專案」<i className="fa-regular fa-floppy-disk"></i>圖示。</li>
                            <li>在函式選擇下拉選單中，選擇 `createAndSendForm`。</li>
                            <li>點擊「執行」按鈕。首次執行會要求您授權，請同意所有權限。</li>
                            <li>會跳出一個視窗，請輸入利害關係人的 Email (用逗號分隔)。</li>
                            <li>腳本將會自動建立 Google Form、設定好題目、連結至此 Sheet，並寄送問卷給您指定的對象。</li>
                            <li>完成後，您可以在此 Google Sheet 中查看回覆。</li>
                        </ol>
                        <h3 className="font-semibold text-lg mt-4 mb-2 text-gray-800">預期 Google Sheet 回收格式</h3>
                        <p className="text-sm text-gray-600 mb-2">腳本會自動建立以下格式的表單，供下一階段分析使用：</p>
                        <div className="text-xs p-2 bg-gray-100 rounded font-mono">
                            <code>[Timestamp] [回覆者 Email] [利害關係人類別] [[正面]議題1[可能]] ...</code>
                        </div>
                    </div>
                    <div className="relative bg-gray-800 rounded-lg p-4">
                        <button
                            onClick={copyToClipboard}
                            className="absolute top-2 right-2 px-3 py-1 bg-gray-600 text-white text-xs font-semibold rounded hover:bg-gray-500 transition-colors"
                        >
                            {copySuccess ? copySuccess : <><i className="fa-regular fa-copy mr-1.5"></i>複製</>}
                        </button>
                        <pre className="text-sm text-gray-200 whitespace-pre-wrap overflow-auto h-full max-h-96"><code>{code}</code></pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AddTopicModal: React.FC<{
    onClose: () => void;
    onAddTopic: (topic: MaterialIssue) => void;
}> = ({ onClose, onAddTopic }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<'治理面' | '環境面' | '社會面'>('治理面');

    const handleSubmit = () => {
        if (!name.trim() || !description.trim()) {
            alert('議題名稱和描述不可為空。');
            return;
        }
        const newTopic: MaterialIssue = {
            id: `custom-${Date.now()}`,
            name,
            description,
            category,
            gri: 'N/A (內部)',
            primaryStakeholders: '內部管理層',
            secondaryStakeholders: '股東',
            nonGRI: '企業特定',
        };
        onAddTopic(newTopic);
        onClose();
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fade-in-fast"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg m-4 transform transition-transform duration-300 scale-100"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
                    <h2 className="text-xl font-bold text-gray-800">新增內部重大議題</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label htmlFor="topic-name" className="block text-sm font-medium text-gray-700">議題名稱</label>
                        <input type="text" id="topic-name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" />
                    </div>
                    <div>
                        <label htmlFor="topic-desc" className="block text-sm font-medium text-gray-700">議題描述</label>
                        <textarea id="topic-desc" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"></textarea>
                    </div>
                    <div>
                        <label htmlFor="topic-category" className="block text-sm font-medium text-gray-700">ESG 面向</label>
                        <select id="topic-category" value={category} onChange={e => setCategory(e.target.value as any)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500">
                            <option>治理面</option>
                            <option>環境面</option>
                            <option>社會面</option>
                        </select>
                    </div>
                </div>
                <div className="p-4 bg-gray-50 flex justify-end space-x-3 rounded-b-xl">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100">取消</button>
                    <button onClick={handleSubmit} className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">新增議題</button>
                </div>
            </div>
        </div>
    );
};

const AddFromMasterListModal: React.FC<{
    allIssues: MaterialIssue[];
    alreadySelectedIds: Set<string>;
    onAddTopics: (issues: MaterialIssue[]) => void;
    onClose: () => void;
}> = ({ allIssues, alreadySelectedIds, onAddTopics, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeEsgCategory, setActiveEsgCategory] = useState<typeof ESG_CATEGORIES[number]>('All');
    const [activeStandard, setActiveStandard] = useState('All');
    const [localSelectedIds, setLocalSelectedIds] = useState<Set<string>>(new Set());

    const filteredIssues = useMemo(() => {
        return allIssues.filter(issue => {
            if (alreadySelectedIds.has(issue.id)) return false;
            const esgMatch = activeEsgCategory === 'All' || issue.category === activeEsgCategory;
            const standardMatch = activeStandard === 'All' || issue.nonGRI.toLowerCase().includes(activeStandard.toLowerCase());
            const searchTermMatch = searchTerm === '' ||
                issue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.gri.toLowerCase().includes(searchTerm.toLowerCase());
            return esgMatch && standardMatch && searchTermMatch;
        });
    }, [allIssues, alreadySelectedIds, searchTerm, activeEsgCategory, activeStandard]);

    const handleToggleSelection = (issueId: string) => {
        setLocalSelectedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(issueId)) {
                newSet.delete(issueId);
            } else {
                newSet.add(issueId);
            }
            return newSet;
        });
    };

    const handleAddSelected = () => {
        const issuesToAdd = allIssues.filter(issue => localSelectedIds.has(issue.id));
        onAddTopics(issuesToAdd);
        onClose();
    };

    const ModalIssueItem: React.FC<{ issue: MaterialIssue; isSelected: boolean; onToggle: () => void; }> = ({ issue, isSelected, onToggle }) => (
        <div
            onClick={onToggle}
            className={`p-3 border-b border-gray-200 cursor-pointer flex items-center transition-colors ${isSelected ? 'bg-green-50' : 'hover:bg-gray-50'}`}
        >
            <input type="checkbox" readOnly checked={isSelected} className="mr-3 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500 pointer-events-none" />
            <div className="flex-grow">
                <p className="font-semibold text-gray-800">{issue.name}</p>
                <p className="text-xs text-gray-500">{issue.gri} | {issue.category}</p>
            </div>
        </div>
    );

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fade-in-fast"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-11/12 max-w-3xl m-4 flex flex-col transform transition-transform duration-300 scale-100"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
                    <h2 className="text-xl font-bold text-gray-800">從總表追加議題</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
                </div>
                <div className="p-4 border-b space-y-3">
                    <input type="text" placeholder="搜尋議題..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-full" />
                    <div className="flex flex-wrap gap-2">
                        {ESG_CATEGORIES.map(category => (
                            <button key={category} onClick={() => setActiveEsgCategory(category)} className={`px-3 py-1 text-xs font-semibold rounded-full ${activeEsgCategory === category ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}>{category}</button>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {STANDARDS.map(standard => (
                            <button key={standard} onClick={() => setActiveStandard(standard)} className={`px-3 py-1 text-xs font-semibold rounded-full ${activeStandard === standard ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>{standard}</button>
                        ))}
                    </div>
                </div>
                <div className="overflow-y-auto max-h-[50vh]">
                    {filteredIssues.map(issue => (
                        <ModalIssueItem key={issue.id} issue={issue} isSelected={localSelectedIds.has(issue.id)} onToggle={() => handleToggleSelection(issue.id)} />
                    ))}
                </div>
                <div className="p-4 bg-gray-50 flex justify-end space-x-3 rounded-b-xl border-t">
                    <span className="flex items-center text-sm text-gray-600 font-medium">已選 {localSelectedIds.size} 項</span>
                    <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100">取消</button>
                    <button onClick={handleAddSelected} disabled={localSelectedIds.size === 0} className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 disabled:bg-gray-400">追加議題</button>
                </div>
            </div>
        </div>
    );
};

export const MaterialityEditor: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [allIssues] = useState<MaterialIssue[]>(MATERIALITY_ISSUES);
    const [selectedIssues, setSelectedIssues] = useState<MaterialIssue[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeEsgCategory, setActiveEsgCategory] = useState<typeof ESG_CATEGORIES[number]>('All');
    const [activeStandard, setActiveStandard] = useState('All');
    const [selectedIndustry, setSelectedIndustry] = useState<string>('');
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    // Data Source State
    const [dataSource, setDataSource] = useState<'project' | 'manual'>('manual');
    const activeProfile = EnhancedCompanyProfileService.getActiveProfile();

    const handleImportFromProject = () => {
        if (!activeProfile) {
            alert('請先在專案管理中建立並選擇一個專案');
            return;
        }
        setDataSource('project');

        // Try to map project industry to Materiality industry
        if (activeProfile.sasbSector || (activeProfile as any).industry) {
            // Simple mapping logic or direct use if keys match
            // Here we assume user needs to confirm, but we could auto-select if keys matched
            alert(`已連結專案：${activeProfile.companyName}\n請確認產業類別是否正確。`);
        } else {
            alert(`已連結專案：${activeProfile.companyName}`);
        }
    };

    // State for Step 3
    const [stakeholderGroups, setStakeholderGroups] = useState<StakeholderGroup[]>([]);
    const [assessmentScenarios, setAssessmentScenarios] = useState<AssessmentScenarios>({});
    const [isGeneratingScenarios, setIsGeneratingScenarios] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedGasCode, setGeneratedGasCode] = useState<string | null>(null);
    const [isGasModalOpen, setIsGasModalOpen] = useState(false);

    // State for Step 4
    const [impactScores, setImpactScores] = useState<ImpactScores>({});
    const [thresholds, setThresholds] = useState({ posL: 3.5, posI: 3.5, negL: 3.5, negI: 3.5 });
    const [negativeThresholdMode, setNegativeThresholdMode] = useState<'both' | 'impactOnly'>('both');
    const [isParsing, setIsParsing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isViewingReport, setIsViewingReport] = useState(false);

    // State for Step 5 & 6
    const [internalStakeholderGroups, setInternalStakeholderGroups] = useState<StakeholderGroup[]>([
        { id: 'mgmt', name: '高階管理層', count: 10 },
        { id: 'shareholders', name: '主要股東/投資人', count: 20 },
    ]);
    const [financialImpactScores, setFinancialImpactScores] = useState<FinancialImpactScores>({});
    const [isParsingFinancial, setIsParsingFinancial] = useState(false);
    const financialFileInputRef = useRef<HTMLInputElement>(null);
    const [additionalTopics, setAdditionalTopics] = useState<MaterialIssue[]>([]);
    const [isAddTopicModalOpen, setIsAddTopicModalOpen] = useState(false);
    const [isAddFromMasterListModalOpen, setIsAddFromMasterListModalOpen] = useState(false);


    const assessableIssues = useMemo(() => selectedIssues.filter(issue => !issue.gri.includes('GRI 2-')), [selectedIssues]);

    const isStakeholderDataValid = useMemo(() =>
        stakeholderGroups.length > 0 && stakeholderGroups.every(g => g.name.trim() !== '' && g.count > 0),
        [stakeholderGroups]
    );

    const isInternalStakeholderDataValid = useMemo(() =>
        internalStakeholderGroups.length > 0 && internalStakeholderGroups.every(g => g.name.trim() !== '' && g.count > 0),
        [internalStakeholderGroups]
    );

    const materialTopics = useMemo(() => {
        const topics = new Set<MaterialIssue>();
        assessableIssues.forEach(issue => {
            const scores = impactScores[issue.id];
            if (!scores) return;

            // Positive impact check
            if (scores.posI && scores.posL && scores.posI >= thresholds.posI && scores.posL >= thresholds.posL) {
                topics.add(issue);
            }
            // Negative impact check
            if (scores.negI && scores.negI >= thresholds.negI) {
                if (negativeThresholdMode === 'impactOnly' || (scores.negL && scores.negL >= thresholds.negL)) {
                    topics.add(issue);
                }
            }
        });
        return Array.from(topics);
    }, [impactScores, thresholds, negativeThresholdMode, assessableIssues]);

    const topicsForDoubleMateriality = useMemo(() => {
        const combined = [...materialTopics, ...additionalTopics];
        return Array.from(new Map(combined.map(item => [item.id, item])).values());
    }, [materialTopics, additionalTopics]);


    const doubleMaterialTopics = useMemo(() => {
        const financialThreshold = 3.0;
        return topicsForDoubleMateriality.filter(issue => {
            const scores = financialImpactScores[issue.id];
            if (!scores) return false;
            return (scores.opportunity && scores.opportunity >= financialThreshold) || (scores.risk && scores.risk >= financialThreshold);
        });
    }, [topicsForDoubleMateriality, financialImpactScores]);


    const selectedIssueIds = useMemo(() => new Set(selectedIssues.map(issue => issue.id)), [selectedIssues]);

    const addIssuesToSelection = useCallback((issueIds: string[]) => {
        const issuesToAdd = allIssues.filter(issue => issueIds.includes(issue.id));
        setSelectedIssues(prev => {
            const existingIds = new Set(prev.map(i => i.id));
            const newIssues = issuesToAdd.filter(i => !existingIds.has(i.id));
            return [...prev, ...newIssues];
        });
    }, [allIssues]);

    const handleApplyPreset = useCallback((type: 'regulator' | 'industry') => {
        if (type === 'regulator') {
            addIssuesToSelection(FINANCIAL_REGULATOR_FOCUS_IDS);
        } else if (type === 'industry' && selectedIndustry) {
            const industryIds = INDUSTRY_PRESETS[selectedIndustry as keyof typeof INDUSTRY_PRESETS];
            if (industryIds) {
                addIssuesToSelection(industryIds);
            }
        }
    }, [addIssuesToSelection, selectedIndustry]);

    useEffect(() => {
        if (currentStep === 2 && selectedIndustry && selectedIssues.length === 0) {
            handleApplyPreset('industry');
        }
    }, [currentStep, selectedIndustry, handleApplyPreset, selectedIssues.length]);

    useEffect(() => {
        if (currentStep === 3 && selectedIndustry) {
            const presets = STAKEHOLDER_PRESETS[selectedIndustry as keyof typeof STAKEHOLDER_PRESETS] || [];
            setStakeholderGroups(presets.map((name, index) => ({
                id: `${Date.now()}-${index}`,
                name,
                count: 50 // default count
            })));
        }
    }, [currentStep, selectedIndustry]);

    const handleSelectIssue = useCallback((issue: MaterialIssue) => {
        if (!selectedIssueIds.has(issue.id)) {
            setSelectedIssues(prev => [...prev, issue]);
        }
    }, [selectedIssueIds]);

    const handleDeselectIssue = useCallback((issue: MaterialIssue) => {
        setSelectedIssues(prev => prev.filter(i => i.id !== issue.id));
    }, []);

    const handleClearAll = useCallback(() => {
        setSelectedIssues([]);
    }, []);

    const filteredIssues = useMemo(() => {
        return allIssues.filter(issue => {
            const esgMatch = activeEsgCategory === 'All' || issue.category === activeEsgCategory;
            const standardMatch = activeStandard === 'All' || issue.nonGRI.toLowerCase().includes(activeStandard.toLowerCase());
            const searchTermMatch = searchTerm === '' ||
                issue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                issue.gri.toLowerCase().includes(searchTerm.toLowerCase());
            return esgMatch && standardMatch && searchTermMatch;
        });
    }, [allIssues, searchTerm, activeEsgCategory, activeStandard]);

    const handleGenerateScenarios = useCallback(async (assessableIssues: MaterialIssue[]) => {
        if (!selectedIndustry || assessableIssues.length === 0) return;

        setIsGeneratingScenarios(true);
        setError(null);
        try {
            const industryName = INDUSTRIES.find(i => i.key === selectedIndustry)?.name || selectedIndustry;
            const issuesToProcess = assessableIssues.map(i => ({ id: i.id, name: i.name, description: i.description }));

            const prompt = `你是一位資深的 ESG 顧問。請針對「${industryName}」這個產業別，為以下每一個永續議題，生成具體且簡潔的正面與負面衝擊情境描述，以用於衝擊程度調查問卷。

          **議題列表:**
          ${JSON.stringify(issuesToProcess, null, 2)}

          **輸出要求:**
          - 每個情境描述應在 50 字以內，且必須與指定的產業高度相關。
          - 嚴格以 JSON 物件格式輸出，不要包含任何 markdown 語法或額外解釋。
          - JSON 物件的 key 應為議題的 id (string)，value 應為一個包含 "positive" 和 "negative" 兩個 string key 的物件。

          **範例輸出格式:**
          {
            "議題ID_1": {
              "positive": "一個具體的正面衝擊情境描述。",
              "negative": "一個具體的負面衝擊情境描述。"
            },
            "議題ID_2": {
              "positive": "...",
              "negative": "..."
            }
          }`;
            const genAI = new GoogleGenerativeAI(process.env.API_KEY as string);
            const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" }); // Use a valid model

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const response = result.response;

            const jsonString = response.text().replace(/^```json\s*/, '').replace(/```$/, '').trim();
            const scenarios = JSON.parse(jsonString) as AssessmentScenarios;

            setAssessmentScenarios(scenarios);

        } catch (e) {
            console.error(e);
            setError('生成衝擊情境時發生錯誤，請稍後再試。');
        } finally {
            setIsGeneratingScenarios(false);
        }
    }, [selectedIndustry]);

    const handleGenerateGasScript = useCallback((assessableIssues: MaterialIssue[], scenarios: AssessmentScenarios, stakeholderGroups: StakeholderGroup[], isInternal: boolean) => {
        const industryName = INDUSTRIES.find(i => i.key === selectedIndustry)?.name || '貴公司';

        const stakeholderGroupNames = stakeholderGroups.map(g => `'${g.name.replace(/'/g, "\\'")}'`);

        let questionsCode = `
  form.addListItem()
    .setTitle('請問您屬於以下哪個利害關係人群體？')
    .setChoiceValues([${stakeholderGroupNames.join(', ')}])
    .setRequired(true);
`;
        let formTitle, formDescription;

        if (isInternal) {
            formTitle = `${industryName} 雙重重大性財務衝擊評估問卷`;
            formDescription = `您好，
感謝您參與本次雙重重大性評估。本問卷旨在收集您對各項重大主題的看法，以評估其對本公司造成的**正面財務機會**與**負面財務風險**。您的專業判斷將是我們擬定未來永續發展策略的關鍵依據。

**評分說明:**
請評估每個主題對公司財務的潛在影響程度。
- **財務機會:** 1=機會極低，5=機會極高 (如：增加營收、節省成本、提升品牌價值)。
- **財務風險:** 1=風險極低，5=風險極高 (如：增加營運成本、資產減損、法規罰款)。

請為以下每個主題的「財務機會」與「財務風險」進行評分。謝謝！`;

            for (const issue of assessableIssues) {
                questionsCode += `
  // --- ${issue.name} ---
  form.addGridItem()
    .setTitle('${issue.name.replace(/'/g, "\\'")}')
    .setHelpText('${issue.description.replace(/'/g, "\\'")}')
    .setRows(['財務機會', '財務風險'])
    .setColumns(['1', '2', '3', '4', '5'])
    .setRequired(true);
`;
            }

        } else {
            formTitle = `${industryName} 重大性議題衝擊評估問卷`;
            formDescription = `您好，
感謝您參與本次重大性議題鑑別。本問卷旨在收集您對各項永續議題的看法，以評估其對本公司造成的正、負面衝擊程度。您的寶貴意見將是我們擬定未來永續發展策略的重要依據。

評分說明 (參照 GRI 指引):
- **發生可能性:** 請評估該衝擊發生的可能性。1=機率極低(<25%)，3=中等(50-75%)，5=已經發生。
- **衝擊程度:** 請評估衝擊發生時的效益(正面)或損害(負面)程度。1=規模與範圍極低，5=規模與範圍極高。

請您根據您的專業判斷，為以下每個議題的「發生可能性」與「衝擊程度」進行評分。謝謝！`;

            for (const issue of assessableIssues) {
                const positiveScenario = scenarios[issue.id]?.positive.replace(/'/g, "\\'") || '無';
                const negativeScenario = scenarios[issue.id]?.negative.replace(/'/g, "\\'") || '無';
                questionsCode += `
  // --- ${issue.name} ---
  form.addGridItem()
    .setTitle('[正面] ${issue.name.replace(/'/g, "\\'")}')
    .setHelpText('${positiveScenario}')
    .setRows(['發生可能性', '衝擊程度'])
    .setColumns(['1', '2', '3', '4', '5'])
    .setRequired(true);

  form.addGridItem()
    .setTitle('[負面] ${issue.name.replace(/'/g, "\\'")}')
    .setHelpText('${negativeScenario}')
    .setRows(['發生可能性', '衝擊程度'])
    .setColumns(['1', '2', '3', '4', '5'])
    .setRequired(true);
`;
            }
        }

        const gasCode = `
function createAndSendForm() {
  const formTitle = '${formTitle}';
  const formDescription = \`${formDescription}\`;
  
  // 1. Create a new Google Form
  const form = FormApp.create(formTitle)
    .setDescription(formDescription)
    .setCollectEmail(true)
    .setConfirmationMessage('感謝您的填寫！');

  // 2. Add questions to the form
  ${questionsCode}

  // 3. Create and link a Google Sheet for responses
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  
  const sheet = ss.getSheets()[0];
  sheet.setName(formTitle + ' (Responses)');
  
  Logger.log('Form URL: ' + form.getPublishedUrl());
  Logger.log('Spreadsheet URL: ' + ss.getUrl());

  // 4. Prompt for stakeholder emails
  const ui = SpreadsheetApp.getUi();
  const result = ui.prompt(
    '寄送問卷',
    '請輸入利害關係人的 Email (請用逗號分隔):',
    ui.ButtonSet.OK_CANCEL);

  const button = result.getSelectedButton();
  const text = result.getResponseText();
  
  if (button == ui.Button.OK && text) {
    const emails = text.split(',').map(e => e.trim()).filter(e => e);
    const subject = \`邀請您填寫「\${formTitle}」\`;
    const body = \`您好，
誠摯邀請您參與我們的永續發展重大性議題評估。您的專業意見對我們至關重要。
請點擊以下連結填寫問卷：
\${form.getPublishedUrl()}

謝謝您的參與！\`;

    // 5. Send the form to stakeholders
    if (emails.length > 0) {
      MailApp.sendEmail(emails.join(','), subject, body);
      ui.alert('問卷已成功寄送給 ' + emails.length + ' 位利害關係人。');
    } else {
      ui.alert('未輸入有效的 Email，問卷未寄送。');
    }
  } else {
    ui.alert('問卷已建立，但未寄送。');
  }
}
`;
        setGeneratedGasCode(gasCode.trim());
        setIsGasModalOpen(true);
    }, [selectedIndustry]);

    const ImpactAssessmentStep = useCallback(() => {
        const { gri2Issues, assessableIssues } = useMemo(() => {
            const gri2 = selectedIssues.filter(issue => issue.gri.includes('GRI 2-'));
            const assessable = selectedIssues.filter(issue => !issue.gri.includes('GRI 2-'));
            return { gri2Issues: gri2, assessableIssues: assessable };
        }, [selectedIssues]);

        const handleStakeholderChange = (id: string, field: 'name' | 'count', value: string) => {
            setStakeholderGroups(prev => prev.map(group => {
                if (group.id === id) {
                    if (field === 'count') {
                        const count = parseInt(value, 10);
                        return { ...group, count: isNaN(count) ? 0 : count };
                    }
                    return { ...group, [field]: value };
                }
                return group;
            }));
        };

        const addStakeholderGroup = () => {
            setStakeholderGroups(prev => [...prev, { id: `${Date.now()}`, name: '', count: 0 }]);
        };

        const removeStakeholderGroup = (id: string) => {
            setStakeholderGroups(prev => prev.filter(group => group.id !== id));
        };

        const hasScenarios = Object.keys(assessmentScenarios).length > 0;

        return (
            <div className="space-y-8">
                {isGasModalOpen && generatedGasCode && (
                    <GasCodeModal code={generatedGasCode} onClose={() => setIsGasModalOpen(false)} />
                )}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center"><i className="fa-solid fa-book-journal-whills mr-3 text-gray-500"></i>GRI 2 通用準則</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-200/80">
                        <p className="text-sm text-gray-600 mb-3">以下為 GRI 2 通用準則相關議題，依規定需報導，不納入衝擊評估流程。</p>
                        {gri2Issues.length > 0 ? (
                            <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                                {gri2Issues.map(issue => <li key={issue.id}>{issue.name} ({issue.gri})</li>)}
                            </ul>
                        ) : (
                            <p className="text-sm text-gray-500 italic">您未選擇任何 GRI 2 相關議題。</p>
                        )}
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center"><i className="fa-solid fa-users-gear mr-3 text-gray-500"></i>1. 設定利害關係人與調查數量</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-200/80">
                        <p className="text-sm text-gray-600 mb-4">請定義本次重大性分析的利害關係人類別，並規劃預計回收的問卷數量。系統已根據您選擇的產業提供建議，您可自由修改。此資訊將用於生成問卷選項，並會在最終報告中提及。</p>
                        <div className="space-y-2">
                            <div className="flex items-center font-semibold text-sm text-gray-600 px-2">
                                <div className="w-2/5 pr-2">利害關係人類別</div>
                                <div className="w-2/5 px-2">預計回收數量</div>
                                <div className="w-1/5 pl-2"></div>
                            </div>
                            {stakeholderGroups.map(group => (
                                <div key={group.id} className="flex items-center bg-gray-50 p-2 rounded-md">
                                    <div className="w-2/5 pr-2">
                                        <input type="text" value={group.name} onChange={e => handleStakeholderChange(group.id, 'name', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                                    </div>
                                    <div className="w-2/5 px-2">
                                        <input type="number" value={group.count} onChange={e => handleStakeholderChange(group.id, 'count', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" min="1" />
                                    </div>
                                    <div className="w-1/5 pl-2 text-right">
                                        <button onClick={() => removeStakeholderGroup(group.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                            <i className="fa-solid fa-trash-can"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <button onClick={addStakeholderGroup} className="w-full mt-2 px-4 py-2 text-sm font-semibold text-green-700 bg-green-50 rounded-md hover:bg-green-100 border border-dashed border-green-300 transition-colors">
                                <i className="fa-solid fa-plus mr-2"></i>新增一列
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center"><i className="fa-solid fa-list-check mr-3 text-gray-500"></i>2. 衝擊程度調查問卷</h2>
                    <div className="p-4 bg-yellow-50/70 border-l-4 border-yellow-300 rounded-r-lg mb-6">
                        <h4 className="font-semibold text-yellow-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>分析說明 (參照指引 P.9)</h4>
                        <p className="text-sm text-yellow-800 mt-2">此說明將會自動加入 Google Form 的表單描述中，以確保所有填答者都有一致的評分依據。</p>
                        <ul className="text-sm text-yellow-800 mt-2 list-disc list-inside space-y-1">
                            <li><strong>發生可能性：</strong>請評估該衝擊發生的可能性。1=機率極低(&lt;25%)，3=中等(50-75%)，5=已經發生。</li>
                            <li><strong>衝擊程度：</strong>請評估衝擊發生時的效益(正面)或損害(負面)程度。1=規模與範圍極低，5=規模與範圍極高。</li>
                        </ul>
                    </div>

                    {!hasScenarios && (
                        <div className="text-center p-6 bg-white rounded-lg shadow-md border border-dashed">
                            <button
                                onClick={() => handleGenerateScenarios(assessableIssues)}
                                disabled={isGeneratingScenarios || assessableIssues.length === 0 || !isStakeholderDataValid}
                                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
                            >
                                {isGeneratingScenarios ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</> : <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 生成問卷情境</>}
                            </button>
                            {assessableIssues.length === 0 && <p className="text-sm text-gray-500 mt-2">請先返回第二階段，選擇至少一個非 GRI 2 的重大議題。</p>}
                            {!isStakeholderDataValid && <p className="text-sm text-red-500 mt-2">請先完成利害關係人的設定 (名稱不可空白，數量需大於0)。</p>}
                        </div>
                    )}

                    {error && <div className="mt-4 p-3 text-sm text-red-700 bg-red-100 rounded-md">{error}</div>}

                    {hasScenarios && (
                        <div className="space-y-4 animate-fade-in-fast">
                            <div className="text-center p-6 bg-white rounded-lg shadow-md border border-dashed">
                                <button
                                    onClick={() => handleGenerateGasScript(assessableIssues, assessmentScenarios, stakeholderGroups, false)}
                                    disabled={assessableIssues.length === 0}
                                    className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                                >
                                    <i className="fa-brands fa-google mr-2"></i>產生 Google Form 問卷腳本 (GAS)
                                </button>
                            </div>
                            <div className="bg-white rounded-lg shadow-md border border-gray-200/80 overflow-hidden">
                                <h4 className="p-4 font-semibold text-gray-800 border-b">問卷內容預覽</h4>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="p-3 text-left font-semibold text-gray-600">議題名稱</th>
                                                <th className="p-3 text-left font-semibold text-gray-600">正面衝擊情境</th>
                                                <th className="p-3 text-left font-semibold text-gray-600">負面衝擊情境</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {assessableIssues.map(issue => (
                                                <tr key={issue.id}>
                                                    <td className="p-3 font-medium text-gray-800">{issue.name}</td>
                                                    <td className="p-3 text-gray-600">{assessmentScenarios[issue.id]?.positive || '...'}</td>
                                                    <td className="p-3 text-gray-600">{assessmentScenarios[issue.id]?.negative || '...'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }, [selectedIssues, assessmentScenarios, isGeneratingScenarios, error, generatedGasCode, isGasModalOpen, stakeholderGroups, isStakeholderDataValid, handleGenerateScenarios, handleGenerateGasScript]);

    const FinalizationStep = useCallback(({ onExportReport }: { onExportReport: () => void }) => {

        const handleScoreChange = (issueId: string, field: keyof ImpactScores[string], value: string) => {
            const numValue = value === '' ? undefined : parseFloat(value);
            if (numValue !== undefined && (numValue < 1 || numValue > 5)) return;
            setImpactScores(prev => ({
                ...prev,
                [issueId]: {
                    ...prev[issueId],
                    [field]: numValue
                }
            }));
        };

        const handleFileParse = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if (!file) return;

            setIsParsing(true);
            setError(null);
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result as string;
                    const lines = text.split(/\r\n|\n/).filter(line => line.trim() !== '');
                    if (lines.length < 2) throw new Error("CSV 檔案沒有足夠的數據。");

                    const headers = lines[0].split(',').map(h => h.trim());
                    const issueMap = new Map<string, MaterialIssue>(assessableIssues.map(i => [i.name, i]));

                    const headerMapping: { index: number; id: string; type: 'pos' | 'neg'; metric: 'L' | 'I' }[] = [];

                    headers.forEach((header, index) => {
                        const match = header.match(/\[(正面|負面)\]\s*(.+?)\s*\[(可能性|衝擊程度)\]/);
                        if (match) {
                            const [, typeStr, issueName, metricStr] = match;
                            const issue = issueMap.get(issueName.trim());
                            if (issue) {
                                headerMapping.push({
                                    index,
                                    id: issue.id,
                                    type: typeStr === '正面' ? 'pos' : 'neg',
                                    metric: metricStr === '可能性' ? 'L' : 'I'
                                });
                            }
                        }
                    });

                    const scoresSum: Record<string, { [key in keyof ImpactScores[string]]: { sum: number, count: number } }> = {};

                    for (let i = 1; i < lines.length; i++) {
                        const data = lines[i].split(',');
                        headerMapping.forEach(({ index, id, type, metric }) => {
                            const score = parseFloat(data[index]);
                            if (!isNaN(score) && score >= 1 && score <= 5) {
                                const key = `${type}${metric}` as keyof ImpactScores[string];
                                if (!scoresSum[id]) (scoresSum as any)[id] = {};
                                if (!scoresSum[id][key]) (scoresSum[id] as any)[key] = { sum: 0, count: 0 };
                                scoresSum[id][key].sum += score;
                                scoresSum[id][key].count++;
                            }
                        });
                    }

                    const newImpactScores: ImpactScores = {};
                    for (const id in scoresSum) {
                        (newImpactScores as any)[id] = {};
                        for (const key in scoresSum[id]) {
                            const typedKey = key as keyof ImpactScores[string];
                            const { sum, count } = scoresSum[id][typedKey];
                            if (count > 0) {
                                (newImpactScores as any)[id][typedKey] = parseFloat((sum / count).toFixed(2));
                            }
                        }
                    }
                    setImpactScores(newImpactScores);
                } catch (err) {
                    console.error("CSV Parsing Error:", err);
                    setError("解析 CSV 檔案失敗，請確認格式是否正確。");
                } finally {
                    setIsParsing(false);
                }
            };
            reader.readAsText(file);
        };

        const handleThresholdChange = (type: keyof typeof thresholds, value: number) => {
            setThresholds(prev => ({ ...prev, [type]: value }));
        };

        const totalRespondents = stakeholderGroups.reduce((sum, group) => sum + (Number(group.count) || 0), 0);
        const stakeholderNames = stakeholderGroups.map(g => g.name).join('、');

        const ThresholdSlider: React.FC<{ label: string, value: number, onChange: (value: number) => void }> = ({ label, value, onChange }) => (
            <div>
                <label className="block text-sm font-medium text-gray-700">{label}: <span className="font-bold text-green-700">{value}</span></label>
                <input
                    type="range"
                    min="1" max="5" step="0.1"
                    value={value}
                    onChange={e => onChange(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
            </div>
        );

        return (
            <div className="space-y-8">
                {/* 1. Data Input */}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-database mr-3 text-gray-500"></i>1. 數據輸入</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 bg-white rounded-lg shadow-md border">
                            <h3 className="font-semibold text-lg mb-2 text-gray-800">A. Google Sheet (CSV) 快速匯入</h3>
                            <p className="text-sm text-gray-600 mb-4">請上傳您在第三階段回收的 Google Sheet (.csv 格式)，系統將自動計算平均分數。</p>
                            <input type="file" accept=".csv" onChange={handleFileParse} ref={fileInputRef} className="hidden" />
                            <button onClick={() => fileInputRef.current?.click()} disabled={isParsing} className="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400">
                                {isParsing ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>解析中...</> : <><i className="fa-solid fa-upload mr-2"></i>上傳 CSV 檔案</>}
                            </button>
                            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-md border">
                            <h3 className="font-semibold text-lg mb-2 text-gray-800">B. 手動輸入模式</h3>
                            <p className="text-sm text-gray-600 mb-4">若您透過線下訪談取得共識，可在此直接填寫每個議題的最終平均分數 (1-5分)。</p>
                        </div>
                    </div>
                    <div className="mt-4 bg-white rounded-lg shadow-md border overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50"><tr>
                                <th rowSpan={2} className="p-2 border text-center font-semibold">議題名稱</th>
                                <th colSpan={2} className="p-2 border text-center font-semibold bg-green-50">正面衝擊</th>
                                <th colSpan={2} className="p-2 border text-center font-semibold bg-red-50">負面衝擊</th>
                            </tr><tr>
                                    <th className="p-2 border text-center font-semibold bg-green-50">可能性</th><th className="p-2 border text-center font-semibold bg-green-50">衝擊度</th>
                                    <th className="p-2 border text-center font-semibold bg-red-50">可能性</th><th className="p-2 border text-center font-semibold bg-red-50">衝擊度</th>
                                </tr></thead>
                            <tbody>
                                {assessableIssues.map(issue => (
                                    <tr key={issue.id}>
                                        <td className="p-2 border font-medium">{issue.name}</td>
                                        {(['posL', 'posI', 'negL', 'negI'] as const).map(key => (
                                            <td key={key} className="p-1 border">
                                                <input type="number" min="1" max="5" step="0.1" value={impactScores[issue.id]?.[key] || ''} onChange={e => handleScoreChange(issue.id, key, e.target.value)} className="w-full p-1 text-center border-gray-300 rounded" />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 2. Thresholds & Analysis */}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-sliders mr-3 text-gray-500"></i>2. 閥值設定與重大性矩陣圖</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold mb-2">正面衝擊閥值</h4>
                                <ThresholdSlider label="可能性" value={thresholds.posL} onChange={v => handleThresholdChange('posL', v)} />
                                <ThresholdSlider label="衝擊度" value={thresholds.posI} onChange={v => handleThresholdChange('posI', v)} />
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">負面衝擊閥值</h4>
                                <div className="flex items-center space-x-4 mb-2 text-sm">
                                    <label><input type="radio" name="negMode" value="both" checked={negativeThresholdMode === 'both'} onChange={() => setNegativeThresholdMode('both')} /> 同時考量</label>
                                    <label><input type="radio" name="negMode" value="impactOnly" checked={negativeThresholdMode === 'impactOnly'} onChange={() => setNegativeThresholdMode('impactOnly')} /> 僅考量衝擊度</label>
                                </div>
                                {negativeThresholdMode === 'both' && <ThresholdSlider label="可能性" value={thresholds.negL} onChange={v => handleThresholdChange('negL', v)} />}
                                <ThresholdSlider label="衝擊度" value={thresholds.negI} onChange={v => handleThresholdChange('negI', v)} />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                        <MaterialityMatrix title="正面衝擊 (機會)" issues={assessableIssues} scores={impactScores} thresholdX={thresholds.posI} thresholdY={thresholds.posL} xKey="posI" yKey="posL" />
                        <MaterialityMatrix title="負面衝擊 (風險)" issues={assessableIssues} scores={impactScores} thresholdX={thresholds.negI} thresholdY={thresholds.negL} xKey="negI" yKey="negL" isImpactOnlyMode={negativeThresholdMode === 'impactOnly'} />
                    </div>
                </div>

                {/* 3. Final Material Topics */}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-clipboard-list mr-3 text-gray-500"></i>3. 最終重大主題列表</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border">
                        {materialTopics.length > 0 ? (
                            <ul className="list-disc list-inside space-y-2">
                                {materialTopics.map(issue => <li key={issue.id} className="font-semibold text-gray-700">{issue.name}</li>)}
                            </ul>
                        ) : (
                            <p className="text-gray-500">根據目前的閥值設定，尚無重大主題。請調整閥值或檢查輸入數據。</p>
                        )}
                    </div>
                </div>

                {/* 4. Conclusion */}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-circle-exclamation mr-3 text-gray-500"></i>4. 結論與下一步</h2>
                    <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg">
                        <h4 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-gavel mr-2"></i>高階治理單位核准建議</h4>
                        <p className="text-sm text-blue-800 mt-2">本次分析的利害關係人基礎涵蓋了 <strong>{stakeholderNames}</strong> 等 <strong>{stakeholderGroups.length}</strong> 個群體，共規劃回收 <strong>{totalRespondents}</strong> 份問卷。重大性分析的最後一步，是將此分析的過程、重大性矩陣圖與最終主題列表，提報至**董事會**或**永續發展委員會**等最高治理單位進行檢視與核准。此舉不僅確保了決策的最高層級支持，也完成了 GRI 準則所要求的治理流程，為後續的管理方針與報告書撰寫奠定穩固基礎。</p>
                    </div>
                    <div className="mt-6 text-center space-x-4">
                        <button
                            onClick={onExportReport}
                            disabled={materialTopics.length === 0}
                            className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors shadow-md"
                        >
                            <i className="fa-solid fa-file-pdf mr-2"></i>匯出初步報告
                        </button>
                    </div>
                </div>
            </div>
        );
    }, [assessableIssues, impactScores, thresholds, negativeThresholdMode, error, isParsing, materialTopics, stakeholderGroups]);

    const FinancialImpactAssessmentStep = useCallback(() => {
        const handleInternalStakeholderChange = (id: string, field: 'name' | 'count', value: string) => {
            setInternalStakeholderGroups(prev => prev.map(group => {
                if (group.id === id) {
                    if (field === 'count') {
                        const count = parseInt(value, 10);
                        return { ...group, count: isNaN(count) ? 0 : count };
                    }
                    return { ...group, [field]: value };
                }
                return group;
            }));
        };

        const addInternalStakeholderGroup = () => {
            setInternalStakeholderGroups(prev => [...prev, { id: `${Date.now()}`, name: '', count: 0 }]);
        };

        const removeInternalStakeholderGroup = (id: string) => {
            setInternalStakeholderGroups(prev => prev.filter(group => group.id !== id));
        };

        return (
            <div className="space-y-8">
                {isGasModalOpen && generatedGasCode && (
                    <GasCodeModal code={generatedGasCode} onClose={() => setIsGasModalOpen(false)} title="Google Apps Script (GAS) - 內部問卷" />
                )}
                {isAddTopicModalOpen && (
                    <AddTopicModal
                        onClose={() => setIsAddTopicModalOpen(false)}
                        onAddTopic={(topic) => setAdditionalTopics(prev => [...prev, topic])}
                    />
                )}
                {isAddFromMasterListModalOpen && (
                    <AddFromMasterListModal
                        allIssues={allIssues}
                        alreadySelectedIds={new Set(topicsForDoubleMateriality.map(t => t.id))}
                        onAddTopics={(issues) => {
                            setAdditionalTopics(prev => {
                                const existingIds = new Set(prev.map(p => p.id));
                                const newIssues = issues.filter(i => !existingIds.has(i.id));
                                return [...prev, ...newIssues];
                            });
                        }}
                        onClose={() => setIsAddFromMasterListModalOpen(false)}
                    />
                )}

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-users-gear mr-3 text-gray-500"></i>1. 設定內部評估對象</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-200/80">
                        <p className="text-sm text-gray-600 mb-4">雙重重大性的「財務衝擊」評估通常由企業內部高階管理層或核心投資人進行。請設定評估對象及預計回收數量。</p>
                        <div className="space-y-2">
                            <div className="flex items-center font-semibold text-sm text-gray-600 px-2">
                                <div className="w-2/5 pr-2">評估對象類別</div>
                                <div className="w-2/5 px-2">預計回收數量</div>
                                <div className="w-1/5 pl-2"></div>
                            </div>
                            {internalStakeholderGroups.map(group => (
                                <div key={group.id} className="flex items-center bg-gray-50 p-2 rounded-md">
                                    <div className="w-2/5 pr-2">
                                        <input type="text" value={group.name} onChange={e => handleInternalStakeholderChange(group.id, 'name', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                                    </div>
                                    <div className="w-2/5 px-2">
                                        <input type="number" value={group.count} onChange={e => handleInternalStakeholderChange(group.id, 'count', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" min="1" />
                                    </div>
                                    <div className="w-1/5 pl-2 text-right">
                                        <button onClick={() => removeInternalStakeholderGroup(group.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                            <i className="fa-solid fa-trash-can"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <button onClick={addInternalStakeholderGroup} className="w-full mt-2 px-4 py-2 text-sm font-semibold text-green-700 bg-green-50 rounded-md hover:bg-green-100 border border-dashed border-green-300 transition-colors">
                                <i className="fa-solid fa-plus mr-2"></i>新增一列
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-file-signature mr-3 text-gray-500"></i>2. 產生內部財務衝擊評估問卷</h2>
                    <div className="p-4 bg-blue-50/70 border-l-4 border-blue-300 rounded-r-lg mb-6">
                        <h4 className="font-semibold text-blue-900 flex items-center"><i className="fa-solid fa-circle-info mr-2"></i>評估說明</h4>
                        <p className="text-sm text-blue-800 mt-2">此問卷將針對先前鑑別出的重大主題（包含衝擊重大性與可能的額外財務重大性議題），評估其對公司產生的「財務機會」與「財務風險」。</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-md border border-gray-200/80 overflow-hidden mb-6">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h4 className="font-semibold text-gray-800">待評估議題預覽 (包含潛在雙重重大議題)</h4>
                            <div className="flex flex-wrap gap-2">
                                <button onClick={() => setIsAddTopicModalOpen(true)} className="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 rounded-md hover:bg-indigo-100 border border-dashed border-indigo-300 transition-colors">
                                    <i className="fa-solid fa-plus mr-1.5"></i>新增內部議題
                                </button>
                                <button onClick={() => setIsAddFromMasterListModalOpen(true)} className="px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-50 rounded-md hover:bg-purple-100 border border-dashed border-purple-300 transition-colors">
                                    <i className="fa-solid fa-list-check mr-1.5"></i>從總表追加
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            {topicsForDoubleMateriality.length > 0 ? (
                                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm columns-2">
                                    {topicsForDoubleMateriality.map(issue => <li key={issue.id}>{issue.name}</li>)}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500 italic text-center">尚無待評估議題。</p>
                            )}
                        </div>
                    </div>

                    <div className="text-center p-6 bg-white rounded-lg shadow-md border border-dashed">
                        <button
                            onClick={() => handleGenerateGasScript(topicsForDoubleMateriality, {}, internalStakeholderGroups, true)}
                            disabled={topicsForDoubleMateriality.length === 0 || !isInternalStakeholderDataValid}
                            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
                        >
                            <i className="fa-brands fa-google mr-2"></i>產生 Google Form 問卷腳本 (GAS)
                        </button>
                        {!isInternalStakeholderDataValid && <p className="text-sm text-red-500 mt-2">請先完成評估對象的設定。</p>}
                        {topicsForDoubleMateriality.length === 0 && <p className="text-sm text-red-500 mt-2">請至少選擇或新增一個議題進行評估。</p>}
                    </div>
                </div>
            </div>
        );
    }, [internalStakeholderGroups, isGasModalOpen, generatedGasCode, handleGenerateGasScript, topicsForDoubleMateriality, isInternalStakeholderDataValid, isAddTopicModalOpen, isAddFromMasterListModalOpen, allIssues]);

    const DoubleMaterialityAnalysisStep = useCallback(() => {

        const handleScoreChange = (issueId: string, field: keyof FinancialImpactScores[string], value: string) => {
            const numValue = value === '' ? undefined : parseFloat(value);
            if (numValue !== undefined && (numValue < 1 || numValue > 5)) return;
            setFinancialImpactScores(prev => ({
                ...prev,
                [issueId]: {
                    ...prev[issueId],
                    [field]: numValue
                }
            }));
        };

        const handleFinancialFileParse = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if (!file) return;

            setIsParsingFinancial(true);
            setError(null);
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result as string;
                    const lines = text.split(/\r\n|\n/).filter(line => line.trim() !== '');
                    if (lines.length < 2) throw new Error("CSV 檔案格式不符或沒有數據。");

                    const headers = lines[0].split(',').map(h => h.trim());
                    const issueMap = new Map<string, MaterialIssue>(topicsForDoubleMateriality.map(i => [i.name, i]));

                    const headerMapping: { index: number; id: string; metric: 'opportunity' | 'risk' }[] = [];

                    headers.forEach((header, index) => {
                        // Updated Regex to handle different question formats
                        const match = header.match(/(.+?)\s*\[(財務機會|財務風險)\]/);
                        const rowMatch = headers[0].includes('財務機會') && headers[0].includes('財務風險');

                        if (match) { // Column-based format
                            const [, issueName, metricStr] = match;
                            const issue = issueMap.get(issueName.trim());
                            if (issue) {
                                headerMapping.push({
                                    index,
                                    id: issue.id,
                                    metric: metricStr === '財務機會' ? 'opportunity' : 'risk'
                                });
                            }
                        } else if (rowMatch) { // Row-based format from GAS
                            const issueTitleMatch = header.match(/^(.*?) \[Rows: 財務機會, 財務風險\]$/);
                            if (issueTitleMatch) {
                                const issueName = issueTitleMatch[1].trim();
                                const issue = issueMap.get(issueName);
                                if (issue) {
                                    headerMapping.push({ index, id: issue.id, metric: 'opportunity' });
                                    headerMapping.push({ index: index + 1, id: issue.id, metric: 'risk' });
                                }
                            }
                        }
                    });
                    // FIX: Changed scoresSum type to allow partial initialization, preventing type errors.
                    const scoresSum: Record<string, Partial<{ [key in keyof FinancialImpactScores[string]]: { sum: number, count: number } }>> = {};

                    for (let i = 1; i < lines.length; i++) {
                        const data = lines[i].split(',');
                        headerMapping.forEach(({ index, id, metric }) => {
                            if (data[index] === undefined) return;
                            const score = parseFloat(data[index]);
                            if (!isNaN(score) && score >= 1 && score <= 5) {
                                // FIX: Updated logic to safely initialize and update scores.
                                const key = metric as keyof FinancialImpactScores[string];
                                if (!scoresSum[id]) {
                                    scoresSum[id] = {};
                                }
                                if (!scoresSum[id][key]) {
                                    scoresSum[id][key] = { sum: 0, count: 0 };
                                }
                                const scoreItem = scoresSum[id][key];
                                if (scoreItem) {
                                    scoreItem.sum += score;
                                    scoreItem.count++;
                                }
                            }
                        });
                    }

                    const newFinancialScores: FinancialImpactScores = {};
                    for (const id in scoresSum) {
                        newFinancialScores[id] = {};
                        for (const key in scoresSum[id]) {
                            const typedKey = key as keyof FinancialImpactScores[string];
                            const scoreData = scoresSum[id][typedKey];
                            if (scoreData && scoreData.count > 0) {
                                (newFinancialScores[id] as any)[typedKey] = parseFloat((scoreData.sum / scoreData.count).toFixed(2));
                            }
                        }
                    }
                    setFinancialImpactScores(prev => ({ ...prev, ...newFinancialScores }));

                } catch (err) {
                    console.error("Financial CSV Parsing Error:", err);
                    setError("解析財務衝擊 CSV 檔案失敗，請確認格式是否正確。");
                } finally {
                    setIsParsingFinancial(false);
                }
            };
            reader.readAsText(file);
        };

        return (
            <div className="space-y-8">
                {isAddTopicModalOpen && (
                    <AddTopicModal
                        onClose={() => setIsAddTopicModalOpen(false)}
                        onAddTopic={(topic) => setAdditionalTopics(prev => [...prev, topic])}
                    />
                )}
                {isAddFromMasterListModalOpen && (
                    <AddFromMasterListModal
                        allIssues={allIssues}
                        alreadySelectedIds={new Set(topicsForDoubleMateriality.map(t => t.id))}
                        onAddTopics={(issues) => {
                            setAdditionalTopics(prev => {
                                const existingIds = new Set(prev.map(p => p.id));
                                const newIssues = issues.filter(i => !existingIds.has(i.id));
                                return [...prev, ...newIssues];
                            });
                        }}
                        onClose={() => setIsAddFromMasterListModalOpen(false)}
                    />
                )}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-coins mr-3 text-gray-500"></i>1. 財務衝擊數據輸入</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-gray-800">A. CSV 快速匯入</h3>
                                <p className="text-sm text-gray-600 mb-4">請上傳內部問卷回收的 Google Sheet (.csv 格式)。</p>
                                <input type="file" accept=".csv" onChange={handleFinancialFileParse} ref={financialFileInputRef} className="hidden" />
                                <button onClick={() => financialFileInputRef.current?.click()} disabled={isParsingFinancial} className="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400">
                                    {isParsingFinancial ? <><i className="fa-solid fa-spinner fa-spin mr-2"></i>解析中...</> : <><i className="fa-solid fa-upload mr-2"></i>上傳財務衝擊 CSV</>}
                                </button>
                                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-gray-800">B. 手動輸入</h3>
                                <p className="text-sm text-gray-600 mb-4">或在此直接填寫每個重大主題的財務機會與風險平均分數 (1-5分)。</p>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50"><tr>
                                    <th className="p-2 border font-semibold">重大主題</th>
                                    <th className="p-2 border font-semibold bg-green-50">財務機會</th>
                                    <th className="p-2 border font-semibold bg-red-50">財務風險</th>
                                </tr></thead>
                                <tbody>
                                    {topicsForDoubleMateriality.map(issue => (
                                        <tr key={issue.id}>
                                            <td className="p-2 border font-medium">{issue.name}</td>
                                            <td className="p-1 border"><input type="number" min="1" max="5" step="0.1" value={financialImpactScores[issue.id]?.opportunity || ''} onChange={e => handleScoreChange(issue.id, 'opportunity', e.target.value)} className="w-full p-1 text-center border-gray-300 rounded" /></td>
                                            <td className="p-1 border"><input type="number" min="1" max="5" step="0.1" value={financialImpactScores[issue.id]?.risk || ''} onChange={e => handleScoreChange(issue.id, 'risk', e.target.value)} className="w-full p-1 text-center border-gray-300 rounded" /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="pt-4 flex flex-wrap gap-2">
                            <button onClick={() => setIsAddTopicModalOpen(true)} className="px-4 py-2 text-sm font-semibold text-indigo-700 bg-indigo-50 rounded-md hover:bg-indigo-100 border border-dashed border-indigo-300 transition-colors">
                                <i className="fa-solid fa-plus mr-2"></i>新增內部議題
                            </button>
                            <button onClick={() => setIsAddFromMasterListModalOpen(true)} className="px-4 py-2 text-sm font-semibold text-purple-700 bg-purple-50 rounded-md hover:bg-purple-100 border border-dashed border-purple-300 transition-colors">
                                <i className="fa-solid fa-list-check mr-2"></i>從總表追加
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-border-all mr-3 text-gray-500"></i>2. 雙重重大性矩陣圖</h2>
                    <DoubleMaterialityMatrix
                        materialTopics={topicsForDoubleMateriality}
                        impactScores={impactScores}
                        financialImpactScores={financialImpactScores}
                    />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-3"><i className="fa-solid fa-clipboard-list mr-3 text-gray-500"></i>3. 最終雙重重大主題與報告匯出</h2>
                    <div className="p-4 bg-white rounded-lg shadow-md border">
                        <h3 className="font-semibold text-lg mb-2 text-gray-800">最終鑑別主題</h3>
                        {doubleMaterialTopics.length > 0 ? (
                            <ul className="list-disc list-inside space-y-2">
                                {doubleMaterialTopics.map(issue => <li key={issue.id} className="font-semibold text-gray-700">{issue.name}</li>)}
                            </ul>
                        ) : (
                            <p className="text-gray-500">根據目前的分析，尚無符合雙重重大性標準的主題。</p>
                        )}
                        <div className="mt-6 text-center">
                            <button
                                onClick={() => setIsViewingReport(true)}
                                disabled={doubleMaterialTopics.length === 0}
                                className="px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors shadow-lg transform hover:scale-105"
                            >
                                <i className="fa-solid fa-file-pdf mr-2"></i> 匯出完整報告
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        )
    }, [topicsForDoubleMateriality, isAddTopicModalOpen, allIssues, isAddFromMasterListModalOpen, impactScores, financialImpactScores, error, isParsingFinancial, doubleMaterialTopics]);

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="h-full overflow-y-auto p-4 md:p-6">
                        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-lg shadow-lg border border-gray-200/80">
                            <i className="fa-solid fa-sitemap text-5xl text-green-600 mb-6"></i>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">第一階段：了解組織脈絡</h2>
                            <p className="text-gray-600 max-w-2xl mb-8">
                                此步驟旨在歸納出與企業最攸關的永續議題。請先選擇您所屬的產業別，系統將會為您載入該產業的通用重大議題範本，作為您分析的起點。
                            </p>

                            {/* Data Source Selection */}
                            <div className="w-full max-w-2xl mb-8">
                                <AdaptiveCard className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border-blue-100 p-4 text-left">
                                    <H3 className="text-blue-900 mb-3 flex items-center text-sm font-bold">
                                        <i className="fa-solid fa-database mr-2 text-blue-600"></i>
                                        資料來源選擇
                                    </H3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <button
                                            onClick={handleImportFromProject}
                                            disabled={!activeProfile}
                                            className={`p-4 rounded-lg border text-left transition-all flex items-center ${dataSource === 'project'
                                                ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-200'
                                                : 'border-gray-200 bg-white hover:border-blue-300'
                                                } ${!activeProfile ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-md flex items-center justify-center mr-3 ${dataSource === 'project' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                                <i className="fa-solid fa-diagram-project text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900">從專案帶入</div>
                                                <div className="text-xs text-gray-500 truncate max-w-[150px]">
                                                    {activeProfile ? activeProfile.companyName : '無可用專案'}
                                                </div>
                                            </div>
                                            {dataSource === 'project' && <i className="fa-solid fa-check text-blue-500 ml-auto"></i>}
                                        </button>

                                        <button
                                            onClick={() => setDataSource('manual')}
                                            className={`p-4 rounded-lg border text-left transition-all flex items-center ${dataSource === 'manual'
                                                ? 'border-green-500 bg-green-50 ring-1 ring-green-200'
                                                : 'border-gray-200 bg-white hover:border-green-300'
                                                }`}
                                        >
                                            <div className={`w-10 h-10 rounded-md flex items-center justify-center mr-3 ${dataSource === 'manual' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                                                <i className="fa-solid fa-keyboard text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900">手動設定</div>
                                                <div className="text-xs text-gray-500">不連結專案</div>
                                            </div>
                                            {dataSource === 'manual' && <i className="fa-solid fa-check text-green-500 ml-auto"></i>}
                                        </button>
                                    </div>
                                </AdaptiveCard>
                            </div>

                            <div className="w-full max-w-md">
                                <select
                                    value={selectedIndustry}
                                    onChange={(e) => setSelectedIndustry(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 text-lg"
                                >
                                    <option value="" disabled>請選擇您的產業...</option>
                                    {INDUSTRIES.map(ind => <option key={ind.key} value={ind.key}>{ind.name}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="flex flex-col h-full p-4 md:p-6">
                        <div className="text-center mb-8 flex-shrink-0">
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">第二階段：鑑別重大議題</h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                系統已為您載入 <strong>{INDUSTRIES.find(i => i.key === selectedIndustry)?.name}</strong> 的議題範本。請從右側總表中，篩選出約 30 項與貴公司營運相關的潛在重大議題，加入左側的候選清單。
                            </p>
                        </div>
                        <div className="flex gap-8 flex-grow min-h-0">
                            <aside className={`flex flex-col flex-shrink-0 transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-16' : 'w-full sm:w-80 md:w-96 lg:w-[45%]'}`}>
                                <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col">
                                    <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between flex-shrink-0">
                                        {!isSidebarCollapsed && (
                                            <div className="flex items-center justify-between w-full">
                                                <h3 className="text-lg font-bold text-gray-800 whitespace-nowrap">候選議題清單</h3>
                                                <button onClick={handleClearAll} className="text-sm text-gray-500 hover:text-red-600 font-semibold transition-colors">
                                                    <i className="fa-solid fa-trash-can mr-1.5"></i>全部清除
                                                </button>
                                            </div>
                                        )}
                                        <button
                                            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                                            className={`p-2 rounded-md hover:bg-gray-200 transition-colors ${isSidebarCollapsed ? 'w-full' : ''}`}
                                            title={isSidebarCollapsed ? '展開側邊欄' : '收合側邊欄'}
                                        >
                                            <i className={`fa-solid fa-fw ${isSidebarCollapsed ? 'fa-angles-left' : 'fa-angles-right'}`}></i>
                                        </button>
                                    </div>
                                    <div className={`flex flex-col flex-grow min-h-0 ${isSidebarCollapsed ? 'hidden' : ''}`}>
                                        <SelectedIssues
                                            selectedIssues={selectedIssues}
                                            onDeselectIssue={handleDeselectIssue}
                                        />
                                    </div>
                                </div>
                            </aside>
                            <main className={`flex-grow min-h-0 ${!isSidebarCollapsed ? 'hidden sm:flex' : 'flex'} flex-col`}>
                                <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col">
                                    <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex-shrink-0">
                                        <h3 className="text-lg font-bold text-gray-800">議題總表</h3>
                                    </div>
                                    <div className="flex-shrink-0 bg-white p-4 border-b border-gray-200 space-y-4">
                                        <button
                                            onClick={() => handleApplyPreset('regulator')}
                                            className="w-full text-left px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-green-50 hover:border-green-400 transition-colors text-sm font-medium text-gray-800"
                                        >
                                            <i className="fa-solid fa-landmark mr-2 text-gray-500"></i>追加「金融主管機關」關注焦點
                                        </button>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="或自由搜尋議題名稱、描述、GRI 編號..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                            />
                                            <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-gray-600 flex-shrink-0">ESG 面向:</span>
                                                <div className="flex flex-wrap gap-2">
                                                    {ESG_CATEGORIES.map(category => (
                                                        <button key={category} onClick={() => setActiveEsgCategory(category)}
                                                            className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors duration-200 ${activeEsgCategory === category ? 'bg-green-600 text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                                                            {category}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-gray-600 flex-shrink-0">相關標準:</span>
                                                <div className="flex flex-wrap gap-2">
                                                    {STANDARDS.map(standard => (
                                                        <button key={standard} onClick={() => setActiveStandard(standard)}
                                                            className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors duration-200 ${activeStandard === standard ? 'bg-blue-600 text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                                                            {standard}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <IssueList
                                        issues={filteredIssues}
                                        onSelectIssue={handleSelectIssue}
                                        selectedIssueIds={selectedIssueIds}
                                    />
                                </div>
                            </main>
                        </div>
                    </div>
                );
            case 3:
                return <div className="h-full overflow-y-auto p-4 md:p-6"><ImpactAssessmentStep /></div>;
            case 4:
                return <div className="h-full overflow-y-auto p-4 md:p-6"><FinalizationStep onExportReport={() => setIsViewingReport(true)} /></div>;
            case 5:
                return <div className="h-full overflow-y-auto p-4 md:p-6"><FinancialImpactAssessmentStep /></div>;
            case 6:
                return <div className="h-full overflow-y-auto p-4 md:p-6"><DoubleMaterialityAnalysisStep /></div>;
            default:
                return null;
        }
    }

    const contextData = {
        currentStep,
        selectedIndustry,
        selectedIssues,
        stakeholderGroups,
        assessmentScenarios,
        impactScores,
        financialImpactScores,
        materialTopics,
        doubleMaterialTopics
    };

    return (
        <BaseModuleWrapper
            moduleId="ESG_MATERIALITY"
            moduleName="ESG 重大主題分析"
            initialData={contextData}
        >
            {isViewingReport ? (
                <MaterialityReportView
                    selectedIndustry={selectedIndustry}
                    selectedIssues={selectedIssues}
                    stakeholderGroups={stakeholderGroups}
                    impactScores={impactScores}
                    financialImpactScores={financialImpactScores}
                    thresholds={thresholds}
                    negativeThresholdMode={negativeThresholdMode}
                    materialTopics={topicsForDoubleMateriality}
                    doubleMaterialTopics={doubleMaterialTopics}
                    onBackToEditor={() => setIsViewingReport(false)}
                />
            ) : (
                <div className="animate-fade-in flex flex-col h-full bg-gray-50 rounded-lg shadow-lg border border-gray-200/80">
                    <div className="flex-shrink-0 p-6 border-b border-gray-200 bg-white rounded-t-lg">
                        <Stepper currentStep={currentStep} />
                    </div>

                    <div className="flex-grow min-h-0">
                        {renderStepContent()}
                    </div>

                    <div className="flex justify-between items-center p-4 bg-white border-t border-gray-200 flex-shrink-0 rounded-b-lg shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.05)]">
                        <button
                            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                            disabled={currentStep === 1}
                            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                        >
                            <i className="fa-solid fa-arrow-left mr-2"></i>上一步
                        </button>
                        {currentStep === STEPS.length ? (
                            <button
                                onClick={() => setIsViewingReport(true)}
                                disabled={doubleMaterialTopics.length === 0}
                                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400"
                            >
                                完成並匯出報告<i className="fa-solid fa-flag-checkered ml-2"></i>
                            </button>
                        ) : (
                            <button
                                onClick={() => setCurrentStep(prev => Math.min(STEPS.length, prev + 1))}
                                disabled={
                                    (currentStep === 1 && !selectedIndustry) ||
                                    (currentStep === 2 && selectedIssues.length === 0) ||
                                    (currentStep === 3 && (Object.keys(assessmentScenarios).length === 0 || !isStakeholderDataValid)) ||
                                    (currentStep === 4 && materialTopics.length === 0) ||
                                    (currentStep === 5 && !isInternalStakeholderDataValid)
                                }
                                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                            >
                                下一步<i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>
                        )}
                    </div>
                    {isAddTopicModalOpen && (
                        <AddTopicModal
                            onClose={() => setIsAddTopicModalOpen(false)}
                            onAddTopic={(topic) => setAdditionalTopics(prev => [...prev, topic])}
                        />
                    )}
                    {isAddFromMasterListModalOpen && (
                        <AddFromMasterListModal
                            allIssues={allIssues}
                            alreadySelectedIds={new Set(topicsForDoubleMateriality.map(t => t.id))}
                            onAddTopics={(issues) => {
                                setAdditionalTopics(prev => {
                                    const existingIds = new Set(prev.map(p => p.id));
                                    const newIssues = issues.filter(i => !existingIds.has(i.id));
                                    return [...prev, ...newIssues];
                                });
                            }}
                            onClose={() => setIsAddFromMasterListModalOpen(false)}
                        />
                    )}
                </div>
            )}
        </BaseModuleWrapper>
    );
};

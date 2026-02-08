import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { LearningSetup, ModuleNode, LearningCurriculum } from '../../types/learningTypes';
import { IFRS_SASB_INDUSTRIES, searchIndustries } from '../../services/IndustryClassification';
import { LEARNING_MODULES } from '../../data/moduleContent';
import { LearningSetupService } from '../../services/LearningSetupService';
import { RichProfileCard } from '../shared/RichProfileCard';

interface LearningSetupWizardProps {
    initialData?: Partial<LearningSetup>;
    existingCurriculums: LearningCurriculum[];
    onSelectCurriculum: (curriculum: LearningCurriculum) => void;
    onComplete: (data: LearningSetup) => void;
    onGenerateQuestions: (setup: Partial<LearningSetup>) => Promise<any[]>;
}

type Step = 1 | 2 | 3 | 4;

export const LearningSetupWizard: React.FC<LearningSetupWizardProps> = ({
    initialData,
    existingCurriculums,
    onSelectCurriculum,
    onComplete,
    onGenerateQuestions
}) => {
    const [currentStep, setCurrentStep] = useState<Step>(1);
    const [direction, setDirection] = useState(0);
    const [setupData, setSetupData] = useState<Partial<LearningSetup>>({
        industry: '',
        companySize: 'medium',
        role: '',
        knowledgeLevel: { esg: 3, carbon: 3, reporting: 3 },
        learningPreferences: {
            focusAreas: [],
            learningGoals: [],
            learningDepth: 'general'
        },
        companyContext: {
            hasSustainabilityReport: false,
            currentChallenges: []
        },
        ...initialData
    });

    const [industrySearch, setIndustrySearch] = useState('');
    const [roleSuggestions] = useState(['永續經理', '環安衛工程師', '財務主管', '廠務主管', '一般員工', '執行長/總經理', '投資人關係']);
    const [dynamicAnswers, setDynamicAnswers] = useState<Record<string, string>>({});
    const [expandedModules, setExpandedModules] = useState<string[]>([]);

    // Dynamic Questions State
    const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
    const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);

    console.log('[LearningSetupWizard] existingCurriculums prop:', existingCurriculums.length);

    // Trigger question generation when entering Step 4
    useEffect(() => {
        if (currentStep === 4 && generatedQuestions.length === 0 && !isGeneratingQuestions) {
            const generate = async () => {
                setIsGeneratingQuestions(true);
                try {
                    toast.loading('AI 正在為您量身打造診斷問題...', { id: 'gen-q' });
                    const questions = await onGenerateQuestions(setupData);
                    setGeneratedQuestions(questions);
                    toast.success('診斷問題已生成！', { id: 'gen-q' });
                } catch (error) {
                    console.error('Failed to generate questions:', error);
                    toast.error('生成問題失敗，使用預設問題', { id: 'gen-q' });
                    // Fallback handled by service
                } finally {
                    setIsGeneratingQuestions(false);
                }
            };
            generate();
        }
    }, [currentStep]);

    const handleNext = () => {
        if (currentStep < 4) {
            setDirection(1);
            setCurrentStep((prev) => (prev + 1) as Step);
        } else {
            if (isSetupComplete(setupData)) {
                onComplete(setupData as LearningSetup);
            }
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setDirection(-1);
            setCurrentStep((prev) => (prev - 1) as Step);
        }
    };

    const isSetupComplete = (data: Partial<LearningSetup>): data is LearningSetup => {
        return !!(data.industry && data.role && data.knowledgeLevel && data.learningPreferences && data.companyContext);
    };

    const updateData = (updates: Partial<LearningSetup>) => {
        setSetupData(prev => ({ ...prev, ...updates }));
    };

    const toggleModuleExpand = (moduleId: string) => {
        setExpandedModules(prev =>
            prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
        );
    };

    const toggleFocusArea = (moduleId: string) => {
        // Single Select: Replace entire array with new selection
        updateData({
            learningPreferences: {
                ...setupData.learningPreferences!,
                focusAreas: [moduleId]
            }
        });
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0
        })
    };

    const renderStep1 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">🎓 開始您的 ESG 學習旅程</h2>

            {/* Resume Learning Section */}
            {existingCurriculums.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">或是繼續之前的課程</h3>
                    <div className="grid grid-cols-1 gap-3">
                        {existingCurriculums.map((curr) => (
                            <motion.button
                                key={curr.id}
                                whileHover={{ scale: 1.01, backgroundColor: '#EFF6FF', borderColor: '#3B82F6' }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => onSelectCurriculum?.(curr)}
                                className="p-4 border border-gray-200 rounded-xl bg-white text-left group shadow-sm hover:shadow-md flex items-center justify-between"
                            >
                                <div>
                                    <h4 className="font-bold text-gray-800">{curr.title}</h4>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {curr.totalUnits} 個單元 • 預估 {curr.estimatedHours} 小時
                                    </p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    <i className="fa-solid fa-play text-xs"></i>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">或是建立新課程</span>
                        </div>
                    </div>
                </div>
            )}

            <p className="text-gray-600">請選擇背景資料來源，這將幫助我們為您客製化課程。</p>

            <div className="grid grid-cols-1 gap-4">
                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: '#EFF6FF', borderColor: '#3B82F6' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={async () => {
                        try {
                            console.log('Fetching Nexus data...');
                            const nexusData = await LearningSetupService.getProjectNexusData();
                            console.log('Nexus Data Received:', nexusData);

                            // Validation: Check if we actually got meaningful data
                            if (!nexusData.industry && !nexusData.richProfile) {
                                toast.error('找不到專案資料，請確認您有正在進行中的專案');
                                return;
                            }

                            updateData({
                                ...nexusData,
                                // Keep existing if not provided by Nexus
                                industry: nexusData.industry || setupData.industry,
                                companySize: nexusData.companySize || setupData.companySize,
                                companyContext: {
                                    ...setupData.companyContext!,
                                    ...nexusData.companyContext
                                },
                                richProfile: nexusData.richProfile
                            });

                            // Only proceed if data is valid
                            handleNext();
                        } catch (error) {
                            console.error('Failed to fetch Nexus data:', error);
                            toast.error('讀取專案資料失敗');
                        }
                    }}
                    className="p-6 border-2 border-blue-100 rounded-xl bg-white transition-all text-left group shadow-sm hover:shadow-md"
                >
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-gray-800">📂 從專案背景帶入</span>
                        <span className="text-2xl group-hover:scale-110 transition-transform">🚀</span>
                    </div>
                    <p className="text-sm text-gray-500">使用 Project Nexus 中的公司資料自動填寫</p>
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: '#F9FAFB', borderColor: '#6B7280' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNext()}
                    className="p-6 border-2 border-gray-100 rounded-xl bg-white transition-all text-left group shadow-sm hover:shadow-md"
                >
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-semibold text-gray-800">✍️ 手動選擇背景</span>
                        <span className="text-2xl group-hover:scale-110 transition-transform">📝</span>
                    </div>
                    <p className="text-sm text-gray-500">自行輸入產業與職位資訊</p>
                </motion.button>


            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">📊 確認背景資訊</h2>

            {/* Rich Profile Display - Comprehensive View */}
            {setupData.richProfile ? (
                <div className="space-y-4">
                    <RichProfileCard profile={setupData.richProfile as any} />

                    {/* Editable Fields - Minimal */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                        <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <span className="text-lg">✏️</span>
                            個人化設定
                        </h4>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">您的職位</label>
                                <input
                                    type="text"
                                    value={setupData.role}
                                    onChange={(e) => updateData({ role: e.target.value })}
                                    placeholder="請輸入您的職稱 (例如: 永續長)"
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-white"
                                />
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {roleSuggestions.map(role => (
                                        <button
                                            key={role}
                                            onClick={() => updateData({ role })}
                                            className="text-xs px-2 py-1 bg-white border border-gray-300 text-gray-600 rounded-md hover:bg-gray-50 transition-colors"
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Fallback: Manual Input Form (if no richProfile)
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">產業 (SASB 分類)</label>
                        <div className="relative">
                            <select
                                value={setupData.industry}
                                onChange={(e) => {
                                    const selectedIndustry = e.target.value;
                                    let foundSector = '';
                                    Object.entries(IFRS_SASB_INDUSTRIES).forEach(([sector, industries]) => {
                                        if (industries.includes(selectedIndustry)) {
                                            foundSector = sector;
                                        }
                                    });
                                    updateData({ industry: selectedIndustry, sector: foundSector });
                                }}
                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-white appearance-none"
                            >
                                <option value="">請選擇產業</option>
                                {Object.entries(IFRS_SASB_INDUSTRIES).map(([sector, industries]) => (
                                    <optgroup key={sector} label={sector}>
                                        {industries.map(ind => (
                                            <option key={ind} value={ind}>{ind}</option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                <i className="fa-solid fa-chevron-down text-gray-400"></i>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">公司規模</label>
                        <div className="flex gap-4">
                            {['small', 'medium', 'large'].map((size) => (
                                <label key={size} className="flex items-center space-x-2 cursor-pointer p-3 border rounded-xl hover:bg-gray-50 flex-1 justify-center transition-colors">
                                    <input
                                        type="radio"
                                        name="companySize"
                                        value={size}
                                        checked={setupData.companySize === size}
                                        onChange={(e) => updateData({ companySize: e.target.value as any })}
                                        className="text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm font-medium">{size === 'small' ? '小型 (<50人)' : size === 'medium' ? '中型 (50-500人)' : '大型 (>500人)'}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">職位</label>
                        <input
                            type="text"
                            value={setupData.role}
                            onChange={(e) => updateData({ role: e.target.value })}
                            placeholder="請輸入您的職稱 (例如: 永續長)"
                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-white mb-2"
                        />
                        <div className="flex flex-wrap gap-2">
                            {roleSuggestions.map(role => (
                                <button
                                    key={role}
                                    onClick={() => updateData({ role })}
                                    className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="font-medium text-gray-900 mb-3">知識程度自我評估 (1-5分)</h3>
                        {['esg', 'carbon', 'reporting'].map((field) => (
                            <div key={field} className="mb-4">
                                <div className="flex justify-between mb-1">
                                    <label className="block text-sm text-gray-600 capitalize">
                                        {field === 'esg' ? 'ESG 基礎' : field === 'carbon' ? '碳管理' : '報告編製'}
                                    </label>
                                    <span className="text-sm font-bold text-blue-600">
                                        {setupData.knowledgeLevel?.[field as keyof typeof setupData.knowledgeLevel]} 分
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    step="1"
                                    value={setupData.knowledgeLevel?.[field as keyof typeof setupData.knowledgeLevel]}
                                    onChange={(e) => updateData({
                                        knowledgeLevel: {
                                            ...setupData.knowledgeLevel!,
                                            [field]: parseInt(e.target.value)
                                        }
                                    })}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <div className="flex justify-between text-xs text-gray-400 mt-1">
                                    <span>新手</span>
                                    <span>專家</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    const renderModuleTree = (modules: ModuleNode[], level = 0) => {
        return (
            <div className={`space-y-1 ${level > 0 ? 'ml-4 border-l border-gray-200 pl-2' : ''}`}>
                {modules.map(module => {
                    const isSelected = setupData.learningPreferences?.focusAreas.includes(module.id);
                    const hasChildren = module.children && module.children.length > 0;
                    const isExpanded = expandedModules.includes(module.id);

                    return (
                        <div key={module.id}>
                            <div className="flex items-center py-1 group">
                                {hasChildren && (
                                    <button
                                        onClick={() => toggleModuleExpand(module.id)}
                                        className="mr-1 text-gray-400 hover:text-gray-600 w-4 h-4 flex items-center justify-center"
                                    >
                                        <i className={`fa-solid fa-chevron-${isExpanded ? 'down' : 'right'} text-xs`}></i>
                                    </button>
                                )}
                                {!hasChildren && <div className="w-5"></div>}

                                <label className="flex items-center cursor-pointer select-none flex-1">
                                    <input
                                        type="radio"
                                        name="focusArea"
                                        checked={isSelected}
                                        onChange={() => toggleFocusArea(module.id)}
                                        className="text-blue-600 focus:ring-blue-500 mr-2"
                                    />
                                    <span className={`text-sm ${level === 0 ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                                        {module.title}
                                    </span>
                                </label>
                            </div>
                            {hasChildren && isExpanded && (
                                <div className="animate-fade-in">
                                    {renderModuleTree(module.children!, level + 1)}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderStep3 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">🎯 學習偏好設定</h2>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">您最想學習的領域（勾選越細，教學越精準）</label>
                <div className="border border-gray-200 rounded-xl p-4 max-h-60 overflow-y-auto bg-gray-50">
                    {renderModuleTree(LEARNING_MODULES)}
                </div>
                <p className="text-xs text-gray-500 mt-1">點擊箭頭展開子模組</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">學習目標</label>
                <div className="flex flex-wrap gap-2 mb-3">
                    {['了解基礎概念', '掌握實務操作', '準備報告編製', '解決工作問題'].map((goal) => (
                        <label key={goal} className={`flex items-center space-x-2 cursor-pointer px-3 py-1.5 rounded-full border transition-colors ${setupData.learningPreferences?.learningGoals.includes(goal)
                            ? 'bg-green-50 border-green-300 text-green-700'
                            : 'hover:bg-gray-50 border-gray-200 text-gray-600'
                            }`}>
                            <input
                                type="radio"
                                name="learningGoal"
                                checked={setupData.learningPreferences?.learningGoals.includes(goal)}
                                onChange={(e) => {
                                    // Single Select
                                    if (e.target.checked) {
                                        updateData({
                                            learningPreferences: {
                                                ...setupData.learningPreferences!,
                                                learningGoals: [goal]
                                            }
                                        });
                                    }
                                }}
                                className="text-green-600 focus:ring-green-500"
                            />
                            <span className="text-sm font-medium">{goal}</span>
                        </label>
                    ))}
                </div>
                <input
                    type="text"
                    value={setupData.learningPreferences?.customGoal || ''}
                    onChange={(e) => updateData({
                        learningPreferences: {
                            ...setupData.learningPreferences!,
                            customGoal: e.target.value
                        }
                    })}
                    placeholder="自訂學習目標 (例如: 協助公司完成 2025 碳盤查)"
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow bg-white text-sm"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">學習深度（影響章節多寡與詳細程度）</label>
                <div className="grid grid-cols-1 gap-3">
                    {[
                        {
                            val: 'conceptual',
                            label: '概念理解',
                            desc: '快速掌握核心概念，適合初學者或時間有限者',
                            icon: '💡'
                        },
                        {
                            val: 'general',
                            label: '通用知識',
                            desc: '平衡的知識廣度與深度，涵蓋主要實務應用',
                            icon: '📚'
                        },
                        {
                            val: 'industry_specific',
                            label: '產業應用',
                            desc: '深入產業特定案例與最佳實踐，適合實務工作者',
                            icon: '🏭'
                        }
                    ].map((opt) => (
                        <label key={opt.val} className="flex items-start space-x-3 cursor-pointer p-4 border-2 rounded-xl hover:bg-gray-50 transition-all">
                            <input
                                type="radio"
                                name="learningDepth"
                                value={opt.val}
                                checked={setupData.learningPreferences?.learningDepth === opt.val}
                                onChange={(e) => updateData({
                                    learningPreferences: {
                                        ...setupData.learningPreferences!,
                                        learningDepth: e.target.value as any
                                    }
                                })}
                                className="mt-1 text-blue-600 focus:ring-blue-500"
                            />
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-lg">{opt.icon}</span>
                                    <span className="text-sm font-bold text-gray-800">{opt.label}</span>
                                </div>
                                <p className="text-xs text-gray-500">{opt.desc}</p>
                            </div>
                        </label>
                    ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">💡 提示：選擇較深的學習深度會產生更多章節與詳細內容</p>
            </div>
        </div>
    );

    const renderStep4 = () => {

        return (
            <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-800">🏢 企業現況調查</h2>
                <p className="text-sm text-gray-600">這些資訊將幫助我們提供更貼近您企業實際情況的教學內容。</p>

                <div className="space-y-6">
                    {/* Dynamic Questions Section */}
                    {isGeneratingQuestions ? (
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-500 animate-pulse">AI 顧問正在分析您的需求...</p>
                        </div>
                    ) : Array.isArray(generatedQuestions) && generatedQuestions.length > 0 ? (
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-4">
                            <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                                <span className="mr-2">🤖</span>
                                AI 為您生成的客製化問題
                            </h3>
                            <div className="space-y-4">
                                {generatedQuestions.map((q, idx) => (
                                    <div key={q.id} className="bg-white p-3 rounded-lg shadow-sm">
                                        <p className="text-sm font-medium text-gray-800 mb-2">{idx + 1}. {q.text}</p>

                                        {q.type === 'text' ? (
                                            <textarea
                                                value={setupData.dynamicAnswers?.[q.id] as string || ''}
                                                onChange={(e) => {
                                                    updateData({
                                                        dynamicAnswers: {
                                                            ...setupData.dynamicAnswers,
                                                            [q.id]: e.target.value
                                                        }
                                                    });
                                                }}
                                                placeholder="請輸入您的回答..."
                                                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[80px]"
                                            />
                                        ) : (
                                            <div className={`grid ${(q.options?.length || 0) > 4 ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
                                                {(q.options || []).map(opt => {
                                                    const isSelected = q.type === 'multi'
                                                        ? (setupData.dynamicAnswers?.[q.id] as string[] || []).includes(opt)
                                                        : setupData.dynamicAnswers?.[q.id] === opt;

                                                    return (
                                                        <label key={opt} className={`flex items-center space-x-2 cursor-pointer p-2 rounded border transition-colors ${isSelected ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50 border-transparent'}`}>
                                                            <input
                                                                type={q.type === 'multi' ? 'checkbox' : 'radio'}
                                                                name={q.id}
                                                                checked={isSelected}
                                                                onChange={(e) => {
                                                                    const currentAnswers = setupData.dynamicAnswers || {};
                                                                    let newAnswer;

                                                                    if (q.type === 'multi') {
                                                                        const currentList = (currentAnswers[q.id] as string[]) || [];
                                                                        if (e.target.checked) {
                                                                            newAnswer = [...currentList, opt];
                                                                        } else {
                                                                            newAnswer = currentList.filter(item => item !== opt);
                                                                        }
                                                                    } else {
                                                                        newAnswer = opt;
                                                                    }

                                                                    updateData({
                                                                        dynamicAnswers: {
                                                                            ...currentAnswers,
                                                                            [q.id]: newAnswer
                                                                        }
                                                                    });
                                                                }}
                                                                className={q.type === 'multi' ? "rounded text-blue-600 focus:ring-blue-500" : "text-blue-600 focus:ring-blue-500"}
                                                            />
                                                            <span className="text-sm text-gray-600">{opt}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Step {currentStep} of 4</span>
                    <span className="text-xs text-gray-400 font-medium">{Math.round((currentStep / 4) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(currentStep / 4) * 100}%` }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                </div>
            </div>

            {/* Content */}
            <div className="min-h-[400px] overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={currentStep}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 }
                        }}
                    >
                        {currentStep === 1 && renderStep1()}
                        {currentStep === 2 && renderStep2()}
                        {currentStep === 3 && renderStep3()}
                        {currentStep === 4 && renderStep4()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                <button
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${currentStep === 1
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                >
                    ← 上一步
                </button>

                {currentStep !== 1 && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleNext}
                        className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-bold hover:shadow-lg transition-all shadow-md"
                    >
                        {currentStep === 4 ? '生成專屬課綱 ✨' : '下一步 →'}
                    </motion.button>
                )}
            </div>
        </div>
    );
};

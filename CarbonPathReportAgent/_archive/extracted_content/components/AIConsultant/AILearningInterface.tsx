import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { AgentOrchestrator } from '../../services/agents/AgentOrchestrator';
import { LearningUnit, UserProfile } from '../../services/agents/types';
import { LearningSetup, LearningCurriculum } from '../../types/learningTypes';
import { MermaidDiagram } from './MermaidDiagram';
import { LearningSetupWizard } from './LearningSetupWizard';
import { CurriculumView } from './CurriculumView';
import { CurriculumSidebar } from './CurriculumSidebar';
import { LoadingOverlay } from '../ui/LoadingOverlay';
import { ToastProvider } from '../ui/ToastProvider';
import { LearningSetupService } from '../../services/LearningSetupService';
import { FeedbackService } from '../../services/FeedbackService';

interface AILearningInterfaceProps {
    userProfile: UserProfile;
    apiKey: string;
}

type LearningStage = 'SETUP' | 'CURRICULUM' | 'LEARNING';

export const AILearningInterface: React.FC<AILearningInterfaceProps> = ({ userProfile, apiKey }) => {
    const [orchestrator] = useState(() => new AgentOrchestrator(apiKey, userProfile));

    // State
    const [stage, setStage] = useState<LearningStage>('SETUP');
    const [setupData, setSetupData] = useState<LearningSetup | null>(null);
    const [curriculum, setCurriculum] = useState<LearningCurriculum | null>(null);
    const [currentUnit, setCurrentUnit] = useState<LearningUnit | null>(null);
    const [completedUnits, setCompletedUnits] = useState<string[]>([]);
    const [initialSetupData, setInitialSetupData] = useState<Partial<LearningSetup> | undefined>(undefined);

    // UI State
    const [isLoading, setIsLoading] = useState(true); // Start with loading
    const [loadingMessage, setLoadingMessage] = useState('正在載入學習設定...');
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const [userNote, setUserNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Load initial data
    React.useEffect(() => {
        const loadData = async () => {
            try {
                // 1. Check for existing setup
                // Assuming userProfile.name or some ID is the user ID. 
                // In a real app, we'd use auth.currentUser.uid
                const userId = userProfile.name; // Simple fallback
                const existingSetup = await LearningSetupService.getLearningSetup(userId);

                if (existingSetup) {
                    setSetupData(existingSetup);
                    // If we have setup, we might want to go to CURRICULUM directly
                    // But we need to generate it first if not saved. 
                    // For now, let's just set it and maybe re-generate or load curriculum if we had it saved.
                    // Since we don't save curriculum yet, we might need to re-generate or just show setup with filled data.
                    // Let's assume if setup exists, we go to CURRICULUM generation (or view if we had it).
                    // For this MVP, let's just pre-fill setup and let user confirm or go next if we can.
                    // Actually, better UX: if setup exists, try to generate/load curriculum immediately.

                    // For now, let's just pre-fill and stay on SETUP if we don't have curriculum saved.
                    // But wait, handleSetupComplete does generation.
                    // Let's try to generate curriculum automatically if setup exists?
                    // Or maybe just load Project Nexus data if NO setup exists.

                    setInitialSetupData(existingSetup);
                    // If we want to skip setup:
                    // handleSetupComplete(existingSetup); // This would trigger generation
                } else {
                    // 2. If no setup, load from Project Nexus
                    // We need a company ID. Assuming userProfile has it or we use a placeholder.
                    const nexusData = await LearningSetupService.getProjectNexusData('company-id-placeholder');
                    setInitialSetupData(nexusData);
                }
            } catch (error) {
                console.error("Error loading initial data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [userProfile.name]);

    // Handlers
    const handleSetupComplete = async (setup: LearningSetup) => {
        setSetupData(setup);
        setIsLoading(true);
        setLoadingMessage('正在儲存設定並規劃課程...');

        try {
            // Save setup
            const userId = userProfile.name;
            await LearningSetupService.saveLearningSetup(userId, setup);

            setLoadingMessage('AI 課程架構師正在為您規劃專屬課程...');
            const generatedCurriculum = await orchestrator.generateCurriculum(setup);
            setCurriculum(generatedCurriculum);
            setStage('CURRICULUM');
            toast.success('專屬課程規劃完成！');
        } catch (error) {
            console.error("Failed to generate curriculum:", error);
            toast.error('課程生成失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartLearning = async () => {
        setIsLoading(true);
        setLoadingMessage('正在準備第一單元教材...');

        try {
            const unit = await orchestrator.startJourney();
            setCurrentUnit(unit);
            setStage('LEARNING');
            toast.success('開始學習！');
        } catch (error) {
            console.error("Failed to start learning:", error);
            toast.error('無法載入單元，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUnitClick = async (unitId: string) => {
        // In a real app, we would load the specific unit
        // For now, we just log it as the backend doesn't support random access yet
        console.log("Requested unit:", unitId);
        toast('單元跳轉功能開發中', { icon: '🚧' });
    };

    const handleOptionToggle = (value: string, isSingle: boolean) => {
        if (isSingle) {
            setSelectedOptions([value]);
        } else {
            setSelectedOptions(prev =>
                prev.includes(value)
                    ? prev.filter(v => v !== value)
                    : [...prev, value]
            );
        }
    };

    const handleSubmit = async () => {
        if (!currentUnit) return;

        setIsSubmitting(true);
        try {
            // 1. Save Feedback if enabled
            if (currentUnit.question.feedbackCollection?.enabled && userNote) {
                await FeedbackService.saveFeedback({
                    userId: userProfile.name, // Using name as ID for now
                    industry: userProfile.industry,
                    feedbackType: currentUnit.question.feedbackCollection.purpose,
                    fieldName: currentUnit.question.feedbackCollection.fieldName,
                    content: userNote,
                    unitId: currentUnit.id,
                    questionId: currentUnit.question.id
                });
            }

            // 2. Submit Answer
            const answer = {
                questionId: currentUnit.question.id,
                questionText: currentUnit.question.questionText,
                selectedOptions,
                userNote
            };

            const nextUnit = await orchestrator.submitAnswer(currentUnit.id, currentUnit.title, answer);

            // Update progress
            setCompletedUnits(prev => [...prev, currentUnit.id]);

            // Reset state for next unit
            setCurrentUnit(nextUnit);
            setSelectedOptions([]);
            setUserNote('');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            toast.success('答案已提交，進入下一單元');
        } catch (error) {
            console.error("Failed to submit answer:", error);
            toast.error('提交失敗，請檢查網路連線');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <ToastProvider />
            <LoadingOverlay isLoading={isLoading} message={loadingMessage} />

            <AnimatePresence mode="wait">
                {stage === 'SETUP' && (
                    <motion.div
                        key="setup"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <LearningSetupWizard
                            onComplete={handleSetupComplete}
                            initialData={initialSetupData}
                        />
                    </motion.div>
                )}

                {stage === 'CURRICULUM' && curriculum && (
                    <motion.div
                        key="curriculum"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <CurriculumView
                            curriculum={curriculum}
                            onStartLearning={handleStartLearning}
                            onEditCurriculum={() => setStage('SETUP')}
                        />
                    </motion.div>
                )}

                {stage === 'LEARNING' && currentUnit && curriculum && (
                    <motion.div
                        key="learning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex h-screen bg-gray-50 overflow-hidden"
                    >
                        {/* Sidebar */}
                        <div className="w-80 flex-shrink-0 h-full overflow-hidden border-r bg-white shadow-sm z-10">
                            <CurriculumSidebar
                                curriculum={curriculum}
                                currentUnitId={currentUnit.id}
                                completedUnits={completedUnits}
                                onUnitClick={handleUnitClick}
                            />
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 overflow-y-auto">
                            <div className="max-w-4xl mx-auto p-8 pb-24">
                                {/* Header */}
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-xl p-6 shadow-sm mb-6 border border-gray-100"
                                >
                                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{currentUnit.title}</h1>
                                    <div className="flex flex-wrap gap-2">
                                        {currentUnit.learningObjectives.map((obj, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full font-medium">
                                                🎯 {obj}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Content */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 mb-8"
                                >
                                    <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                                        <ReactMarkdown
                                            components={{
                                                code({ node, className, children, ...props }) {
                                                    const match = /language-(\w+)/.exec(className || '');
                                                    const isMermaid = match && match[1] === 'mermaid';

                                                    if (isMermaid) {
                                                        return <MermaidDiagram code={String(children).replace(/\n$/, '')} />;
                                                    }

                                                    return (
                                                        <code className={className} {...props}>
                                                            {children}
                                                        </code>
                                                    );
                                                },
                                                blockquote: ({ children }) => (
                                                    <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r my-4 italic text-gray-700">
                                                        {children}
                                                    </div>
                                                ),
                                                h2: ({ children }) => (
                                                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 pb-2 border-b">{children}</h2>
                                                ),
                                                h3: ({ children }) => (
                                                    <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">{children}</h3>
                                                ),
                                                ul: ({ children }) => (
                                                    <ul className="list-disc list-outside ml-6 space-y-2">{children}</ul>
                                                ),
                                                ol: ({ children }) => (
                                                    <ol className="list-decimal list-outside ml-6 space-y-2">{children}</ol>
                                                )
                                            }}
                                        >
                                            {currentUnit.content.markdown}
                                        </ReactMarkdown>
                                    </div>
                                </motion.div>

                                {/* Assessment */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg"
                                >
                                    <div className="flex items-center gap-3 mb-6 border-b pb-4">
                                        <span className="text-3xl">🤔</span>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">情境思考與現況確認</h3>
                                            <p className="text-sm text-gray-500">請根據您企業的實際情況回答</p>
                                        </div>
                                    </div>

                                    <p className="text-gray-800 mb-6 text-lg font-medium leading-relaxed">{currentUnit.question.questionText}</p>

                                    {currentUnit.question.contextHint && (
                                        <div className="mb-6 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-100 flex gap-3">
                                            <span className="text-xl">💡</span>
                                            <span className="mt-0.5">{currentUnit.question.contextHint}</span>
                                        </div>
                                    )}

                                    <div className="space-y-3">
                                        {currentUnit.question.options.map((option) => (
                                            <motion.div
                                                key={option.value}
                                                whileHover={{ scale: 1.01 }}
                                                whileTap={{ scale: 0.99 }}
                                                onClick={() => handleOptionToggle(option.value, currentUnit.question.type === 'single')}
                                                className={`
                                                    cursor-pointer p-4 rounded-xl border-2 transition-all group
                                                    ${selectedOptions.includes(option.value)
                                                        ? 'border-blue-500 bg-blue-50 shadow-md'
                                                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}
                                                `}
                                            >
                                                <div className="flex items-start gap-4">
                                                    <div className={`
                                                        mt-1 w-6 h-6 rounded-full flex items-center justify-center border-2 flex-shrink-0 transition-colors
                                                        ${selectedOptions.includes(option.value)
                                                            ? 'bg-blue-500 border-blue-500 text-white'
                                                            : 'border-gray-300 bg-white group-hover:border-blue-400'}
                                                    `}>
                                                        {selectedOptions.includes(option.value) && <span className="text-xs">✓</span>}
                                                    </div>
                                                    <div>
                                                        <div className={`font-bold text-lg ${selectedOptions.includes(option.value) ? 'text-blue-700' : 'text-gray-700'}`}>
                                                            {option.label}
                                                        </div>
                                                        {option.explanation && (
                                                            <div className="text-sm text-gray-500 mt-1 leading-relaxed">{option.explanation}</div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {currentUnit.question.allowCustomInput && (
                                        <div className="mt-6">
                                            <label className="block text-sm font-bold text-gray-700 mb-2">補充說明 (選填)</label>
                                            <textarea
                                                value={userNote}
                                                onChange={(e) => setUserNote(e.target.value)}
                                                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                                                rows={3}
                                                placeholder="關於貴公司的具體情況..."
                                            />
                                        </div>
                                    )}

                                    {/* Enterprise Feedback Collection */}
                                    {currentUnit.question.feedbackCollection?.enabled && (
                                        <div className="mt-6 p-5 bg-blue-50 rounded-xl border-2 border-blue-100">
                                            <div className="flex items-start gap-3 mb-3">
                                                <span className="text-2xl">💡</span>
                                                <div>
                                                    <h4 className="font-bold text-blue-900 mb-1">幫助我們改進平台</h4>
                                                    <p className="text-sm text-blue-700">
                                                        {currentUnit.question.feedbackCollection.prompt}
                                                    </p>
                                                </div>
                                            </div>
                                            <textarea
                                                value={userNote}
                                                onChange={(e) => setUserNote(e.target.value)}
                                                className="w-full p-4 border-2 border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-shadow"
                                                rows={4}
                                                placeholder="例如：我們公司目前面臨的挑戰是..."
                                            />
                                            <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
                                                <span>🔒</span>
                                                <span>您的回饋將被安全儲存，僅用於改善教學內容</span>
                                            </p>
                                        </div>
                                    )}

                                    <div className="mt-8 flex justify-end">
                                        <button
                                            onClick={handleSubmit}
                                            disabled={selectedOptions.length === 0 || isSubmitting}
                                            className={`
                                                px-8 py-4 rounded-xl font-bold text-white shadow-lg transition-all transform
                                                ${selectedOptions.length === 0 || isSubmitting
                                                    ? 'bg-gray-300 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:-translate-y-1 hover:scale-105 active:scale-95'}
                                            `}
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center gap-2">
                                                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                                                    分析中...
                                                </span>
                                            ) : (
                                                '提交並進入下一單元 →'
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

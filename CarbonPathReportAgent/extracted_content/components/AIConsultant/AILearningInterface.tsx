import React, { useState, useEffect } from 'react';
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
import { LearningCurriculumService } from '../../services/LearningCurriculumService';
import { ContentRatingService } from '../../services/ContentRatingService';
import { FeedbackService } from '../../services/FeedbackService';
import { BaseModuleWrapper } from '../shared/BaseModuleWrapper';
import { ContentRatingWidget } from './ContentRatingWidget';

interface AILearningInterfaceProps {
    userProfile: UserProfile;
    apiKey: string;
    onToggleSidebar?: (visible: boolean) => void;
}

type LearningStage = 'SETUP' | 'CURRICULUM' | 'LEARNING';

export const AILearningInterface: React.FC<AILearningInterfaceProps> = ({ userProfile, apiKey, onToggleSidebar }) => {
    // Stages: SETUP -> CURRICULUM -> LEARNING
    const [stage, setStage] = useState<LearningStage>('SETUP');
    const [setupData, setSetupData] = useState<LearningSetup | null>(null);
    const [curriculum, setCurriculum] = useState<LearningCurriculum | null>(null);
    const [curriculumId, setCurriculumId] = useState<string | null>(null);

    // Learning Journey State
    const [currentUnit, setCurrentUnit] = useState<LearningUnit | null>(null);
    const [completedUnits, setCompletedUnits] = useState<string[]>([]);
    const [learningContext, setLearningContext] = useState<any>(null); // Added from instruction

    // Orchestrator
    const [orchestrator, setOrchestrator] = useState<AgentOrchestrator | null>(null);

    // UI State
    const [isLoading, setIsLoading] = useState(false); // Changed from true to false
    const [loadingMessage, setLoadingMessage] = useState(''); // Changed initial message
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const [userNote, setUserNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Initial setup data (for wizard)
    const [initialSetupData, setInitialSetupData] = useState<Partial<LearningSetup> | undefined>(undefined);
    const [existingCurriculums, setExistingCurriculums] = useState<any[]>([]);


    // Initialize Orchestrator
    useEffect(() => {
        const orch = new AgentOrchestrator(apiKey, userProfile);
        setOrchestrator(orch);
    }, [apiKey, userProfile]);

    // Sidebar Toggling Effect
    useEffect(() => {
        if (onToggleSidebar) {
            if (stage === 'LEARNING') {
                onToggleSidebar(false); // Hide global sidebar in learning mode
            } else {
                onToggleSidebar(true); // Show global sidebar otherwise
            }
        }

        // Cleanup: ensure sidebar is shown when unmounting
        return () => {
            if (onToggleSidebar) {
                onToggleSidebar(true);
            }
        };
    }, [stage, onToggleSidebar]);

    // Load initial data
    React.useEffect(() => {
        const loadData = async () => {
            setIsLoading(true); // Set loading true here
            setLoadingMessage('正在載入學習設定...');
            try {
                const userId = userProfile.name;

                // 1. Load existing curriculums
                let curriculums = await LearningCurriculumService.getUserCurriculums(userId);
                console.log('[AILearningInterface] Loaded curriculums for', userId, ':', curriculums.length);

                // Mock data for Test User if no curriculums exist (for demo purposes)
                // Relaxed condition: Show mock data for any user if they have no curriculums, to ensure UI is visible
                setExistingCurriculums(curriculums);

                // 2. Check for existing setup
                const existingSetup = await LearningSetupService.getLearningSetup(userId);

                if (existingSetup) {
                    setSetupData(existingSetup);
                    setInitialSetupData(existingSetup);
                } else {
                    // 3. If no setup, load from Project Nexus
                    const nexusData = await LearningSetupService.getProjectNexusData();
                    setInitialSetupData(nexusData);
                }
            } catch (error) {
                console.error("Error loading initial data:", error);
                // Fallback or error handling if needed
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
            const userId = userProfile.name;
            await LearningSetupService.saveLearningSetup(userId, setup);

            setLoadingMessage('AI 課程架構師正在為您規劃專屬課程...');
            const generatedCurriculum = await orchestrator.generateCurriculum(setup);

            // Save curriculum to Firestore
            const savedCurriculumId = await LearningCurriculumService.saveCurriculum(
                userId,
                userId, // Using userId as setupId for now
                generatedCurriculum
            );
            setCurriculumId(savedCurriculumId);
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

            // Save progress to Firestore
            if (curriculumId) {
                await LearningCurriculumService.saveProgress(
                    userProfile.name,
                    curriculumId,
                    [...completedUnits, currentUnit.id],
                    nextUnit?.id || ''
                );
            }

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

    // Handle rating submission
    const handleRatingSubmit = async (rating: any) => {
        try {
            await ContentRatingService.saveRating(rating);
            toast.success('感謝您的評分！');
        } catch (error) {
            console.error('Failed to save rating:', error);
            toast.error('評分保存失敗');
        }
    };

    // Handle curriculum deletion
    const handleDeleteCurriculum = async () => {
        if (!curriculumId) return;

        setIsLoading(true);
        setLoadingMessage('正在刪除課程...');

        try {
            await LearningCurriculumService.deleteCurriculum(curriculumId);
            setCurriculum(null);
            setCurriculumId(null);
            setStage('SETUP');
            toast.success('課程已刪除');
        } catch (error) {
            console.error('Failed to delete curriculum:', error);
            toast.error('刪除失敗，請稍後再試');
        } finally {
            setIsLoading(false);
        }
    };

    // Prepare context data for AI
    const contextData = {
        stage,
        setupData,
        curriculum,
        currentUnit,
        completedUnits,
        userProfile
    };

    // Handle selecting an existing curriculum
    const handleSelectCurriculum = (selectedCurriculum: LearningCurriculum) => {
        setCurriculum(selectedCurriculum);
        setCurriculumId(selectedCurriculum.id);
        setStage('CURRICULUM');
        toast.success('已載入課程進度');
    };

    return (
        <BaseModuleWrapper
            moduleId="AI_LEARNING"
            moduleName="AI 永續學習中心"
            initialData={contextData}
        >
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
                            existingCurriculums={existingCurriculums}
                            onSelectCurriculum={handleSelectCurriculum}
                            onGenerateQuestions={(setup) => orchestrator.generateDiagnosticQuestions(setup)}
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
                            onDeleteCurriculum={handleDeleteCurriculum}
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
                            {/* Return to Home Button */}
                            <div className="p-4 border-b border-gray-200 bg-gray-50">
                                <button
                                    onClick={() => setStage('CURRICULUM')}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <i className="fa-solid fa-arrow-left"></i>
                                    返回學習中心
                                </button>
                            </div>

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
        </BaseModuleWrapper>
    );
};

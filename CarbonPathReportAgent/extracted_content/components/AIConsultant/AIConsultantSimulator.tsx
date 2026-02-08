
import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import SurveyView from './components/SurveyView';
import { Loader } from './components/Loader';
import { generateInitialSurvey } from './services/geminiService';
import type { UserProfile, SurveyQuestion, SurveyAnswer } from './types';
import { loadingMessages } from './services/loadingMessages';
import { AILearningInterface } from './AILearningInterface';
import { AIConfig } from '../../config/aiConfig';

const LOCAL_STORAGE_KEY = 'netzeropath_ai_consultant_state_v3'; // Version bumped

interface AIConsultantSimulatorProps {
  onContextUpdate?: (context: any) => void;
  onOpenGlobalAgent?: () => void;
}

export const AIConsultantSimulator: React.FC<AIConsultantSimulatorProps> = ({ onContextUpdate, onOpenGlobalAgent }) => {
  const [view, setView] = useState<'welcome' | 'survey' | 'loading' | 'training'>('welcome');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [surveyQuestions, setSurveyQuestions] = useState<SurveyQuestion[]>([]);
  const [surveyAnswers, setSurveyAnswers] = useState<SurveyAnswer[]>([]);
  const [loadingText, setLoadingText] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Use centralized config for API key
  const apiKey = AIConfig.getApiKey();

  // Load state
  useEffect(() => {
    const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        if (parsedState.userProfile) setUserProfile(parsedState.userProfile);
        if (parsedState.surveyQuestions) setSurveyQuestions(parsedState.surveyQuestions);
        if (parsedState.surveyAnswers) setSurveyAnswers(parsedState.surveyAnswers);
        if (parsedState.view) setView(parsedState.view);
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, []);

  // Save state
  useEffect(() => {
    if (view === 'welcome') return;
    const stateToSave = {
      userProfile,
      surveyQuestions,
      surveyAnswers,
      view,
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
  }, [userProfile, surveyQuestions, surveyAnswers, view]);

  const handleStartSurvey = async (profile: UserProfile) => {
    setUserProfile(profile);
    setView('loading');
    setLoadingText(loadingMessages.survey[0]);
    setError(null);

    try {
      const questions = await generateInitialSurvey(profile);
      setSurveyQuestions(questions);
      setView('survey');
    } catch (err) {
      setError(err instanceof Error ? err.message : '無法產生問卷');
      setView('welcome');
    } finally {
      setLoadingText('');
    }
  };

  const handleSurveySubmit = async (answers: string[]) => {
    // Map string answers to SurveyAnswer objects
    const formattedAnswers: SurveyAnswer[] = answers.map((ans, index) => ({
      question: surveyQuestions[index]?.questionText || `Question ${index + 1} `,
      answer: ans
    }));
    setSurveyAnswers(formattedAnswers);
    // Directly switch to training view to start the dynamic agent loop
    setView('training');
  };

  const handleRestart = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setView('welcome');
    setUserProfile(null);
    setSurveyQuestions([]);
    setSurveyAnswers([]);
    setError(null);
  };

  const handleGoHome = () => {
    setView('welcome');
  };

  const renderView = () => {
    switch (view) {
      case 'welcome':
        return <WelcomeScreen
          onStartSurvey={handleStartSurvey}
          isLoading={loadingText !== ''}
          hasSavedProgress={false}
          onResume={() => setView('training')}
        />;
      case 'survey':
        if (surveyQuestions.length === 0) return <div className="flex items-center justify-center h-full bg-slate-50"><Loader text="正在載入您的問卷..." /></div>;
        return <SurveyView questions={surveyQuestions} onSubmit={handleSurveySubmit} isLoading={loadingText !== ''} />
      case 'loading':
        return <div className="flex items-center justify-center h-full bg-slate-50"><Loader text={loadingText} /></div>;
      case 'training':
        // Map the profile to the format expected by AgentOrchestrator
        const agentProfile = {
          industry: userProfile?.topic || 'General',
          ...userProfile,
          surveyAnswers // Pass survey answers as extra context
        };
        return (
          <AILearningInterface
            userProfile={agentProfile}
            apiKey={apiKey}
          />
        );
      default:
        return <WelcomeScreen onStartSurvey={handleStartSurvey} isLoading={false} hasSavedProgress={false} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative m-4">
          <strong className="font-bold">錯誤：</strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {view !== 'loading' && (
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={handleGoHome} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600" title="回首頁">
              <i className="fa-solid fa-house"></i>
            </button>
            <h2 className="text-xl font-bold text-gray-800">
              {view === 'training' ? 'AI 智能導師' : 'AI 學習設定'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {view === 'training' && (
              <button onClick={handleRestart} className="text-sm text-red-500 hover:text-red-700">
                重置進度
              </button>
            )}
          </div>
        </div>
      )}

      <main className="flex-1 min-h-0 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
}
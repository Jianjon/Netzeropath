// components/SurveyView.tsx
import React, { useState, useEffect } from 'react';
import type { SurveyQuestion } from '../types';
import { DocumentTextIcon, ArrowRightIcon } from './Icons';

interface SurveyViewProps {
  questions: SurveyQuestion[];
  onSubmit: (answers: string[]) => void;
  isLoading: boolean;
}

const SurveyView: React.FC<SurveyViewProps> = ({ questions, onSubmit, isLoading }) => {
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    if (questions.length > 0) {
        setAnswers(new Array(questions.length).fill(''));
    }
  }, [questions]);

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };
  
  const handleNext = () => {
      if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
      }
  };
  
  const handleBack = () => {
      if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex(currentQuestionIndex - 1);
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSubmit(answers);
    }
  };
  
  if (questions.length === 0) {
      return <p className="text-center p-8">正在載入問題...</p>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isCurrentAnswered = answers[currentQuestionIndex] && answers[currentQuestionIndex] !== '';
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;


  return (
    <div className="h-full bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white p-6 sm:p-10 rounded-2xl shadow-lg border border-slate-200">
        <div className="text-center mb-8">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-sky-500" />
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-4">建立您的個人化學習路徑</h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                只需幾個問題，AI 顧問就能為您設計專屬的學習計畫。
            </p>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-8">
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-sky-700">進度</span>
                <span className="text-sm font-medium text-sky-700">{currentQuestionIndex + 1} / {questions.length}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div className="bg-sky-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-md font-medium text-slate-800 mb-3 text-center">
                {currentQuestion.questionText}
              </label>
              <select
                value={answers[currentQuestionIndex] || ''}
                onChange={(e) => handleAnswerChange(currentQuestionIndex, e.target.value)}
                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                disabled={isLoading}
                required
              >
                <option value="" disabled>請選擇一個最符合的選項</option>
                {currentQuestion.options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          
            <div className="pt-6 flex justify-between items-center">
                <button
                    type="button"
                    onClick={handleBack}
                    className={`px-6 py-2 text-base font-medium rounded-md shadow-sm text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-opacity ${currentQuestionIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                >
                    上一步
                </button>
                
                {!isLastQuestion ? (
                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={!isCurrentAnswered}
                        className="inline-flex items-center gap-2 px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        下一步
                        <ArrowRightIcon className="w-5 h-5"/>
                    </button>
                ) : (
                    <button
                        type="submit"
                        disabled={!isCurrentAnswered || isLoading}
                        className="inline-flex items-center gap-2 px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? '正在分析...' : '完成並生成課程'}
                    </button>
                )}
            </div>
        </form>
      </div>
    </div>
  );
};

export default SurveyView;
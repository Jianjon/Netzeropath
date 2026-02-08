import React, { useState, useEffect, useRef } from 'react';
import type { CourseNode, GlossaryEntry } from '../types';
import { Loader } from './Loader';
import { ArrowRightIcon, BookOpenIcon, QuestionMarkCircleIcon, XIcon, ChatBubbleLeftIcon } from './Icons';
import Chatbot from './Chatbot';

interface ContentViewProps {
    unit: CourseNode;
    isLoading: boolean;
    loadingText: string;
    onCompleteUnit: (answers: any[]) => void;
    onOpenGlobalAgent?: () => void;
}

const CUSTOM_INPUT_KEY = '__custom__';

interface ActiveGlossaryTerm {
    term: string;
    definition: string;
    position: { top: number; left: number; };
}

const ContentView: React.FC<ContentViewProps> = ({ unit, isLoading, loadingText, onCompleteUnit, onOpenGlobalAgent }) => {
    const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
    const [answers, setAnswers] = useState<{ selectedOption: string | null; customText: string }[]>([]);
    const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<ActiveGlossaryTerm | null>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const [isChatOpen, setIsChatOpen] = useState(false);

    useEffect(() => {
        if (unit.interactionBlocks) {
            setAnswers(new Array(unit.interactionBlocks.length).fill({ selectedOption: null, customText: '' }));
        }
        // When the block changes, close any open glossary tooltips
        setActiveGlossaryTerm(null);
    }, [unit, currentBlockIndex]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
                // Check if the click was on another glossary term to avoid immediate closing
                const target = event.target as HTMLElement;
                if (!target.closest('[data-glossary-term]')) {
                    setActiveGlossaryTerm(null);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Close chat when unit changes
    useEffect(() => {
        setIsChatOpen(false);
    }, [unit]);


    if (isLoading || !unit.interactionBlocks || unit.interactionBlocks.length === 0) {
        return <div className="flex items-center justify-center h-full"><Loader text={loadingText} /></div>;
    }

    const currentBlock = unit.interactionBlocks[currentBlockIndex];
    const totalBlocks = unit.interactionBlocks.length;
    const progress = ((currentBlockIndex + 1) / totalBlocks) * 100;
    const isLastBlock = currentBlockIndex === totalBlocks - 1;

    const currentAnswer = answers[currentBlockIndex] || { selectedOption: null, customText: '' };
    const isCurrentBlockAnswered = currentAnswer.selectedOption !== null &&
        (currentAnswer.selectedOption !== CUSTOM_INPUT_KEY ||
            (currentAnswer.selectedOption === CUSTOM_INPUT_KEY && currentAnswer.customText.trim() !== ''));

    const handleAnswerChange = (selectedOption: string, customText: string = currentAnswer.customText) => {
        const newAnswers = [...answers];
        newAnswers[currentBlockIndex] = {
            selectedOption,
            customText: selectedOption === CUSTOM_INPUT_KEY ? customText : ''
        };
        setAnswers(newAnswers);
    };

    const handleCustomTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        handleAnswerChange(CUSTOM_INPUT_KEY, e.target.value);
    }

    const handleNext = () => {
        if (!isLastBlock) {
            setCurrentBlockIndex(currentBlockIndex + 1);
        } else {
            onCompleteUnit(answers);
        }
    };

    const handleBack = () => {
        if (currentBlockIndex > 0) {
            setCurrentBlockIndex(currentBlockIndex - 1);
        }
    }

    const handleGlossaryClick = (event: React.MouseEvent<HTMLButtonElement>, term: string, definition: string) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setActiveGlossaryTerm({
            term,
            definition,
            position: {
                top: rect.bottom + window.scrollY + 8, // Position below the term
                left: rect.left + window.scrollX + rect.width / 2, // Center align
            },
        });
    };

    const renderMarkdown = (markdown: string, glossary: GlossaryEntry[] = []) => {
        if (!markdown) return null;

        const glossaryMap = new Map(glossary.map(item => [item.term, item.definition]));

        const processInlineFormatting = (line: string): React.ReactNode[] => {
            // Regex to split by bold or italic markdown, keeping the delimiters
            const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);

            return parts.map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    const term = part.slice(2, -2);
                    const definition = glossaryMap.get(term);
                    if (definition) {
                        return (
                            <button
                                key={index}
                                data-glossary-term={term}
                                className="font-bold text-sky-600 border-b-2 border-sky-500/50 border-dotted cursor-help transition hover:bg-sky-50"
                                onClick={(e) => handleGlossaryClick(e, term, definition)}
                            >
                                {term}
                            </button>
                        );
                    }
                    return <strong key={index}>{term}</strong>;
                }
                if (part.startsWith('*') && part.endsWith('*')) {
                    return <em key={index}>{part.slice(1, -1)}</em>;
                }
                return part; // Regular text
            });
        };

        const blocks = markdown.split(/\n\s*\n/);

        return blocks.map((block, blockIndex) => {
            const lines = block.split('\n');
            const listStartIndex = lines.findIndex(line => line.trim().startsWith('- ') || line.trim().startsWith('* '));

            if (listStartIndex === -1) {
                return <p key={blockIndex}>{processInlineFormatting(lines.join(' '))}</p>;
            }

            const elements: React.ReactNode[] = [];
            if (listStartIndex > 0) {
                elements.push(<p key={`${blockIndex}-p`}>{processInlineFormatting(lines.slice(0, listStartIndex).join(' '))}</p>);
            }

            const listItems = lines.slice(listStartIndex)
                .map(item => item.trim())
                .filter(item => item.startsWith('- ') || item.startsWith('* '))
                .map((item, itemIndex) => {
                    const cleanedItem = item.substring(item.indexOf(' ') + 1);
                    return <li key={itemIndex}>{processInlineFormatting(cleanedItem)}</li>;
                });

            elements.push(
                <ul key={`${blockIndex}-ul`} className="list-disc pl-5 space-y-1">
                    {listItems}
                </ul>
            );

            return <div key={blockIndex}>{elements}</div>;
        });
    };

    const chatbotContext = currentBlock?.learningFocus
        .map(lf => `### ${lf.title}\n${lf.content}`)
        .join('\n\n');

    return (
        <div className="max-w-4xl mx-auto">
            {activeGlossaryTerm && (
                <div
                    className="fixed inset-0 bg-black/30 z-40"
                    onClick={() => setActiveGlossaryTerm(null)}
                    aria-hidden="true"
                />
            )}
            {activeGlossaryTerm && (
                <div
                    ref={tooltipRef}
                    className="fixed z-50 w-[90vw] max-w-sm rounded-lg bg-white shadow-2xl border border-slate-200 p-4 transform -translate-x-1/2"
                    style={{ top: `${activeGlossaryTerm.position.top}px`, left: `${activeGlossaryTerm.position.left}px` }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="glossary-term"
                >
                    <div className="flex justify-between items-center mb-2">
                        <h3 id="glossary-term" className="text-lg font-semibold text-sky-700 flex items-center gap-2">
                            <QuestionMarkCircleIcon className="w-6 h-6" />
                            {activeGlossaryTerm.term}
                        </h3>
                        <button
                            onClick={() => setActiveGlossaryTerm(null)}
                            className="text-slate-400 hover:text-slate-600"
                            aria-label="Close"
                        >
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-sm text-slate-600">{activeGlossaryTerm.definition}</p>
                </div>
            )}

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">{unit.title}</h1>
                {onOpenGlobalAgent && (
                    <button
                        onClick={onOpenGlobalAgent}
                        className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    >
                        <i className="fa-solid fa-robot"></i>
                        <span>呼叫 AI 顧問</span>
                    </button>
                )}
            </div>

            <div className="mb-8">
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-sky-700">單元進度</span>
                    <span className="text-sm font-medium text-sky-700">步驟 {currentBlockIndex + 1} / {totalBlocks}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <div className="bg-sky-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <div className="space-y-8">
                <div className="p-4 sm:p-6 bg-slate-50 border border-slate-200 rounded-lg">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-6">學習重點</h2>
                    <div className="space-y-6">
                        {currentBlock.learningFocus.map((focusPoint, index) => (
                            <div key={index} className="p-4 sm:p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
                                <h3 className="text-lg font-semibold text-sky-700 mb-3 flex items-center gap-2">
                                    <BookOpenIcon className="w-5 h-5 flex-shrink-0" />
                                    <span>{focusPoint.title}</span>
                                </h3>
                                <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-li:text-slate-600 [&_p]:leading-relaxed [&_li]:leading-relaxed">
                                    {renderMarkdown(focusPoint.content, currentBlock.glossary)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="text-lg sm:text-xl font-semibold text-slate-800">檢視現況：應用所學</h2>
                        {onOpenGlobalAgent && (
                            <button onClick={onOpenGlobalAgent} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                                <i className="fa-regular fa-circle-question"></i>
                                <span>不知道怎麼選？</span>
                            </button>
                        )}
                    </div>
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">您的回答將幫助 AI 顧問在最終報告中提供更精準的建議。這不是測驗，請依據貴公司的真實情況作答。</p>
                    <p className="font-medium text-slate-800 mb-6">{currentBlock.prompt.questionText}</p>

                    <div className="space-y-4">
                        {currentBlock.prompt.options.map((option, index) => (
                            <div key={index} className="p-4 rounded-lg border-2 border-slate-200 has-[:checked]:bg-sky-50 has-[:checked]:border-sky-500 transition-all">
                                <label className="flex items-start cursor-pointer">
                                    <input
                                        type="radio"
                                        name={`prompt-${currentBlockIndex}`}
                                        value={option.value}
                                        checked={currentAnswer.selectedOption === option.value}
                                        onChange={(e) => handleAnswerChange(e.target.value)}
                                        className="h-5 w-5 text-sky-600 focus:ring-sky-500 border-slate-400 mt-1 flex-shrink-0"
                                    />
                                    <div className="ml-4">
                                        <span className="font-semibold text-slate-800">{option.value}</span>
                                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{option.explanation}</p>
                                    </div>
                                </label>
                            </div>
                        ))}

                        {currentBlock.prompt.allowCustomInput && (
                            <div className="p-4 rounded-lg border-2 border-slate-200 has-[:checked]:bg-sky-50 has-[:checked]:border-sky-500 transition-all">
                                <label className="flex items-start cursor-pointer">
                                    <input
                                        type="radio"
                                        name={`prompt-${currentBlockIndex}`}
                                        value={CUSTOM_INPUT_KEY}
                                        checked={currentAnswer.selectedOption === CUSTOM_INPUT_KEY}
                                        onChange={(e) => handleAnswerChange(e.target.value)}
                                        className="h-5 w-5 text-sky-600 focus:ring-sky-500 border-slate-400 mt-1 flex-shrink-0"
                                    />
                                    <div className="ml-4 w-full">
                                        <span className="font-semibold text-slate-800">其他 (當以上選項皆不適用時)</span>
                                        {currentAnswer.selectedOption === CUSTOM_INPUT_KEY && (
                                            <textarea
                                                rows={3}
                                                value={currentAnswer.customText}
                                                onChange={handleCustomTextChange}
                                                className="mt-2 block w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                                                placeholder="請說明貴公司的特定情況..."
                                            />
                                        )}
                                    </div>
                                </label>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-10 flex justify-between items-center">
                <button
                    type="button"
                    onClick={handleBack}
                    className={`px-6 py-2 text-base font-medium rounded-md shadow-sm text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-opacity ${currentBlockIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                >
                    上一步
                </button>

                <button
                    onClick={handleNext}
                    disabled={!isCurrentBlockAnswered}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
                >
                    {isLastBlock ? '完成單元' : '繼續'}
                    <ArrowRightIcon className="w-5 h-5" />
                </button>
            </div>

            {!isChatOpen && (
                <button
                    onClick={() => setIsChatOpen(true)}
                    className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 w-16 h-16 rounded-full bg-sky-600 text-white shadow-lg flex items-center justify-center hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-transform hover:scale-110"
                    aria-label="開啟學習助教"
                >
                    <ChatBubbleLeftIcon className="w-8 h-8" />
                </button>
            )}

            {isChatOpen && chatbotContext && (
                <Chatbot
                    key={`${unit.title}-${currentBlockIndex}`}
                    unitTitle={unit.title}
                    unitContext={chatbotContext}
                    onClose={() => setIsChatOpen(false)}
                />
            )}
        </div>
    );
};

export default ContentView;
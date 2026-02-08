
import React from 'react';
import type { PresentationContent, PresentationSection } from '../types';

interface PracticalGuideProps {
  content: PresentationContent;
}

const SectionCard: React.FC<{ section: PresentationSection, icon: string }> = ({ section, icon }) => (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h4 className="font-bold text-xl text-gray-800 flex items-center">
                <i className={`${icon} mr-3 text-green-600 w-6 text-center`}></i>
                {section.title}
            </h4>
            <div className="flex items-center text-sm text-gray-500 mt-2 space-x-4">
                <span className="flex items-center"><i className="fa-regular fa-clock mr-1.5"></i>{section.duration}</span>
                <span className="flex items-center"><i className="fa-regular fa-file-lines mr-1.5"></i>{section.pages}</span>
            </div>
        </div>
        <div className="p-6">
            <ul className="space-y-3">
                {section.details.map((detail, index) => (
                    <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check text-green-500 mt-1 mr-3 flex-shrink-0"></i>
                        <span className="text-gray-700">{detail}</span>
                    </li>
                ))}
            </ul>
            {section.notes && section.notes.length > 0 && (
                <div className="mt-4 p-3 bg-yellow-50/70 border-l-4 border-yellow-300 rounded-r-md">
                    {section.notes.map((note, index) => (
                        <p key={index} className="text-sm text-yellow-800">{note}</p>
                    ))}
                </div>
            )}
        </div>
    </div>
);


export const PracticalGuide: React.FC<PracticalGuideProps> = ({ content }) => {
    const icons = [
        'fa-solid fa-rocket',
        'fa-solid fa-book-open-reader',
        'fa-solid fa-laptop-code',
        'fa-solid fa-people-group',
        'fa-solid fa-microscope',
        'fa-solid fa-award',
        'fa-solid fa-users',
        'fa-solid fa-flag-checkered',
    ];
    
    return (
        <div className="space-y-8">
             <div className="text-center p-6 bg-green-50/70 rounded-lg border-2 border-dashed border-green-200">
                <h3 className="text-2xl font-bold text-green-800">{content.title}</h3>
                <div className="flex flex-wrap justify-center items-center text-md text-green-700 mt-2 gap-x-6 gap-y-2">
                    <span><i className="fa-regular fa-clock mr-1.5"></i>總時長: {content.totalTime}</span>
                    <span><i className="fa-regular fa-file-lines mr-1.5"></i>總頁數: {content.totalSlides}</span>
                </div>
                <div className="text-sm text-gray-500 mt-3 max-w-3xl mx-auto space-y-1">
                    <p>這份結構設計旨在平衡理論、示範與實作，確保學員在三小時內獲得最大學習效益。每個環節都經過精心計時，並提供清晰的產出目標。</p>
                    <p className="italic">設計原則：平均每張投影片 ≈ 3–5 分鐘活動量；實作單元的圖文說明頁面應更豐富。</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {content.sections.map((section, index) => (
                    <SectionCard key={index} section={section} icon={icons[index % icons.length]}/>
                ))}
            </div>
        </div>
    );
};

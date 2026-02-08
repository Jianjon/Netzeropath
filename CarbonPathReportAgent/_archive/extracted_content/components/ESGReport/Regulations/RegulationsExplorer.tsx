import React, { useState, useMemo, useCallback } from 'react';
import { REGULATION_DATA } from '../../../constants/ESGReport/regulationsData';
import { STANDARD_DESCRIPTIONS } from '../../../constants/ESGReport/standardDescriptions';
import type { RegulationMap } from '../../../constants/ESGReport/types';

const MarkdownRenderer: React.FC<{ text: string; className: string }> = ({ text, className }) => {
    const html = useMemo(() => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\n/g, '<br />'); // Line breaks
    }, [text]);

    return <p className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};


const StandardDetailModal: React.FC<{
    title: string;
    content: string;
    onClose: () => void;
}> = ({ title, content, onClose }) => {

    const formattedContent = useMemo(() => {
        let html = '';
        let inList = false;
        const lines = content.split('\n');

        const processLine = (line: string) => line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        lines.forEach(line => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('- ')) {
                if (!inList) {
                    html += '<ul>';
                    inList = true;
                }
                html += `<li>${processLine(trimmedLine.substring(2))}</li>`;
            } else {
                if (inList) {
                    html += '</ul>';
                    inList = false;
                }
                if (trimmedLine !== '') {
                    html += `<p>${processLine(trimmedLine)}</p>`;
                }
            }
        });

        if (inList) {
            html += '</ul>';
        }

        return html;
    }, [content]);

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300 animate-fade-in-fast"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="standard-modal-title"
        >
            <div
                className="bg-white rounded-xl shadow-2xl max-w-2xl w-11/12 m-4 transform transition-transform duration-300 scale-100 flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl flex-shrink-0">
                    <h2 id="standard-modal-title" className="text-xl font-bold text-gray-800 flex items-center">
                        <i className="fa-solid fa-book-open mr-3 text-green-600"></i>
                        {title}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 transition-colors text-2xl"
                        aria-label="關閉視窗"
                    >
                        &times;
                    </button>
                </div>
                <div className="p-6 overflow-y-auto max-h-[70vh]">
                    <div
                        className="prose max-w-none prose-strong:font-semibold prose-p:my-2 prose-ul:my-2"
                        dangerouslySetInnerHTML={{ __html: formattedContent }}
                    />
                </div>
            </div>
        </div>
    );
};


const RegulationCard: React.FC<{
    item: RegulationMap;
    onTagClick: (tag: string) => void;
    clickableKeys: string[];
}> = ({ item, onTagClick, clickableKeys }) => {

    const renderContent = (title: string, content: string | undefined, icon: string) => {
        if (!content) return null;
        return (
            <div>
                <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <i className={`${icon} mr-3 text-green-600 fa-fw`}></i>
                    {title}
                </h4>
                <MarkdownRenderer text={content} className="text-gray-600 text-sm pl-8" />
            </div>
        )
    };

    const renderTags = (title: string, content: string | undefined, icon: string) => {
        if (!content) return null;
        const tags = content.split(',').map(tag => tag.trim());
        return (
            <div>
                <h4 className="font-semibold text-gray-700 flex items-center mb-2">
                    <i className={`${icon} mr-3 text-green-600 fa-fw`}></i>
                    {title}
                </h4>
                <div className="flex flex-wrap gap-2 pl-8">
                    {tags.map((tag, index) => {
                        const isClickable = clickableKeys.some(key => tag.includes(key));
                        return (
                            <button
                                key={index}
                                onClick={() => isClickable && onTagClick(tag)}
                                disabled={!isClickable}
                                className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${isClickable
                                        ? 'bg-green-100 text-green-800 hover:bg-green-200 cursor-pointer'
                                        : 'bg-gray-200 text-gray-700 cursor-default'
                                    }`}
                            >
                                {tag}
                            </button>
                        )
                    })}
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-200/80 flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="font-mono text-sm text-green-700">{item.griStandard}</span>
                        <h3 className="font-bold text-lg text-gray-800">{item.description}</h3>
                    </div>
                    <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded-full whitespace-nowrap ml-2">{item.category}</span>
                </div>
            </div>
            <div className="p-4 space-y-4 flex-grow">
                {renderTags('對應台灣法規', item.taiwanLaw, 'fa-solid fa-landmark')}
                {renderTags('對應國際標準/公約', item.internationalStandard, 'fa-solid fa-globe')}
                {renderContent('實務執行/檢查重點', item.practicalPoints, 'fa-solid fa-clipboard-check')}
                {renderContent('建議衡量指標 (KPIs)', item.suggestedKPIs, 'fa-solid fa-tachometer-alt')}
                {renderContent('主要負責部門', item.responsibleDepartments, 'fa-solid fa-building-user')}
            </div>
        </div>
    );
};

const CategoryButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${active
                ? 'bg-green-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
    >
        {children}
    </button>
);

export const RegulationsExplorer: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [modalData, setModalData] = useState<{ title: string; content: string } | null>(null);

    const clickableKeys = useMemo(() => Object.keys(STANDARD_DESCRIPTIONS), []);

    const handleTagClick = useCallback((tagText: string) => {
        const standardKey = clickableKeys.find(key => tagText.includes(key));

        if (standardKey) {
            setModalData({ title: standardKey, content: STANDARD_DESCRIPTIONS[standardKey as keyof typeof STANDARD_DESCRIPTIONS] });
        }
    }, [clickableKeys]);

    const categories: ('All' | RegulationMap['category'])[] = useMemo(() =>
        ['All', ...Array.from(new Set(REGULATION_DATA.map(item => item.category)))]
        , []);

    const filteredData = useMemo(() => {
        return REGULATION_DATA.filter(item => {
            const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
            const searchTermMatch = searchTerm === '' ||
                item.griStandard.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.taiwanLaw?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.internationalStandard?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.suggestedKPIs?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.responsibleDepartments?.toLowerCase().includes(searchTerm.toLowerCase());
            return categoryMatch && searchTermMatch;
        });
    }, [searchTerm, activeCategory]);

    return (
        <div className="animate-fade-in">
            {modalData && (
                <StandardDetailModal
                    title={modalData.title}
                    content={modalData.content}
                    onClose={() => setModalData(null)}
                />
            )}

            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                    GRI 法規標準對照庫
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    點擊法規或標準標籤，快速查閱其核心摘要。
                </p>
            </div>

            <div className="sticky top-[84px] bg-gray-100/80 backdrop-blur-sm z-10 py-4 mb-8 rounded-lg">
                <div className="max-w-4xl mx-auto space-y-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="搜尋 GRI 編號、法規、KPI、負責部門..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                        <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map(category => (
                            <CategoryButton
                                key={category}
                                active={activeCategory === category}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </CategoryButton>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map(item => (
                    <RegulationCard
                        key={item.id}
                        item={item}
                        onTagClick={handleTagClick}
                        clickableKeys={clickableKeys}
                    />
                ))}
            </div>

            {filteredData.length === 0 && (
                <div className="text-center text-gray-500 py-16 col-span-full">
                    <i className="fa-solid fa-box-open text-4xl mb-4"></i>
                    <p className="text-lg">找不到符合條件的項目。</p>
                    <p>請嘗試調整您的篩選條件或搜尋關鍵字。</p>
                </div>
            )}
        </div>
    );
};
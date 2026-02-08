import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import type { DataForm, FormData, FormField, SimpleFormField, FormListItem, ListFormField } from '../../types';
import { useTCFD } from '../../contexts/TCFDContext';
import { tcfdService } from '../../services/TCFDService';

const SimpleFieldRenderer: React.FC<{
    field: SimpleFormField;
    value: string | number | undefined;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}> = ({ field, value, onChange }) => {
    const commonProps = {
        id: field.id,
        onChange: onChange,
        className: "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white",
        placeholder: field.placeholder,
        value: value || '',
    };

    switch (field.type) {
        case 'textarea':
            return <textarea {...commonProps} rows={field.rows || 6}></textarea>;
        case 'select':
            return (
                <select {...commonProps}>
                    <option value="" disabled>{field.placeholder || '請選擇...'}</option>
                    {field.options?.map(option => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            );
        default:
            return <input {...commonProps} type={field.type} />;
    }
};


const ListFieldRenderer: React.FC<{
    field: ListFormField;
    items: FormListItem[];
    onFormChange: (fieldId: string, value: FormListItem[]) => void;
}> = ({ field, items = [], onFormChange }) => {

    const handleItemChange = useCallback((index: number, itemFieldId: string, value: string | number) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [itemFieldId]: value };
        onFormChange(field.id, newItems);
    }, [items, onFormChange, field.id]);

    const handleAddItem = useCallback(() => {
        const newItem = field.itemFields.reduce((acc, curr) => ({ ...acc, [curr.id]: '' }), {});
        onFormChange(field.id, [...items, newItem]);
    }, [items, onFormChange, field.id, field.itemFields]);

    const handleRemoveItem = useCallback((index: number) => {
        const newItems = items.filter((_, i) => i !== index);
        onFormChange(field.id, newItems);
    }, [items, onFormChange, field.id]);

    return (
        <div className="space-y-4">
            <h5 className="text-sm font-semibold text-gray-700">{field.label}</h5>
            {field.description && <p className="text-xs text-gray-500 whitespace-pre-line -mt-3 mb-2">{field.description}</p>}
            {items.map((item, index) => (
                <div key={index} className="p-3 border border-gray-200/80 rounded-md bg-white space-y-3 relative">
                    <button
                        onClick={() => handleRemoveItem(index)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
                        aria-label={`移除第 ${index + 1} 項`}
                    >
                        <i className="fas fa-times-circle"></i>
                    </button>
                    {field.itemFields.map(itemField => (
                        <div key={itemField.id}>
                            <label htmlFor={`${field.id}-${index}-${itemField.id}`} className="block text-xs font-medium text-gray-600 mb-1">
                                {itemField.label}
                            </label>
                            <SimpleFieldRenderer
                                field={itemField}
                                value={item[itemField.id] as string | number | undefined}
                                onChange={(e) => handleItemChange(index, itemField.id, e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            ))}
            <button
                onClick={handleAddItem}
                className="w-full px-3 py-2 text-sm font-semibold text-green-700 bg-green-50 rounded-md hover:bg-green-100 border border-dashed border-green-300 transition-colors"
            >
                <i className="fa-solid fa-plus mr-2"></i>{field.buttonLabel || `新增 ${field.label}`}
            </button>
        </div>
    )
}


const DataFormRenderer: React.FC<{
    form: DataForm | null;
    formData: FormData;
    onFormChange: (fieldId: string, value: string | number | FormListItem[]) => void;
}> = ({ form, formData, onFormChange }) => {
    const [isGriModalOpen, setIsGriModalOpen] = useState(false);

    if (!form) {
        return (
            <div className="p-6 text-center text-gray-500">
                <i className="fa-solid fa-circle-info mr-2"></i>
                此章節沒有對應的數據收集表。
            </div>
        );
    }

    const renderField = (field: FormField) => {
        if (field.type === 'list') {
            return <ListFieldRenderer
                field={field}
                items={formData[field.id] as FormListItem[] || []}
                onFormChange={onFormChange}
            />
        }

        return (
            <>
                <label htmlFor={field.id} className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label}
                </label>
                <SimpleFieldRenderer
                    field={field}
                    value={formData[field.id] as string | number | undefined}
                    onChange={(e) => onFormChange(field.id, e.target.value)}
                />
                {field.description && <p className="mt-2 text-xs text-gray-500 whitespace-pre-line">{field.description}</p>}
            </>
        )
    }

    return (
        <div className="p-4 space-y-6">
            <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-800">{form.title}</h3>
                <p className="text-sm text-gray-600 whitespace-pre-line">{form.description}</p>
            </div>

            {form.griReference && (
                <>
                    <button
                        onClick={() => setIsGriModalOpen(true)}
                        className="w-full flex justify-between items-center p-3 text-left font-semibold text-gray-700 hover:bg-gray-100 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none transition-colors"
                        aria-label="查看GRI準則範例"
                    >
                        <span className="flex items-center">
                            <i className="fa-solid fa-book-open mr-2 text-green-600"></i>
                            查看 GRI 準則範例
                        </span>
                        <i className="fa-solid fa-up-right-from-square text-gray-400"></i>
                    </button>

                    {isGriModalOpen && (
                        <div
                            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300"
                            onClick={() => setIsGriModalOpen(false)}
                        >
                            <div
                                className="bg-white rounded-xl shadow-2xl max-w-4xl w-11/12 m-4 transform transition-transform duration-300 scale-100"
                                onClick={e => e.stopPropagation()}
                            >
                                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
                                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                                        <i className="fa-solid fa-book-open mr-3 text-green-600"></i>
                                        GRI 準則範例: {form.title}
                                    </h3>
                                    <button
                                        onClick={() => setIsGriModalOpen(false)}
                                        className="text-gray-400 hover:text-gray-700 transition-colors text-2xl"
                                        aria-label="關閉視窗"
                                    >
                                        &times;
                                    </button>
                                </div>
                                <div
                                    className="p-6 overflow-y-auto max-h-[75vh] prose prose-sm max-w-none [&_table]:my-2"
                                    dangerouslySetInnerHTML={{ __html: form.griReference }}
                                />
                            </div>
                        </div>
                    )}
                </>
            )}


            {form.groups.map((group, groupIndex) => (
                <div key={groupIndex} className="space-y-4 p-4 border border-gray-200/80 rounded-lg bg-gray-50/50">
                    <h4 className="text-md font-semibold text-gray-700">{group.title}</h4>
                    {group.description && <p className="text-xs text-gray-500 whitespace-pre-line">{group.description}</p>}
                    {group.fields.map(field => (
                        <div key={field.id}>
                            {renderField(field)}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

interface ChartGeneratorProps {
    form: DataForm | null;
    formData: FormData;
    onGenerateChart: (config: { data: FormListItem[], labelKey: string, valueKey: string, type: string, topic: string }) => void;
    isLoading: boolean;
}

const ChartGenerator: React.FC<ChartGeneratorProps> = ({ form, formData, onGenerateChart, isLoading }) => {
    const [sourceFieldId, setSourceFieldId] = useState<string>('');
    const [labelKey, setLabelKey] = useState<string>('');
    const [valueKey, setValueKey] = useState<string>('');
    const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');

    const { chartableFields, selectedField } = useMemo(() => {
        if (!form) return { chartableFields: [], selectedField: null };

        const fields: ListFormField[] = [];
        form.groups.forEach(group => {
            group.fields.forEach(field => {
                if (field.type === 'list' && field.itemFields.some(item => item.type === 'number')) {
                    fields.push(field);
                }
            });
        });

        const selected = fields.find(f => f.id === sourceFieldId) || null;

        return { chartableFields: fields, selectedField: selected };
    }, [form, sourceFieldId]);

    const handleSourceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSourceFieldId(e.target.value);
        setLabelKey('');
        setValueKey('');
    };

    const handleGenerateClick = () => {
        if (sourceFieldId && labelKey && valueKey) {
            const data = formData[sourceFieldId] as FormListItem[] || [];
            if (data.length > 0) {
                onGenerateChart({
                    data,
                    labelKey,
                    valueKey,
                    type: chartType,
                    topic: `${selectedField?.label}: ${labelKey} vs ${valueKey}`
                });
            }
        }
    };

    if (!form || chartableFields.length === 0) {
        return (
            <div className="p-6 text-center text-gray-500">
                <i className="fa-solid fa-chart-simple mr-2"></i>
                目前表單沒有可用於生成圖表的列表數據。
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6">
            <div className="space-y-4 p-4 border border-gray-200/80 rounded-lg bg-gray-50/50">
                <h4 className="text-md font-semibold text-gray-700">1. 選擇數據來源</h4>
                <select
                    value={sourceFieldId}
                    onChange={handleSourceChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white"
                >
                    <option value="">請選擇列表數據...</option>
                    {chartableFields.map(field => (
                        <option key={field.id} value={field.id}>{field.label}</option>
                    ))}
                </select>
            </div>

            {selectedField && (
                <div className="space-y-4 p-4 border border-gray-200/80 rounded-lg bg-gray-50/50 animate-fade-in-fast">
                    <h4 className="text-md font-semibold text-gray-700">2. 設定圖表欄位</h4>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">標籤欄位 (X軸)</label>
                            <select
                                value={labelKey}
                                onChange={e => setLabelKey(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white"
                            >
                                <option value="">請選擇...</option>
                                {selectedField.itemFields.filter(f => f.type === 'text' || f.type === 'select').map(f => (
                                    <option key={f.id} value={f.id}>{f.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">數值欄位 (Y軸)</label>
                            <select
                                value={valueKey}
                                onChange={e => setValueKey(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white"
                            >
                                <option value="">請選擇...</option>
                                {selectedField.itemFields.filter(f => f.type === 'number').map(f => (
                                    <option key={f.id} value={f.id}>{f.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">圖表類型</label>
                            <select
                                value={chartType}
                                onChange={e => setChartType(e.target.value as 'bar' | 'line' | 'pie')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white"
                            >
                                <option value="bar">長條圖</option>
                                <option value="line">折線圖</option>
                                <option value="pie">圓餅圖</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}
            <div className="mt-4">
                <button
                    onClick={handleGenerateClick}
                    disabled={isLoading || !sourceFieldId || !labelKey || !valueKey}
                    className="w-full px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105 duration-300 flex items-center justify-center"
                >
                    {isLoading ? (
                        <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</>
                    ) : (
                        <><i className="fa-solid fa-chart-simple mr-2"></i>AI 生成圖表並插入</>
                    )}
                </button>
            </div>
        </div>
    );
};

// Chat Interface Component (Embedded)
const TCFDChatInterface: React.FC<{ context: any }> = ({ context }) => {
    const [messages, setMessages] = useState<Array<{ id: string, role: 'user' | 'assistant', content: string, timestamp?: number }>>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const projectId = context?.projectId;

    // Load history
    useEffect(() => {
        if (projectId) {
            tcfdService.getChatHistory(projectId)
                .then(history => {
                    if (history && history.length > 0) {
                        setMessages(history);
                    } else {
                        // Default welcome message if no history
                        setMessages([{
                            id: 'welcome',
                            role: 'assistant',
                            content: `您好！我是您的 TCFD 專屬顧問。我看見您正在進行 **${context?.companyProfile?.name || '專案'}** 的規劃。有什麼我可以幫您的嗎？`
                        }]);
                    }
                })
                .catch(err => console.error("Failed to load chat history:", err));
        }
    }, [projectId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || !projectId) return;

        const userMsg = { id: Date.now().toString(), role: 'user' as const, content: input, timestamp: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Save user message
        tcfdService.sendChatMessage(projectId, userMsg).catch(console.error);

        // Mock AI Response (In future, call backend agent)
        setTimeout(async () => {
            let responseText = "這是很好的問題。建議您參考同業的揭露方式。";
            if (input.includes('風險')) responseText = "根據您的產業特性，建議關注：1. 極端氣候導致的供應鏈中斷 2. 碳費徵收帶來的成本上升。";

            const aiMsg = { id: (Date.now() + 1).toString(), role: 'assistant' as const, content: responseText, timestamp: Date.now() };

            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);

            // Save AI message
            await tcfdService.sendChatMessage(projectId, aiMsg).catch(console.error);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-800'
                            }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isTyping && <div className="text-xs text-gray-500 ml-2">AI 正在思考...</div>}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-3 border-t border-gray-200 bg-white">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && handleSend()}
                        placeholder="輸入問題..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button onClick={handleSend} className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        <i className="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

interface AssistantPaneProps {
    mode?: 'report' | 'tcfd'; // New prop
    tcfdContext?: any;        // New prop

    // Existing props (make optional if needed, or keep required but pass null in TCFD mode if we fix types)
    form?: DataForm | null;
    formData?: FormData;
    onFormChange?: (fieldId: string, value: string | number | FormListItem[]) => void;
    onGenerate?: (settings: { file: { data: string; mimeType: string; name: string } | null }) => void;
    onGenerateChart?: (config: { data: FormListItem[], labelKey: string, valueKey: string, type: string, topic: string }) => void;
    isLoading?: boolean;
    error?: string | null;
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export const AssistantPane: React.FC<AssistantPaneProps> = ({
    mode = 'report',
    tcfdContext,
    form, formData, onFormChange, onGenerate, onGenerateChart, isLoading, error, isCollapsed, onToggleCollapse
}) => {
    const [activeTab, setActiveTab] = useState<'form' | 'chart' | 'chat'>('form'); // Added 'chat'
    const [uploadedFile, setUploadedFile] = useState<{ data: string; mimeType: string; name: string } | null>(null);

    const handleGenerateClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (onGenerate) onGenerate({ file: uploadedFile });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.type === 'application/pdf') {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64String = (reader.result as string).split(',')[1];
                    setUploadedFile({
                        data: base64String,
                        mimeType: file.type,
                        name: file.name,
                    });
                };
                reader.readAsDataURL(file);
            } else {
                alert("僅支援上傳 PDF 檔案。");
                e.target.value = ''; // Clear the file input
            }
        }
    };

    const removeFile = () => {
        setUploadedFile(null);
    };

    const TabButton: React.FC<{ name: 'form' | 'chart' | 'chat'; icon: string; children: React.ReactNode; }> = ({ name, icon, children }) => (
        <button
            onClick={() => setActiveTab(name)}
            className={`flex-1 py-3 px-2 text-center font-semibold border-b-2 transition-colors duration-200 ${activeTab === name
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-600'
                }`}
        >
            <i className={`fa-solid ${icon} mr-2`}></i>{children}
        </button>
    );

    // TCFD Mode Render
    if (mode === 'tcfd') {
        return (
            <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col overflow-hidden">
                <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex-shrink-0 flex items-center justify-between">
                    {!isCollapsed && (
                        <h2 className="text-lg font-bold text-gray-800 flex items-center truncate">
                            <i className="fa-solid fa-robot mr-2 text-blue-600"></i>
                            <span>TCFD 智能顧問</span>
                        </h2>
                    )}
                    <button
                        onClick={onToggleCollapse}
                        className={`text-gray-500 hover:text-gray-800 transition-colors focus:outline-none ${isCollapsed ? 'mx-auto' : 'ml-2'}`}
                    >
                        <i className={`fa-solid ${isCollapsed ? 'fa-angles-left' : 'fa-angles-right'}`}></i>
                    </button>
                </div>

                {!isCollapsed && (
                    <div className="flex-grow overflow-hidden">
                        <TCFDChatInterface context={tcfdContext} />
                    </div>
                )}
            </div>
        );
    }

    // Default Report Mode Render
    return (
        <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex-shrink-0 flex items-center justify-between">
                {!isCollapsed && (
                    <h2 className="text-lg font-bold text-gray-800 flex items-center truncate">
                        <i className="fa-solid fa-cogs mr-2 text-green-600"></i>
                        <span>AI 助理與數據</span>
                    </h2>
                )}
                <button
                    onClick={onToggleCollapse}
                    className={`text-gray-500 hover:text-gray-800 transition-colors focus:outline-none ${isCollapsed ? 'mx-auto' : 'ml-2'}`}
                    aria-label={isCollapsed ? "展開助理面板" : "收合助理面板"}
                    title={isCollapsed ? "展開助理面板" : "收合助理面板"}
                >
                    <i className={`fa-solid ${isCollapsed ? 'fa-angles-left' : 'fa-angles-right'}`}></i>
                </button>
            </div>
            <div className={`flex flex-col flex-grow min-h-0 transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
                {!isCollapsed && (
                    <>
                        <div className="border-b border-gray-200 flex flex-shrink-0">
                            <TabButton name="form" icon="fa-table-list">數據表單</TabButton>
                            <TabButton name="chart" icon="fa-chart-simple">圖表生成</TabButton>
                        </div>
                        <div className="flex-grow overflow-y-auto">
                            {activeTab === 'form' && (
                                <>
                                    <DataFormRenderer form={form || null} formData={formData || {}} onFormChange={onFormChange || (() => { })} />
                                    {form && (
                                        <div className="p-4 border-t border-gray-200 bg-gray-50/30">
                                            <div className="space-y-4 p-4 border border-gray-200/80 rounded-lg bg-white">
                                                <h4 className="text-md font-semibold text-gray-700">AI 草稿生成設定</h4>
                                                <div className="space-y-4">
                                                    <div>
                                                        <label htmlFor="ai-file-upload" className="block text-sm font-medium text-gray-700 mb-2">上傳參考文件 (選填, PDF)</label>
                                                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                                            <div className="space-y-1 text-center">
                                                                <i className="fa-solid fa-file-arrow-up mx-auto h-12 w-12 text-gray-400"></i>
                                                                <div className="flex text-sm text-gray-600">
                                                                    <label htmlFor="ai-file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500">
                                                                        <span>選擇檔案</span>
                                                                        <input id="ai-file-upload" name="ai-file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="application/pdf" />
                                                                    </label>
                                                                    <p className="pl-1">或拖曳至此</p>
                                                                </div>
                                                                <p className="text-xs text-gray-500">僅支援 PDF 檔案</p>
                                                            </div>
                                                        </div>
                                                        {uploadedFile && (
                                                            <div className="mt-3 flex items-center justify-between bg-green-50 p-2 rounded-md border border-green-200">
                                                                <span className="text-sm text-green-800 truncate">
                                                                    <i className="fa-solid fa-file-pdf mr-2"></i>{uploadedFile.name}
                                                                </span>
                                                                <button onClick={removeFile} className="text-red-500 hover:text-red-700 text-sm font-bold">
                                                                    <i className="fa-solid fa-xmark"></i>
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            {error && <div className="mt-4 p-3 text-sm text-red-700 bg-red-100 rounded-md">{error}</div>}
                                            <div className="mt-4">
                                                <button
                                                    onClick={handleGenerateClick}
                                                    disabled={isLoading}
                                                    className="w-full px-4 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105 duration-300 flex items-center justify-center"
                                                >
                                                    {isLoading ? (
                                                        <><i className="fa-solid fa-spinner fa-spin mr-2"></i>生成中...</>
                                                    ) : (
                                                        <><i className="fa-solid fa-wand-magic-sparkles mr-2"></i>AI 生成草稿</>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                            {activeTab === 'chart' && (
                                <ChartGenerator
                                    form={form || null}
                                    formData={formData || {}}
                                    onGenerateChart={onGenerateChart || (() => { })}
                                    isLoading={isLoading || false}
                                />
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

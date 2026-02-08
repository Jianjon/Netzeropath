import React, { useState } from 'react';
import { documentService, UploadResponse, RAGResponse } from '../../services/DocumentService';

export const DocumentUploader: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
    const [query, setQuery] = useState('');
    const [ragResponse, setRagResponse] = useState<RAGResponse | null>(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        try {
            const result = await documentService.uploadDocument(file);
            setUploadResult(result);
            alert(`成功上傳！共 ${result.chunks.total} 個段落`);
        } catch (error) {
            console.error('Upload failed:', error);
            alert('上傳失敗');
        } finally {
            setUploading(false);
        }
    };

    const handleQuery = async () => {
        if (!query.trim()) return;

        setLoading(true);
        try {
            const response = await documentService.queryRAG(query);
            setRagResponse(response);
        } catch (error) {
            console.error('Query failed:', error);
            alert('查詢失敗');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            {/* Upload Section */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-4">📄 PDF 文件上傳</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            選擇 PDF 文件
                        </label>
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-md file:border-0
                                file:text-sm file:font-semibold
                                file:bg-blue-50 file:text-blue-700
                                hover:file:bg-blue-100"
                        />
                    </div>

                    {file && (
                        <div className="text-sm text-gray-600">
                            已選擇: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {uploading ? '處理中...' : '上傳並處理'}
                    </button>
                </div>

                {uploadResult && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
                        <h3 className="font-semibold text-green-900 mb-2">✅ 處理成功</h3>
                        <div className="text-sm text-green-800 space-y-1">
                            <p>文件: {uploadResult.documentName}</p>
                            <p>頁數: {uploadResult.numPages}</p>
                            <p>段落數: {uploadResult.chunks.total}</p>
                            <p>章節數: {uploadResult.chunks.chapters}</p>
                            <p>主題數: {uploadResult.chunks.topics}</p>
                            <p>平均段落長度: {uploadResult.chunks.avgSize} 字</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Query Section */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-4">🤖 RAG 智能問答</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            輸入問題
                        </label>
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="例如：TCFD 的四大支柱是什麼？"
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        onClick={handleQuery}
                        disabled={!query.trim() || loading}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {loading ? '查詢中...' : '提問'}
                    </button>
                </div>

                {ragResponse && (
                    <div className="mt-4 space-y-4">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                            <h3 className="font-semibold text-blue-900 mb-2">💡 回答</h3>
                            <p className="text-blue-800 whitespace-pre-wrap">{ragResponse.answer}</p>
                        </div>

                        {ragResponse.sources.length > 0 && (
                            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
                                <h3 className="font-semibold text-gray-900 mb-2">📚 參考來源</h3>
                                <div className="space-y-2">
                                    {ragResponse.sources.map((source, index) => (
                                        <div key={index} className="text-sm text-gray-700 border-l-2 border-gray-400 pl-3">
                                            <p className="font-medium">{source.documentName}</p>
                                            {source.chapter && <p className="text-gray-600">章節: {source.chapter}</p>}
                                            {source.topic && <p className="text-gray-600">主題: {source.topic}</p>}
                                            <p className="text-gray-500 mt-1">{source.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};


import React, { useState, useEffect } from 'react';
import { Database, FileText, CheckCircle, Loader2, Play, Search, FolderOpen, Book } from 'lucide-react';

import { db, knowledgeBaseService } from '@/services/KnowledgeBaseService';
import { useLiveQuery } from 'dexie-react-hooks';


// Dynamic Source Type from Manifest
type KBSource = {
    name: string;
    path: string;
    files: string[];
};

type Manifest = Record<string, KBSource>;


export function KnowledgeBaseManager() {
    const [isIndexing, setIsIndexing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [totalFiles, setTotalFiles] = useState(0);
    const [processedFiles, setProcessedFiles] = useState(0);
    const [activeTab, setActiveTab] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [logs, setLogs] = useState<string[]>([]);

    // Manifest State
    const [manifest, setManifest] = useState<Manifest>({});
    const [isLoadingManifest, setIsLoadingManifest] = useState(true);

    // Live query from Dexie
    const documents = useLiveQuery(() => db.documents.toArray()) || [];
    const totalChunks = useLiveQuery(() => db.vectorChunks.count()) || 0;

    // Load Manifest on Mount
    useEffect(() => {
        fetch('/kb_manifest.json')
            .then(res => res.json())
            .then((data: Manifest) => {
                setManifest(data);
                if (Object.keys(data).length > 0) {
                    setActiveTab(Object.keys(data)[0]);
                }

                // Calculate total files
                const total = Object.values(data).reduce((acc: number, source: any) => acc + source.files.length, 0);
                setTotalFiles(total);
            })
            .catch(err => console.error('Failed to load KB manifest:', err))
            .finally(() => setIsLoadingManifest(false));
    }, []);

    const addLog = (msg: string) => {
        setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 100)]);
    };


    const indexFile = async (categoryKey: string, fileRelPath: string) => {
        // Since we are now using Server-Side RAG, we need to locate the file and upload it.
        // However, the current manifest approach assumes files are static in /public/.
        // To trigger the cloud function, we must fetch the file blob and upload it to Storage.

        try {
            const source = manifest[categoryKey];
            const url = `/knowledge_base/${source.path}/${fileRelPath}`;

            // 1. Fetch the file from public folder
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Failed to fetch ${url}`);

            const blob = await response.blob();
            const file = new File([blob], fileRelPath, { type: 'application/pdf' });

            // 2. Upload to Firebase Storage (Triggers Cloud Function)
            // Use a fixed 'system' userId or current user ID if available. 
            // For now, using 'system_kb' as a placeholder for shared system knowledge base.
            const userId = 'system_kb';
            await knowledgeBaseService.uploadDocument(file, userId, categoryKey);

            return `${categoryKey}::${fileRelPath}`;
        } catch (error) {
            console.error('Upload failed:', error);
            throw error;
        }
    };

    const handleIndexAll = async () => {
        setIsIndexing(true);
        setProcessedFiles(0);
        setLogs([]);
        addLog('Starting Server-Side Migration (Upload to Firebase)...');

        const categories = Object.keys(manifest);
        let currentCount = 0;

        for (const category of categories) {
            const files = manifest[category].files;
            addLog(`📂 Processing Category: ${manifest[category].name} (${files.length} files)`);

            for (const file of files) {
                try {
                    // Check if already indexed in local cache (optional check, but good for UI feedback)
                    // With server-side RAG, local indexed status might desync unless we sync back.
                    // For migration, we force upload.

                    addLog(`☁️ Uploading: ${file}...`);
                    await indexFile(category, file);
                    addLog(`✅ Uploaded: ${file}`);

                } catch (error) {
                    console.error(error);
                    addLog(`❌ Error uploading ${file}`);
                }

                currentCount++;
                setProcessedFiles(currentCount);
                setProgress((currentCount / totalFiles) * 100);

                // Rate limit slightly to avoid overwhelming browser network
                await new Promise(r => setTimeout(r, 200));
            }
        }

        addLog('🎉 Migration to Server Complete! Cloud Functions are now indexing.');
        setIsIndexing(false);
    };

    const handleIndexTab = async () => {
        if (!activeTab || !manifest[activeTab]) return;
        setIsIndexing(true);
        addLog(`Starting Upload for ${manifest[activeTab].name}...`);

        const files = manifest[activeTab].files;
        for (let i = 0; i < files.length; i++) {
            try {
                await indexFile(activeTab, files[i]);
                addLog(`✅ Uploaded: ${files[i]}`);
            } catch (e) {
                addLog(`❌ Failed: ${files[i]}`);
            }
        }
        setIsIndexing(false);
    };


    const handleSearch = async () => {
        if (!searchQuery) return;
        let type: any = 'sasb';
        // Try mapping active tab 
        if (activeTab.includes('ifrs')) type = 'ifrs';
        else if (activeTab.includes('tcfd')) type = 'tcfd';
        else if (activeTab.includes('gri')) type = 'gri';
        else if (activeTab.includes('carbon')) type = 'climate_science';
        else type = undefined; // Search all if undefined? Or default to sasb? 

        // If 'activeTab' is just a generic viewer, maybe we want to search everything?
        // Let's allow searching EVERYTHING if we pass undefined to filterSource
        // But kbIndexer.search signature might expect specific string.
        // Let's pass undefined to search globally if possible, or adapt.

        const results = await knowledgeBaseService.vectorSearch(searchQuery, { source: type, limit: 10 }); // Search within current category context
        setSearchResults(results);
    };

    return (
        <div className="w-full h-full flex flex-col bg-slate-900 text-slate-200 overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center shrink-0">
                <div>
                    <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
                        <Database className="w-6 h-6 text-emerald-400" />
                        Knowledge Base Manager
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                        RAG Indexing Engine • {totalFiles} Documents Discovered
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={handleIndexAll}
                        disabled={isIndexing}
                        className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-bold text-white transition-all shadow-lg ${isIndexing
                            ? 'bg-slate-700 cursor-not-allowed opacity-50'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 hover:shadow-emerald-500/20'
                            }`}
                    >
                        {isIndexing ? (
                            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Indexing {processedFiles}/{totalFiles}...</>
                        ) : (
                            <><Play className="w-4 h-4 mr-2 fill-current" /> Auto-Index All ({totalFiles})</>
                        )}
                    </button>
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Left Panel: Stats & Controls */}
                <div className="w-80 bg-slate-800/50 border-r border-slate-800 p-6 flex flex-col gap-6 shrink-0 overflow-y-auto">

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Status</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
                                <div className="text-slate-400 text-xs uppercase">Indexed Documents</div>
                                <div className="text-3xl font-bold text-white mt-1">{documents.length} <span className="text-sm text-slate-500 font-normal">/ {totalFiles}</span></div>
                                <div className="w-full bg-slate-700 h-1.5 mt-3 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${(documents.length / (totalFiles || 1)) * 100}%` }}></div>
                                </div>
                            </div>
                            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
                                <div className="text-slate-400 text-xs uppercase">Total Chunks</div>
                                <div className="text-3xl font-bold text-blue-400 mt-1">{totalChunks.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col min-h-0">
                        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Activity Log</h3>
                        <div className="flex-1 bg-slate-950 rounded-lg p-3 font-mono text-xs text-slate-300 overflow-y-auto custom-scrollbar border border-slate-800 shadow-inner">
                            {logs.length === 0 && <span className="text-slate-600 italic">Ready to start...</span>}
                            {logs.map((log, i) => (
                                <div key={i} className="mb-1 whitespace-pre-wrap leading-relaxed border-b border-slate-900/50 pb-1 last:border-0">{log}</div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Content Browser */}
                <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
                    {/* Folder Tabs */}
                    <div className="flex border-b border-slate-800 overflow-x-auto bg-slate-800/30">
                        {!isLoadingManifest && Object.keys(manifest).map((key) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`px-5 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === key
                                    ? 'border-emerald-500 text-white bg-slate-800'
                                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                    }`}
                            >
                                <FolderOpen className={`w-4 h-4 ${activeTab === key ? 'text-emerald-400' : 'text-slate-500'}`} />
                                {manifest[key].name}
                                <span className="text-xs bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded ml-1">
                                    {manifest[key].files.length}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* File List / Search Area */}
                    <div className="flex-1 p-6 overflow-y-auto">
                        {activeTab && manifest[activeTab] ? (
                            <div className="max-w-4xl mx-auto space-y-6">
                                {/* Search Bar */}
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                    <input
                                        type="text"
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 placeholder:text-slate-500 shadow-lg"
                                        placeholder={`Search inside ${manifest[activeTab].name} documents...`}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    />
                                </div>

                                {/* Results or File List */}
                                {searchResults.length > 0 ? (
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Search Results</h4>
                                        {searchResults.map((chunk) => (
                                            <div key={chunk.id} className="bg-slate-800 border border-slate-700 rounded-lg p-5 hover:border-emerald-500/50 transition-all group">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                                                            {chunk.documentId.split('::')[1]}
                                                        </span>
                                                        <span className="text-xs text-slate-400 flex items-center gap-2">
                                                            <Book className="w-3 h-3" /> Page {chunk.metadata.pageNumber}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs font-mono bg-slate-950 text-emerald-400 px-2 py-1 rounded">
                                                        Match: {(chunk.score * 100).toFixed(1)}%
                                                    </span>
                                                </div>
                                                <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-slate-700 pl-4 py-1">
                                                    {chunk.content}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {manifest[activeTab].files.map((file, idx) => {
                                            const docId = `${activeTab}::${file}`;
                                            const isIndexed = documents.some(d => d.id === docId && d.status === 'indexed');

                                            return (
                                                <div key={idx} className={`flex items-center p-3 rounded-lg border transition-all ${isIndexed
                                                    ? 'bg-slate-800/50 border-slate-700 opacity-75'
                                                    : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                                                    }`}>
                                                    <div className={`p-2 rounded mr-3 ${isIndexed ? 'bg-emerald-900/30 text-emerald-500' : 'bg-slate-700 text-slate-400'}`}>
                                                        {isIndexed ? <CheckCircle className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="text-sm text-slate-200 truncate font-medium">{file}</div>
                                                        <div className="text-xs text-slate-500">
                                                            {isIndexed ? 'Indexed & Ready' : 'Pending Indexing'}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-500">
                                <Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" />
                                <p>Loading content manifest...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

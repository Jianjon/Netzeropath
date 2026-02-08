import { Breadcrumb } from '@/components/shared/Breadcrumb';
import { KnowledgeBaseManager } from '../components/KnowledgeBaseManager';


export function SettingsPage() {
    return (
        <div className="min-h-screen bg-slate-950">
            <Breadcrumb items={[
                { label: '首頁', href: '/' },
                { label: '系統設定' }
            ]} />

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">系統設定 (Settings)</h1>
                    <p className="text-slate-400">管理平台參數、知識庫與帳戶設定</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Navigation or smaller settings (Placeholder) */}
                    <div className="space-y-4">
                        {/* Placeholder for future general settings */}
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">


                        <section>
                            <h2 className="text-xl font-semibold text-white mb-4">Local RAG 知識庫管理</h2>
                            <p className="text-slate-400 mb-4 text-sm">
                                這裡管理本地向量資料庫 (IndexedDB)。上傳或索引的文件將僅存儲於您的瀏覽器中，保障資料隱私。
                            </p>
                            <KnowledgeBaseManager />
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsPage; // Default export for lazy loading

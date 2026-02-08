import React from 'react';
import { Bot, Lightbulb, AlertCircle, BookOpen } from 'lucide-react';

interface Props {
    step: number;
}

export const Scope12AgentSidebar: React.FC<Props> = ({ step }) => {
    const getAgentContent = () => {
            case 1:
return {
    role: 'BoundaryAdvisor',
    title: '邊界顧問',
    message: '您好！我是您的邊界顧問。設定正確的「組織邊界」是盤查的第一步。如果您是單一公司，通常選擇「營運控制權法」即可；若您有子公司或合資企業，請告訴我，我會協助您判斷。',
    tips: ['控制權法：擁有營運主導權即需盤查', '股權比例法：依持股比例認列']
};
            case 2:
return {
    role: 'SourceIdentifier',
    title: '排放源偵探',
    message: '我是排放源偵探。請輸入您公司擁有的設施，我會自動幫您分類。別忘了檢查是否有遺漏項目，例如：備用發電機、化糞池、滅火器或租賃車輛。',
    tips: ['常見遺漏：冷媒逸散 (冷氣/冰箱)', '常見遺漏：緊急發電機油耗', '常見遺漏：租賃資產']
};
            case 3:
return {
    role: 'FactorMatcher',
    title: '係數匹配師',
    message: '我是係數匹配師。請填寫活動數據，我會自動為您匹配最適合的 EPA 係數。如果您有自訂熱值或更精準的係數，也可以手動調整。',
    tips: ['係數來源：優先使用 EPA 113.02.05', '單位換算：系統自動處理 L -> kg', '自訂係數：需保留佐證資料']
};
            case 4:
return {
    role: 'QualityAuditor',
    title: '品質稽核員',
    message: '我是品質稽核員。我會協助您檢查數據的完整性與合理性。若有異常波動或缺漏，我會標示出來供您確認。',
    tips: ['完整性：檢查是否有零值或空值', '一致性：與去年同期數據比較', '不確定性：評估數據來源可靠度']
};
            default:
return { role: 'ReportGenerator', title: '報告撰寫員', message: '恭喜完成盤查！我可以協助您生成符合 ISO 14064-1 規範的報告書草稿。', tips: ['報告規範：ISO 14064-1:2018', '減量目標：參考 SBTi 設定路徑'] };
        }
    };

const content = getAgentContent();

return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-t-xl">
            <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-3 shadow-md">
                    <Bot className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">{content.title}</h3>
                    <span className="text-xs text-blue-600 font-medium bg-blue-100 px-2 py-0.5 rounded-full">
                        {content.role}
                    </span>
                </div>
            </div>
            <div className="bg-white/80 p-4 rounded-lg text-sm text-gray-700 leading-relaxed shadow-sm">
                {content.message}
            </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center">
                <Lightbulb className="w-4 h-4 mr-1 text-yellow-500" />
                專家提示
            </h4>
            <div className="space-y-3">
                {content.tips.map((tip, index) => (
                    <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <BookOpen className="w-4 h-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{tip}</span>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                <div className="flex items-center mb-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
                    <span className="text-sm font-bold text-yellow-800">Unknown Mode</span>
                </div>
                <p className="text-xs text-yellow-700">
                    遇到不確定的項目？別擔心，誠實標記「不確定」比填寫錯誤數據更有價值。我們會協助您找出盲點。
                </p>
            </div>
        </div>

        <div className="p-4 border-t border-gray-200">
            <input
                type="text"
                placeholder="詢問 AI 顧問..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
        </div>
    </div>
);
};

import React from 'react';
import { Bot, Lightbulb, AlertCircle, BookOpen } from 'lucide-react';

interface Props {
    step: number;
}

export const Scope12AgentSidebar: React.FC<Props> = ({ step }) => {
    const getAgentContent = () => {
        switch (step) {
            case 1:
                return {
                    role: 'InventoryGuideAgent',
                    title: '盤查引導顧問',
                    message: '您好！我是您的盤查引導顧問。設定正確的「組織邊界」是盤查的第一步。如果您是單一公司，通常選擇「營運控制權法」即可；若您有子公司或合資企業，請告訴我，我會協助您判斷。',
                    tips: ['控制權法：擁有營運主導權即需盤查', '股權比例法：依持股比例認列']
                };
            case 2:
                return {
                    role: 'SourceIdentificationAgent',
                    title: '排放源識別專家',
                    message: '我是排放源識別專家。請輸入您公司擁有的設施，我會自動幫您分類。別忘了檢查是否有遺漏項目，例如：備用發電機、化糞池、滅火器或租賃車輛。',
                    tips: ['常見遺漏：冷媒逸散 (冷氣/冰箱)', '常見遺漏：緊急發電機油耗', '常見遺漏：租賃資產']
                };
            case 3:
                return {
                    role: 'BillParserAgent',
                    title: '單據數據助理',
                    message: '我是單據數據助理。請填寫活動數據。如果您手邊有電費單或油單，可以嘗試上傳，我會協助辨識。若數據暫缺，請勾選「不確定」，我們會標記為「盲點」並在後續提供估算建議。',
                    tips: ['電費單：請看「經常用電度數」', '油單：請看「公升數」而非金額', '不確定：誠實標記是好的開始']
                };
            case 4:
                return {
                    role: 'FactorEnergyAgent',
                    title: '係數與能源顧問',
                    message: '我是係數與能源顧問。最後一步是選擇排放係數。針對範疇二電力，我們會同時計算「地點別」與「市場別」排放。如果您有購買綠電憑證 (REC)，請在此輸入，這將有助於降低您的市場別排放量。',
                    tips: ['地點別：反映電網平均碳排', '市場別：反映綠電採購效益', '係數選擇：優先使用最新年度係數']
                };
            default:
                return { role: 'Agent', title: 'AI 顧問', message: '我隨時在此為您提供協助。', tips: [] };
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

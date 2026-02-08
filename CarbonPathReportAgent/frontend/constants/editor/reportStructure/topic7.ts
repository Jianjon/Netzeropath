import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_7_STRUCTURE: ReportSection = {
    id: '7',
    title: '7 附錄',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">附錄</h3><p class="text-gray-700 leading-relaxed">提供報告書的補充資訊與索引。</p>',
     children: [
        { id: '7.01', title: '7.01 附錄一、GRI 內容索引表', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">GRI 內容索引表說明</h3>
        <div class="overflow-x-auto"><table class="${simpleTableStyles}"><tbody>
            <tr><th class="${thStyles}">使用聲明</th><td class="${tdStyles}">【公司簡稱】已依循 GRI 準則報導 2024 年 1 月 1 日至 12 月 31 日期間的內容</td></tr>
            <tr><th class="${thStyles}">使用的 GRI 1</th><td class="${tdStyles}">GRI 1：基礎 2021</td></tr>
            <tr><th class="${thStyles}">適用的 GRI 行業準則</th><td class="${tdStyles}">若有適用 GRI 行業準則，請填寫行業名稱</td></tr>
        </tbody></table></div>
        <h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">GRI 內容索引表</h3>
        <div class="overflow-x-auto"><table class="${simpleTableStyles}">
            <thead class="bg-gray-100">
                <tr><th class="${thStyles}">編號</th><th class="${thStyles}">揭露項目</th><th class="${thStyles}">對應章節</th><th class="${thStyles}">頁碼</th><th class="${thStyles}">備註/省略說明</th></tr>
            </thead>
            <tbody>
                <tr><td class="${tdStyles}" colspan="5"><strong>一般揭露</strong></td></tr>
                <tr><td class="${tdStyles}" colspan="5">GRI 2：一般揭露 2021</td></tr>
                <tr><td class="${tdStyles}">2-1</td><td class="${tdStyles}">組織詳細資訊</td><td class="${tdStyles}">1.02 關於本公司</td><td class="${tdStyles}"></td><td class="${tdStyles}"></td></tr>
                 <tr><td class="${tdStyles}">2-2</td><td class="${tdStyles}">組織永續報導中包含的實體</td><td class="${tdStyles}">1.03.3 報告邊界與範疇</td><td class="${tdStyles}"></td><td class="${tdStyles}"></td></tr>
            </tbody>
        </table></div>` },
        { id: '7.02', title: '7.02 附錄二、上市公司氣候相關資訊揭露要求', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
<p class="text-gray-700 leading-relaxed mb-4">本附錄係依據金融監督管理委員會最新修正之「上市公司編製與申報永續報告書作業辦法」附表二格式編製。公司應依循此框架，揭露氣候相關資訊。</p>
<h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">1 氣候相關資訊執行情形</h4>
<div class="overflow-x-auto">
<table class="${simpleTableStyles}">
    <thead class="bg-gray-100">
        <tr>
            <th class="${thStyles}">項目</th>
            <th class="${thStyles}">執行情形</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="${tdStyles}">1. 敘明董事會與管理階層對於氣候相關風險與機會之監督及治理。</td><td class="${tdStyles}"><!-- 使用者填寫 --></td></tr>
    </tbody>
</table>
</div>` },
        { id: '7.03', title: '7.03 附錄三、產業別永續指標資訊揭露要求', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
<p class="text-gray-700 leading-relaxed mb-4">公司可按產業別參考「上市公司編製與申報永續報告書作業辦法」附表一之一至附表一之十四，揭露相符產業之永續揭露指標。以下彙整各產業別之指標要求：</p>
<h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">附表一之一 永續揭露指標 — 食品工業及餐飲收入佔其全部營業收入之比率達百分之五十以上者</h4>
<div class="overflow-x-auto"><table class="${simpleTableStyles}">
<thead class="bg-gray-100"><tr><th class="${thStyles}">編號</th><th class="${thStyles}">指標</th><th class="${thStyles}">指標種類</th><th class="${thStyles}">單位</th></tr></thead>
<tbody>
    <tr><td class="${tdStyles}">一</td><td class="${tdStyles}">為改善食品衛生、安全與品質，而針對其從業人員、作業場所、設施衛生管理及其品保制度等方面進行之評估與改進及所影響之主要產品與服務類別與百分比。</td><td class="${tdStyles}">量化、質化敘述</td><td class="${tdStyles}">比率(%)</td></tr>
</tbody>
</table></div>` },
        { id: '7.04', title: '7.04 附錄四、TCFD/SASB 內容索引表', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
<p class="text-gray-700 leading-relaxed mb-4">本索引表旨在將本公司永續報告書內容與氣候相關財務揭露(TCFD)框架之建議揭露項目進行對照，以利使用者查閱。</p>
<h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">TCFD 內容索引表</h4>
<div class="overflow-x-auto">
<table class="${simpleTableStyles}">
<thead class="bg-gray-100"><tr><th class="${thStyles}">TCFD 核心要素</th><th class="${thStyles}">建議揭露項目</th><th class="${thStyles}">對應報告書章節</th></tr></thead>
<tbody>
    <tr><td class="${tdStyles}" rowspan="2"><strong>治理 (Governance)</strong><br>揭露組織圍繞氣候相關風險與機會的治理情況。</td><td class="${tdStyles}">a) 描述董事會對氣候相關風險與機會的監督情況。</td><td class="${tdStyles}"><a href="#section-6.01" class="text-green-600 hover:underline">6.01 氣候變遷</a></td></tr>
    <tr><td class="${tdStyles}">b) 描述管理階層在評估與管理氣候相關風險與機會上的角色。</td><td class="${tdStyles}"><a href="#section-6.01" class="text-green-600 hover:underline">6.01 氣候變遷</a></td></tr>
</tbody>
</table>
</div>
<h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">SASB 內容索引表</h4>
<p class="text-gray-700 leading-relaxed">公司可按產業別參考 SASB 準則，建立對應的內容索引表。【建議於此處揭露】</p>` },
        { id: '7.05', title: '7.05 附錄五、確信機構意見書', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【若有確信相關資料建議於此揭露】</p>' },
        { id: '7.06', title: '7.06 附錄六、其他', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【自行補充其他附錄】</p>' },
    ],
};
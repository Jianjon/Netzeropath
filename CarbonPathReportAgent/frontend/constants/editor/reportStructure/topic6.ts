import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_6_STRUCTURE: ReportSection = {
    id: '6',
    title: '6、環境面',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">環境面實踐</h3><p class="text-gray-700 leading-relaxed">揭露在氣候變遷、能源、水資源、廢棄物等環境面向的實踐。</p>',
    children: [
        { id: '6.01', title: '6.01 氣候變遷', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
        <p class="text-gray-700 leading-relaxed mb-4">本公司依循氣候相關財務揭露(TCFD)框架，系統性地評估與管理氣候變遷帶來的風險與機會。我們致力於提升資訊透明度，向利害關係人展現我們在多變氣候未來下的營運韌性與具體行動計畫。</p>
        
        <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">1. 治理 (Governance)</h4>
        <p class="text-gray-700 leading-relaxed"><strong>a) 董事會對氣候相關風險與機會的監督：</strong><br>本公司董事會為氣候相關議題的最高督導單位，定期（至少每半年一次）聽取由永續發展委員會呈報的氣候風險評估、減碳策略進度與資本支出規劃。董事會負責確保氣候變遷因素已整合至公司整體業務策略與風險管理框架中。</p>
        
        <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">2. 策略 (Strategy)</h4>
        <p class="text-gray-700 leading-relaxed"><strong>a) 已鑑別的氣候相關風險與機會及其對業務的衝擊：</strong><br>本公司鑑別出短、中、長期主要的氣候相關風險與機會，並分析其對營運、策略及財務規劃的潛在影響。</p>
        <div class="overflow-x-auto">
        <table class="${simpleTableStyles} min-w-[800px]">
          <caption class="text-lg font-semibold p-2">氣候相關風險與機會鑑別</caption>
          <thead class="bg-gray-100">
            <tr>
              <th class="${thStyles}">類別</th><th class="${thStyles}">風險/機會</th><th class="${thStyles}">時間範疇</th><th class="${thStyles}">潛在財務衝擊</th><th class="${thStyles}">因應策略</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="${tdStyles}" rowspan="1"><strong>轉型風險</strong></td><td class="${tdStyles}">政策與法律：碳費徵收導致營運成本增加</td><td class="${tdStyles}">短期</td><td class="${tdStyles}">增加營運成本</td><td class="${tdStyles}">導入內部碳定價、投資節能設備</td></tr>
          </tbody>
        </table>
        </div>`, formId: 'form-6-01' },
        {
            id: '6.02',
            title: '6.02 溫室氣體管理',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">溫室氣體管理</h3><p class="text-gray-700 leading-relaxed">溫室氣體管理的策略、方法與目標，以及排放量數據。</p>',
            children: [
                { id: '6.02.1', title: '6.02.1 溫室氣體管理之策略、方法、目標', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司致力於推動溫室氣體的有效管理與減量，並制定了具體的策略與目標。<strong>2020 年</strong>進行首次碳盤查，並將此年盤查結果設定為本公司減碳基準年。同時投入經費提升能源效率、導入再生能源、以及優化生產流程，期望逐步降低溫室氣體的排放，以達到 <strong>2025 年將範疇一和範疇二的排放量較基準年減少 30%</strong>的目標。</p>
                `, formId: 'form-6-02-1'},
                { id: '6.02.2', title: '6.02.2 溫室氣體排放量', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司參照 <strong>ISO 14064-1:2018</strong> 以及<strong>溫室氣體盤查議定書（GHG Protocol）</strong>規範，根據營運控制權法確定組織邊界，並將基準年設定為 2022 年，以計算溫室氣體排放量並進行查證。2023 年，ABC 公司制定了優於金管會 2022 年啟動的「上市櫃公司永續發展路徑圖」的目標，積極加速溫室氣體盤查進程。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <caption class="text-lg font-semibold p-2">溫室氣體排放量與密集度(單位:公噸 CO2e)</caption>
                    <thead class="bg-gray-100">
                        <tr><th class="${thStyles}">年度</th><th class="${thStyles}">範疇一</th><th class="${thStyles}">範疇二</th><th class="${thStyles}">合計</th><th class="${thStyles}">排放密集度</th></tr>
                    </thead>
                    <tbody>
                        <tr><td class="${tdStyles}">2024</td><td class="${tdStyles}">4,313.06</td><td class="${tdStyles}">2,715.82</td><td class="${tdStyles}">7,028.88</td><td class="${tdStyles}">0.517</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-6-02-2'},
            ]
        },
        {
            id: '6.03',
            title: '6.03 能源管理',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">能源管理</h3><p class="text-gray-700 leading-relaxed">能源使用政策與使用情況。</p>',
            children: [
                { id: '6.03.1', title: '6.03.1 能源使用政策', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司持續致力於提升能源使用效率，通過設備升級和多種節能措施，在節約能源的同時成功增加了生產產量，有效提升了整體生產效率。公司已有 <strong>3 個</strong>生產據點獲得 <strong>ISO 50001 能源管理系統認證</strong>，並計劃在 2025 年進一步擴大 ISO 50001 的導入範圍。通過結合節能計劃，公司致力於降低生產用電量並提高產品生產效率。</p>`, 
                formId: 'form-6-03-1'},
                { id: '6.03.2', title: '6.03.2 能源使用情況', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司 2024 年整體能源耗用量較 2023 年增加了 <strong>4.63%</strong>，主要原因是市場需求擴大，導致主要產線提升運作規模。為回應市場對低碳、低能耗的需求，本公司積極引進最新節能設備，每仟噸產品能源密集度較前一年顯著降低了 <strong>9.66%</strong>，實現擴大生產的同時有效控制環境負擔。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">能源使用情況</h4>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100"><tr><th class="${thStyles}">能源項目</th><th class="${thStyles}">2024 年</th><th class="${thStyles}">2023 年</th><th class="${thStyles}">2022 年</th></tr></thead>
                    <tbody>
                        <tr><td class="${tdStyles}">汽油(公升)</td><td class="${tdStyles}">157,354</td><td class="${tdStyles}">151,670</td><td class="${tdStyles}">137,314</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-6-03-2'},
            ]
        },
        {
            id: '6.04',
            title: '6.04 水資源管理',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">水資源管理</h3><p class="text-gray-700 leading-relaxed">水資源管理或減量目標與用水情況。</p>',
            children: [
                { id: '6.04.1', title: '6.04.1 水資源管理或減量目標', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">水資源管理</h4>
                <p class="text-gray-700 leading-relaxed mb-4">在全球極端氣候的影響下，水資源日益減少，許多地區面臨旱災風險。ABC 公司使用 WRI 的水風險評估工具分析臺灣的水資源狀況，顯示目前處於<strong>低風險</strong>範圍內。</p>`, 
                formId: 'form-6-04-1'},
                { id: '6.04.2', title: '6.04.2 用水情況', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">2024 年，ABC 公司總取水量為 <strong>416,000 千立方公尺</strong>，較前一年減少 <strong>3.03%</strong>。未來將持續減少 1%的用水量，並考慮引入循環水資源利用措施，以降低水資源短缺對營運的影響。相關用水數據已經過第三方確信，確信報告請參考附錄。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <caption class="text-lg font-semibold p-2">總取水量 (單位：千立方公尺)</caption>
                    <thead class="bg-gray-100"><tr><th class="${thStyles}">取水類別</th><th class="${thStyles}">2024 年</th><th class="${thStyles}">2023 年</th><th class="${thStyles}">2022 年</th></tr></thead>
                    <tbody>
                        <tr><td class="${tdStyles}">地表水</td><td class="${tdStyles}">322,300</td><td class="${tdStyles}">354,090</td><td class="${tdStyles}">359,130</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-6-04-2'},
            ]
        },
        {
            id: '6.05',
            title: '6.05 廢棄物管理',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">廢棄物管理</h3><p class="text-gray-700 leading-relaxed">廢棄物管理或減量目標與產生情況。</p>',
            children: [
                { id: '6.05.1', title: '6.05.1 廢棄物管理或減量目標', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">廢棄物管理</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司遵循 <strong>ISO 14001 環境管理系統</strong>設置專責單位，確保從廢棄物的產生到處置皆妥善處裡，ABC 公司所產生的廢棄物主要來自辦公活動和生產過程。辦公活動產生的廢棄物對環境、社會和健康不會造成顯著影響。自公司成立以來，從未發生過廢棄物或其他有害物質嚴重洩漏的事件。</p>`, 
                formId: 'form-6-05-1'},
                { id: '6.05.2', title: '6.05.2 廢棄物產生情況', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">廢棄物產生情況</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司在 2024 年廢棄物總量為 <strong>190,210 噸</strong>，較 2023 年減少 18,378 噸，廢棄物減量幅度為 <strong>8.81%</strong>，達成年減量 1%的目標。</p>`, 
                formId: 'form-6-05-2'},
            ]
        },
        { id: '6.06', title: '6.06 其他', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【請依公司實際情形填寫】</p>', formId: 'form-6-06' },
    ],
};
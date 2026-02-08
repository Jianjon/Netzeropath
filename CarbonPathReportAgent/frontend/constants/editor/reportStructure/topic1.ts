import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_1_STRUCTURE: ReportSection = {
    id: '1',
    title: '1、報告書資訊',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">關於本報告書的整體資訊</h3><p class="text-gray-700 leading-relaxed">本章節提供關於報告書的基本資訊，包括編製依據、範疇、期間，以及公司的基本介紹。</p>',
    children: [
      { 
        id: '1.01', 
        title: '1.01 經營者的話', 
        content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
        <p class="text-gray-700 leading-relaxed mb-4"><strong>當今全球面臨著多重挑戰</strong>，包括新冠疫情對全球經濟和社會造成的衝擊、地緣政治的不穩定、氣候變遷帶來的環境壓力、以及供應鏈和貿易的不確定性。這些挑戰顯示出我們所處時代的複雜性，需要全球共同努力應對，<strong>加強環境、社會、治理（ESG）行動</strong>，推動綠色和平等的未來。</p>`, 
        formId: 'form-1-01' 
      },
      { 
        id: '1.02', 
        title: '1.02 關於本公司', 
        content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
        <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">公司簡介</h4>
        <p class="text-gray-700 leading-relaxed mb-4"><strong>ABC 公司</strong>成立於 1995 年，專注於電子產品研發與製造，提供智能設備、自動化系統及相關軟體服務。總部位於臺灣台北市，公司以技術創新和卓越品質為核心，致力於為全球客戶提供優質產品和服務。多年來，ABC 公司在市場中樹立了良好的聲譽，並持續擴展其產品線和服務範圍，以滿足不斷變化的市場需求。</p>
        <table class="${simpleTableStyles}">
            <tbody>
                <tr><th class="${thStyles}">組織名稱</th><td class="${tdStyles}">ABC 股份有限公司</td></tr>
                <tr><th class="${thStyles}">公司型態</th><td class="${tdStyles}">上市公司</td></tr>
                <tr><th class="${thStyles}">股票代號</th><td class="${tdStyles}">9999</td></tr>
                <tr><th class="${thStyles}">董事長</th><td class="${tdStyles}">王慶慶</td></tr>
                <tr><th class="${thStyles}">總經理</th><td class="${tdStyles}">何曉莉</td></tr>
                <tr><th class="${thStyles}">組織創立時間</th><td class="${tdStyles}">1995 年 3 月 21 日</td></tr>
                <tr><th class="${thStyles}">總部位置</th><td class="${tdStyles}">台北市幸福區</td></tr>
                <tr><th class="${thStyles}">產業類別</th><td class="${tdStyles}">電子科技</td></tr>
                <tr><th class="${thStyles}">主要產品及服務</th><td class="${tdStyles}">手機、平板及相關軟體服務</td></tr>
                <tr><th class="${thStyles}">實收資本額</th><td class="${tdStyles}">18 億元</td></tr>
                <tr><th class="${thStyles}">淨銷售額</th><td class="${tdStyles}">50 億元</td></tr>
                <tr><th class="${thStyles}">員工人數</th><td class="${tdStyles}">2949 人</td></tr>
                <tr><th class="${thStyles}">營運所在國家</th><td class="${tdStyles}">中華民國</td></tr>
                <tr><th class="${thStyles}">總部所在位置</th><td class="${tdStyles}">台北市幸福區永續路一段 88 號</td></tr>
            </tbody>
        </table>
        <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">價值鏈簡介</h4>
        <p class="text-gray-700 leading-relaxed mb-4">ABC 公司作為<strong>智慧型手機及平板電腦產業</strong>的領先推動者，最早應用於行動設備的生產製造流程中，包含核心零組件的設計與生產測試，並逐步拓展到整體裝置的系統整合與優化。近年來，隨著通訊技術、網路和軟硬體的迅速發展，智慧型手機及平板電腦的應用已滲透到日常生活的各個層面，ABC 公司也隨之加強對智慧裝置控制系統的開發，並進一步推動數位生活的普及化。</p>
        <p class="text-gray-700 leading-relaxed mb-4">智慧型手機及平板電腦產業具有高度的上下游聯結性，從上游的晶片、顯示屏、電池等零組件供應商，到下游的整合商及終端消費者，形成了一個完善的供應鏈網絡。ABC 公司憑藉強大的供應鏈管理能力，與上游零組件供應商及下游銷售網絡保持密切合作，確保產品的品質與市場供應的穩定性。</p>
        <p class="text-gray-700 leading-relaxed mb-4">此外，ABC 公司推動<strong>「共創」（Co-creation）</strong>的理念，通过整合<strong>人工智慧與物聯網（AIoT）</strong>技術，將其智慧型手機及平板電腦產品進一步提升至新的技術高度。公司積極布局全球市場，涵蓋北美、歐洲、中國、東北亞（日本及韓國）等主要市場，不僅致力於產品技術創新，也通過與技術夥伴及供應商的協作來擴展市場影響力。ABC 公司的價值鏈涵蓋上下游供應商、客戶及合作夥伴，具體如下：</p>
        <div class="overflow-x-auto"><table class="${simpleTableStyles}">
            <thead class="bg-gray-100">
                <tr><th class="${thStyles}">價值鏈</th><th class="${thStyles}">類型</th><th class="${thStyles}">數量</th></tr>
            </thead>
            <tbody>
                <tr><td class="${tdStyles}">供應商</td><td class="${tdStyles}">承包商</td><td class="${tdStyles}">120</td></tr>
                <tr><td class="${tdStyles}">供應商</td><td class="${tdStyles}">經銷商</td><td class="${tdStyles}">85</td></tr>
                <tr><td class="${tdStyles}">供應商</td><td class="${tdStyles}">批發商</td><td class="${tdStyles}">60</td></tr>
                <tr><td class="${tdStyles}">客戶</td><td class="${tdStyles}">公司行號</td><td class="${tdStyles}">200</td></tr>
                <tr><td class="${tdStyles}">客戶</td><td class="${tdStyles}">終端消費者</td><td class="${tdStyles}">50,000</td></tr>
                <tr><td class="${tdStyles}">其他商業關係</td><td class="${tdStyles}">合作夥伴</td><td class="${tdStyles}">50</td></tr>
            </tbody>
        </table></div>
        <p class="text-gray-700 leading-relaxed mb-4">2024 年，ABC 公司的價值鏈產生以下三大重大變化：</p>
        <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
            <li><strong>新增供應商</strong>：由於市場需求增加，新增了 20 家經銷商，以確保產品的生產和供應鏈的穩定。</li>
            <li><strong>擴展客戶群體</strong>：公司積極拓展國際市場，終端消費者數量增加了 10%，達到 50,000。</li>
            <li><strong>強化合作關係</strong>：與多家技術合作夥伴簽訂了長期合作協議，以共同研發新技術，提升產品競爭力。</li>
        </ul>
        `, 
        formId: 'form-1-02' 
      },
      {
        id: '1.03',
        title: '1.03 報告書資訊',
        content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">報告書資訊</h3><p class="text-gray-700 leading-relaxed">簡要介紹報告書的目的、範圍與遵循的框架。</p>',
        children: [
            { id: '1.03.1', title: '1.03.1 編製依據', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">本報告參考全球永續性報告倡議組織（Global Reporting Initiative, GRI）發布的 2021 版 <strong>GRI 永續報告準則</strong>（GRI Sustainability Reporting Standards, GRI Standards）；並採用永續會計準則委員會（Sustainability Accounting Standards Board, <strong>SASB</strong>）準則進行揭露。此外，本報告亦依照臺灣證券交易所<strong>「上市公司編製與申報永續報告書作業辦法」</strong>及<strong>「上市上櫃公司永續發展實務守則」</strong>進行撰寫，以具體說明本公司在企業社會責任方面的相關作為及成效，向利害關係人進行揭露。相關對照表可詳見附錄。</p>', formId: 'form-1-03-1' },
            { id: '1.03.2', title: '1.03.2 報告涵蓋期間、頻率', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed mb-2">本報告書為 <strong>ABC 股份有限公司</strong>出版第 3 本報告書，ABC 公司永續報告書每年定期出版，揭露 ABC 報告書 <strong>2024 年度（2024 年 1 月 1 日至 2024 年 12 月 31 日）</strong>財務與非財務資訊，包含管理方針、重大主題、績效表現、價值鏈管理及環境與社會相關作為，同時公布於本公司網站。</p><p class="text-gray-700 leading-relaxed mb-2"><strong>前次報告書發行時間</strong>：2024 年 07 月</p><p class="text-gray-700 leading-relaxed mb-2"><strong>本次報告書發行時間</strong>：2025 年 07 月</p><p class="text-gray-700 leading-relaxed">本報告書報導期間與合併財務報表一致，為求報告的完整性與可比較性，部分章節內容會涵蓋 2024 年 1 月 1 日以前，以及 2024 年 12 月 31 日之後的資訊，將於該章節附註說明。</p>', formId: 'form-1-03-2' },
            { id: '1.03.3', title: '1.03.3 報告邊界與範疇', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">本報告書邊界涵蓋 <strong>ABC 股份有限公司</strong>母公司本身（以下簡稱 ABC 公司），包含台北辦公大樓（以下簡稱台北總處）、桃園製造廠（以下簡稱桃園廠）、新竹物流中心（以下簡稱物流中心）、台中製造廠（以下簡稱台中廠），<strong>未涵蓋合併財報子公司</strong>。</p>', formId: 'form-1-03-3' },
            { id: '1.03.4', title: '1.03.4 資訊重編', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">有重編：</h4><div class="overflow-x-auto"><table class="${simpleTableStyles}"><thead class="bg-gray-100"><tr><th class="${thStyles}">重編資訊</th><th class="${thStyles}">重編原因</th><th class="${thStyles}">重編影響</th><th class="${thStyles}">報告章節</th></tr></thead><tbody><tr><td class="${tdStyles}">範例：2023 年取水量</td><td class="${tdStyles}">數據誤植</td><td class="${tdStyles}">取水量增加 10%</td><td class="${tdStyles}">6-04-2 用水情況</td></tr><tr><td class="${tdStyles}">範例：2023 年溫室氣體排放量</td><td class="${tdStyles}">衡量方法改變</td><td class="${tdStyles}">排放量減少 10%</td><td class="${tdStyles}">6-02-2 溫室氣體排放量</td></tr></tbody></table></div><h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">無重編：</h4><p class="text-gray-700 leading-relaxed">2023 年 ABC 公司永續報告書<strong>無資訊重編情形</strong>。</p>`, formId: 'form-1-03-4' },
            { id: '1.03.5', title: '1.03.5 外部確信/保證情形', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">未確信</h4><p class="text-gray-700 leading-relaxed">本報告書未經獨立之第三方查驗證機構確信。</p><h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">外部確信</h4><p class="text-gray-700 leading-relaxed">本報告書由獨立第三方<strong>勤業眾信聯合會計師事務所（Deloitte）</strong>依照中華民國會計研究發展基金會所發布確信準則第 3000 號「非屬歷史性財務資訊查核或核閱之確信案件」（係參考國際確信準則 ISAE 3000 Revised 訂定）進行獨立<strong>有限確信（Limited assurance）</strong>。</p><h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">外部保證</h4><p class="text-gray-700 leading-relaxed">由獨立第三方之 <strong>TW 專業驗證機構</strong>依循 <strong>GRI Standards</strong> 及 <strong>AA1000AS v3 第一類型中度保證等級</strong>進行驗證，確認符合 GRI Standards 要求，相關確信/驗證方法與結果，請參閱附錄。</p><p class="text-gray-700 leading-relaxed mt-2">本報告書經核決定稿後，由管理階層委任外部獨立之第三方查驗證機構查核，確認報告書符合 GRI 準則要求。本年度我們委託 <strong>TW 專業驗證機構</strong>依循 <strong>AA1000 v3</strong> 執行第一類型中度保證等級作業，相關保證或確信方法與結果請參閱附錄。</p>', formId: 'form-1-03-5' },
            { id: '1.03.6', title: '1.03.6 永續報告之責任單位', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">若對本報告書內容有疑義，可透過以下管道聯繫：</p><ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed"><li><strong>聯絡單位</strong>：永續發展小組</li><li><strong>聯絡窗口</strong>：王小明</li><li><strong>電話</strong>：0912-345-678</li><li><strong>電子信箱</strong>：ABC_ESG@abc.com</li><li><strong>公司 ESG 專區網站</strong>：<a href="https://www.abc.com/tw/esgIndex.html" target="_blank" class="text-green-600 hover:underline">https://www.abc.com/tw/esgIndex.html</a></li></ul>', formId: 'form-1-03-6' },
        ]
      },
      { id: '1.04', title: '1.04 其他', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【請依公司實際情形填寫】</p>', formId: 'form-1-04' },
    ],
};
import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_5_STRUCTURE: ReportSection = {
    id: '5',
    title: '5、社會面',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">社會面實踐</h3><p class="text-gray-700 leading-relaxed">揭露在人力發展、職業安全、社區參與等社會面向的實踐。</p>',
    children: [
        {
            id: '5.01',
            title: '5.01 人力發展',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">人力發展</h3><p class="text-gray-700 leading-relaxed">人權政策、人力結構、員工福利、人才培育等。</p>',
            children: [
                { id: '5.01.1', title: '5.01.1 人權政策與承諾', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">人權承諾</h4>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司深信<strong>尊重人權</strong>是企業永續發展的核心價值，為確保員工、供應商、客戶及合作夥伴尊重包含在地原住民在內社區居民的基本人權，不僅嚴格遵守營運所在地的法令規範，並支持<strong>《聯合國世界人權宣言》、《國際勞工組織工作基本原則與權利宣言》、聯合國《企業與人權指導原則》</strong>等國際人權公約，由董事會決議通過<strong>「ABC 公司人權承諾」</strong>，並每年審視政策內容及執行成效，以建立保護、尊重與補償為基礎的人權保障環境，禁止任何侵犯及違反人權的行為，確保所有人員都能獲得公平且有尊嚴的對待。</p>
                <p class="text-gray-700 leading-relaxed mb-2"><a href="#" class="text-green-600 hover:underline">ABC 公司人權承諾 網址：XXXXX</a></p>
                <p class="text-gray-700 leading-relaxed">ABC 公司規劃於 2024 年進行人權盡職調查，首次調查範疇為自身公司，<strong>2026 年前</strong>完成供應鏈人權盡職調查，並提出具體人權緩解與彌補措施。</p>`, 
                formId: 'form-5-01-1'},
                {
                    id: '5.01.2',
                    title: '5.01.2 人力組成',
                    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">人力組成</h3><p class="text-gray-700 leading-relaxed">此為父節點，內容請參考子節點。</p>',
                    children: [
                        { id: '5.01.2.1', title: '5.01.2.1 員工結構', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                        <p class="text-gray-700 leading-relaxed mb-4">ABC 公司致力於營造共融共好的的企業精神，為全體員工打造多元包容的職場環境。以台灣為主要營運據點，聘僱近 <strong>100%</strong>的台灣籍在地員工。至 2024 年底，ABC 公司共有 <strong>2949 名</strong>正職員工及 <strong>316 名</strong>契約人員。</p>
                        <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                            <caption class="text-lg font-semibold p-2">全球人力分佈</caption>
                            <thead class="bg-gray-100">
                                <tr>
                                    <th class="${thStyles}" rowspan="2">地區</th>
                                    <th class="${thStyles}" rowspan="2">性別</th>
                                    <th class="${thStyles}" rowspan="2">不定期契約</th>
                                    <th class="${thStyles}" colspan="2">定期契約</th>
                                    <th class="${thStyles}" rowspan="2">總計</th>
                                </tr>
                                <tr>
                                    <th class="${thStyles}">約聘員工</th>
                                    <th class="${thStyles}">外籍移工</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td class="${tdStyles}" rowspan="2">臺灣</td><td class="${tdStyles}">女</td><td class="${tdStyles}">155</td><td class="${tdStyles}">10</td><td class="${tdStyles}">5</td><td class="${tdStyles}" rowspan="2">340</td></tr>
                                <tr><td class="${tdStyles}">男</td><td class="${tdStyles}">150</td><td class="${tdStyles}">15</td><td class="${tdStyles}">5</td></tr>
                            </tbody>
                        </table></div>`, formId: 'form-5-01-2-1'},
                        { id: '5.01.2.2', title: '5.01.2.2 非員工結構', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                        <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">ABC 公司全球非員工工作者分布</h4>
                        <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                            <thead class="bg-gray-100">
                                <tr>
                                    <th class="${thStyles}" rowspan="2">項目</th><th class="${thStyles}" rowspan="2">分類</th><th class="${thStyles}" colspan="3">協力人員</th><th class="${thStyles}" colspan="3">派遣人員</th>
                                </tr>
                                <tr>
                                    <th class="${thStyles}">2024 年度</th><th class="${thStyles}">2023 年度</th><th class="${thStyles}">2022 年度</th>
                                    <th class="${thStyles}">2024 年度</th><th class="${thStyles}">2023 年度</th><th class="${thStyles}">2022 年度</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td class="${tdStyles}" colspan="2"><strong>非員工總數</strong></td><td class="${tdStyles}">8892</td><td class="${tdStyles}">9411</td><td class="${tdStyles}">6629</td><td class="${tdStyles}">29</td><td class="${tdStyles}">39</td><td class="${tdStyles}">32</td></tr>
                            </tbody>
                        </table></div>`, formId: 'form-5-01-2-2'},
                    ]
                },
                { id: '5.01.3', title: '5.01.3 員工多元包容及平等', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">員工多元包容</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司尊重少數族群與差異化需求，2024 年共進用身障員工 <strong>49 人</strong>，占全體員工的<strong>1.6%</strong>；並提供 <strong>255 名</strong>原住民員工<strong>「祭儀假」</strong>，鼓勵員工體現多元文化。在業務人員的招募方面，ABC 公司注重多元性並迎合高齡化趨勢，鼓勵二度就業婦女及退休族群加入，同時提供專業技術培訓及彈性的工時。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">新進與離職員工資訊</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司職員流動情形，2024 年總人數延續過往 3 年趨勢穩定持續增長。員工新進率為 <strong>22.58%</strong>（月平均為 1.88%），員工離職率則為 <strong>19.71%</strong>（月平均為 1.64%）；與過去 2 年水平無明顯差異。</p>`, 
                formId: 'form-5-01-3'},
                { id: '5.01.4', title: '5.01.4 員工權益及福利', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司相信員工是企業永續經營的核心關鍵，貫徹「專業、合作、創新、卓越」的經營理念，致力於構建一個安居樂業、人才卓越、多元包容、安全健康的工作環境。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">福利項目</h4>
                <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
                    <li><strong>人壽保險</strong>: 定期壽險、意外險、職業災害險</li>
                    <li><strong>健康保險</strong>: 勞工保險、全民健康保險</li>
                </ul>`, 
                formId: 'form-5-01-4'},
                { id: '5.01.5', title: '5.01.5 團體協約', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司尊重工會集會結社的自由，鼓勵員工成立工會組織。工會代表由員工選出，代表員工與公司管理層溝通，收集信息、召開例會、討論應對方案，並主導策劃各項工會活動，如團體旅遊和員工關懷等，藉此維護員工權益，並促進穩定的良性勞資關係。此外，ABC 公司為員工提供多元且暢通的溝通平台，確保員工的意見能夠充分表達。</p>
                <p class="text-gray-700 leading-relaxed">ABC 公司勞資代表於 2019 年 6 月 27 日首次簽訂團體協約，涵蓋員工比例超過<strong>99.6%</strong>，保障範圍包含 ABC 公司旗下所有營運據點及子公司加入工會之會員。未受團體協約涵蓋之員工，仍依公司政策，遵守一致性的勞動條件與契約規範，並不因團體協約是否涵蓋而受影響。</p>`, 
                formId: 'form-5-01-5'},
                { id: '5.01.6', title: '5.01.6 人才培育與發展', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司提供員工職涯成長所需培訓，2024 年主管層級每人平均受訓時數為 <strong>49 小時</strong>，較去年增加 9 小時；非主管部分，每人平均受訓時數為 <strong>27 小時</strong>，較前一年持平。ABC 公司期盼由主管們營造鼓勵學習精進的工作氛圍，同時鼓勵所帶領的同仁受訓與教育，以提升公司整體學習氛圍，共同向上。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <caption class="text-lg font-semibold p-2">員工教育訓練平均時數（小時）</caption>
                    <thead class="bg-gray-100">
                        <tr><th class="${thStyles}">年份</th><th class="${thStyles}">性別</th><th class="${thStyles}">主管</th><th class="${thStyles}">非主管</th><th class="${thStyles}">合計</th></tr>
                    </thead>
                    <tbody>
                        <tr><td class="${tdStyles}" rowspan="3">2024 年</td><td class="${tdStyles}">女</td><td class="${tdStyles}">46</td><td class="${tdStyles}">30</td><td class="${tdStyles}">37</td></tr>
                        <tr><td class="${tdStyles}">男</td><td class="${tdStyles}">51</td><td class="${tdStyles}">33</td><td class="${tdStyles}">47</td></tr>
                        <tr><td class="${tdStyles}"><strong>合計</strong></td><td class="${tdStyles}"><strong>49</strong></td><td class="${tdStyles}"><strong>27</strong></td><td class="${tdStyles}"><strong>36</strong></td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-5-01-6'},
            ]
        },
        {
            id: '5.02',
            title: '5.02 職業安全及衛生',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">職業安全及衛生</h3><p class="text-gray-700 leading-relaxed">職業安全衛生政策與管理系統。</p>',
            children: [
                { id: '5.02.1', title: '5.02.1 職業安全及衛生政策', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司在勞動契約與安全衛生工作守則中，明確規範了員工的安全、衛生及健康等權益與義務，並設定了 2022 年的健康與安全目標：整合全球範圍內的 <strong>ISO 45001</strong>驗證，實現集團式驗證，並確保對職業安全衛生風險進行全面的評估與管理。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">職業安全衛生管理系統</h4>
                <p class="text-gray-700 leading-relaxed mb-2">為保障員工的工作安全，ABC 公司不僅制定了<strong>「職業安全衛生管理政策」</strong>，更由各營運據點最高主管設立 <strong>EHS（環境、健康與安全）組織</strong>。各營運據點的職業安全衛生人員依照 ISO 45001 或同等級的國際標準進行管理。根據 2024 年度生產據點數據，管理系統涵蓋所有營運據點之員工，涵蓋率為 <strong>100%</strong>。</p>`, 
                formId: 'form-5-02-1'},
                { id: '5.02.2', title: '5.02.2 職業傷害', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">職業傷害及職業病情形</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司對所有廠區的職業災害數據進行定期統計。2024 年度的總工時為 <strong>539,488小時</strong>，期間未發生導致死亡的職業傷害事件，僅發生了 <strong>3 起</strong>職業傷害事故，主要原因為員工被夾捲、撞擊或壓傷。此外，因機械設備引發的職業安全事件未有重大處罰記錄。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100">
                        <tr>
                            <th class="${thStyles}" rowspan="2">年份</th><th class="${thStyles}" rowspan="2">工作總時數</th><th class="${thStyles}" colspan="3">職災</th><th class="${thStyles}">可記錄之職業傷害比率</th>
                        </tr>
                        <tr>
                            <th class="${thStyles}">嚴重的職業傷害人數</th><th class="${thStyles}">死亡人數</th><th class="${thStyles}">可記錄職業傷害數</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td class="${tdStyles}">2024</td><td class="${tdStyles}">539,488</td><td class="${tdStyles}">1</td><td class="${tdStyles}">0</td><td class="${tdStyles}">3</td><td class="${tdStyles}">5.561</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-5-02-2'},
            ]
        },
        {
            id: '5.03',
            title: '5.03 社會參與',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">社會參與</h3><p class="text-gray-700 leading-relaxed">基礎設施投資與當地社區發展。</p>',
            children: [
                { id: '5.03.1', title: '5.03.1 對基礎設施的投資與支援服務', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">社會共融共好</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司以具體目標和行動積極回應<strong>「聯合國永續發展目標」（SDGs）</strong>及行政院國家永續發展委員會制定的<strong>「臺灣永續發展目標」</strong>。透過鑑別、排序、選擇適合的目標並展開行動，ABC 從企業策略和本業營運等多個層面出發，鑑別出與其業務最具相關性的兩項指標<strong>「SDG 4 優質教育」</strong>及<strong>「SDG 3 健康與福祉」</strong>，支持國家永續發展，積極實踐企業社會責任。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <caption class="text-lg font-semibold p-2">經費投入形式</caption>
                    <thead class="bg-gray-100"><tr><th class="${thStyles}"></th><th class="${thStyles}">總額（佰萬元）</th><th class="${thStyles}">占比</th></tr></thead>
                    <tbody>
                        <tr><td class="${tdStyles}">現金捐助</td><td class="${tdStyles}">139.6</td><td class="${tdStyles}">35.9%</td></tr>
                        <tr><td class="${tdStyles}"><strong>總計</strong></td><td class="${tdStyles}"><strong>388.6</strong></td><td class="${tdStyles}"></td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-5-03-1'},
                { id: '5.03.2', title: '5.03.2 當地社區', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">負面衝擊之社區溝通與社會回饋活動</h4>
                <p class="text-gray-700 leading-relaxed mb-4">ABC 公司致力於與社區共榮共好。在新廠設立或擴建前，公司會進行周邊環境及設施影響評估，開工後持續進行安全監測，確保營運對周邊環境影響降至最低。2024年，公司因新廠建設造成鄰損事件 <strong>3 件</strong>，其中 <strong>2 件</strong>已結案，<strong>1 件</strong>正在處理中。</p>`, 
                formId: 'form-5-03-2'},
            ]
        },
        { id: '5.04', title: '5.04 其他', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【請依公司實際情形填寫】</p>', formId: 'form-5-04' },
    ],
};
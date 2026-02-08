import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_3_STRUCTURE: ReportSection = {
    id: '3',
    title: '3、利害關係人與重大主題',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">利害關係人與重大主題</h3><p class="text-gray-700 leading-relaxed">描述如何鑑別利害關係人、決定重大主題與管理方針。</p>',
    children: [
        { 
            id: '3.01', 
            title: '3.01 利害關係人議合', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">鑑別利害關係人</h4>
            <p class="text-gray-700 leading-relaxed mb-2"><strong>ABC 公司</strong>參考 <strong>AA1000 SES 利害關係人議合標準(2015)</strong>（Stakeholder Engagement Standard, AA1000 SES 2015）」的依賴程度(Dependency)、責任度(Responsibility)、急迫性(Tension)、影響力(Influence)及多元觀點(Diverse Perspectives)等五大原則，判斷對本公司具有影響性及受本公司影響的團體或組織。經鑑別與本公司直接相關的利害關係人分別為<strong>員工、股東/投資人、主管機關、社區鄰里、供應商、客戶</strong>。</p>
            <p class="text-gray-700 leading-relaxed mb-4">為了瞭解及回應利害關係人關注的事項，我們提供不同的溝通管道與利害關係人溝通與議合，讓利害關係人能夠隨時提出意見，以瞭解不同利害關係人所關心的永續議題並給予回應。2024 年各利害關係人溝通機制及關注議題彙整如下表。</p>
            <div class="overflow-x-auto">
            <table class="${simpleTableStyles} min-w-[800px]">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="${thStyles}">利害關係人</th>
                        <th class="${thStyles}">關係說明</th>
                        <th class="${thStyles}">溝通管道</th>
                        <th class="${thStyles}">溝通頻率</th>
                        <th class="${thStyles}">主要關注議題</th>
                        <th class="${thStyles}">負責單位</th>
                        <th class="${thStyles}">溝通結果</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="${tdStyles}"><strong>員工</strong></td>
                        <td class="${tdStyles}">公司運營重要資產</td>
                        <td class="${tdStyles}">員工大會、內部MAIL、敬業調查、電子公佈欄</td>
                        <td class="${tdStyles}">每季</td>
                        <td class="${tdStyles}">職業安全衛生、薪資報酬、人力資源發展</td>
                        <td class="${tdStyles}">人力資源部門</td>
                        <td class="${tdStyles}">各工會辦會議、平均教育訓練時數達 46 小時、0 起重大職業災害</td>
                    </tr>
                    <tr>
                        <td class="${tdStyles}"><strong>股東/投資人</strong></td>
                        <td class="${tdStyles}">資金提供者</td>
                        <td class="${tdStyles}">股東會及法說會、投資人專區網站</td>
                        <td class="${tdStyles}">每季</td>
                        <td class="${tdStyles}">財務表現、公司治理、永續發展</td>
                        <td class="${tdStyles}">投資人關係部門</td>
                        <td class="${tdStyles}">12 場法人說明會、舉辦股東會</td>
                    </tr>
                    <tr>
                        <td class="${tdStyles}"><strong>主管機關</strong></td>
                        <td class="${tdStyles}">法規遵循</td>
                        <td class="${tdStyles}">申報資料、法規說明會</td>
                        <td class="${tdStyles}">按照需求</td>
                        <td class="${tdStyles}">合規要求、法規變動</td>
                        <td class="${tdStyles}">法務部門</td>
                        <td class="${tdStyles}">發布中英文重大訊息、定期申報環安衛資料</td>
                    </tr>
                     <tr>
                        <td class="${tdStyles}"><strong>客戶</strong></td>
                        <td class="${tdStyles}">產品/服務使用者</td>
                        <td class="${tdStyles}">客戶滿意度調查、定期拜訪</td>
                        <td class="${tdStyles}">每月</td>
                        <td class="${tdStyles}">產品品質、服務體驗</td>
                        <td class="${tdStyles}">客戶服務部</td>
                        <td class="${tdStyles}">客戶滿意度 98%、全年無品質重大疑慮事件</td>
                    </tr>
                    <tr>
                        <td class="${tdStyles}"><strong>供應商</strong></td>
                        <td class="${tdStyles}">供應鏈合作夥伴</td>
                        <td class="${tdStyles}">供應商大會、供應商評鑑</td>
                        <td class="${tdStyles}">每月</td>
                        <td class="${tdStyles}">合作條款、供應鏈管理</td>
                        <td class="${tdStyles}">採購部</td>
                        <td class="${tdStyles}">實地審查 42 間、舉辦 1 場供應商大會</td>
                    </tr>
                    <tr>
                        <td class="${tdStyles}"><strong>社區鄰里</strong></td>
                        <td class="${tdStyles}">周邊社區</td>
                        <td class="${tdStyles}">社群媒體、定期訪視</td>
                        <td class="${tdStyles}">每半年</td>
                        <td class="${tdStyles}">環境影響、社區貢獻</td>
                        <td class="${tdStyles}">公共關係部、基金會</td>
                        <td class="${tdStyles}">社會投入總金額 4690 萬元</td>
                    </tr>
                </tbody>
            </table>
            </div>`, 
            formId: 'form-3-01' 
        },
        { 
            id: '3.02', 
            title: '3.02 決定重大主題的流程', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">重大性主題評估</h4>
            <p class="text-gray-700 leading-relaxed mb-4">本公司參考 <strong>AA1000 當責性四大原則</strong>：重大性、包容性、回應性及衝擊性，並依循 <strong>GRI3：重大主題 2021</strong>，進一步評估重大主題在經濟、環境、人權等方面衝擊的顯著性，執行步驟如下：</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>一、 了解組織脈絡</strong></h5>
            <p class="text-gray-700 leading-relaxed">ABC 公司考量企業的營運要項、營運重點資源、企業持續營運要點，供應鏈及價值鏈的各個環節，同時關注國際永續趨勢以及國外投資評比機構對產業之關注議題，最終彙整出涵蓋 <strong>8 個治理面向</strong>、<strong>6 個社會面向</strong>及 <strong>5 個環境面向</strong>共 <strong>19 項</strong>永續議題。</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>二、 鑑別衝擊並評估顯著性</strong></h5>
            <p class="text-gray-700 leading-relaxed mb-2">根據前項步驟識別出之永續議題清單，ABC 公司進一步對各永續議題評估實際與潛在之正面及負面衝擊</p>
            <ul class="list-none space-y-2 my-2 text-gray-700 leading-relaxed">
                <li><strong class="text-green-700">■ 實際或潛在的正面衝擊</strong>可能發生於企業對該永續議題有相關管理政策並落實而產生良好或顯著績效時，為永續發展在經濟、環境、社會所產生之正面影響</li>
                <li><strong class="text-red-700">■ 實際或潛在的負面衝擊</strong>可能發生於企業對該永續議題未執行或執行未盡良善管理時，企業整體營運對外部經濟、環境、社會所產生之負面影響</li>
            </ul>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>三、 排定衝擊優先順序</strong></h5>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司針對利害關係人發送問卷並經統計及整合內外部結果，將正面及負面衝擊發生可能性及衝擊程度進行統計，分別計算平均數（註）並排序，有效評估各議題對公司營運的重要性。</p>
            <p class="text-sm text-gray-500 mb-4">（註）發生可能性平均分數＝所有有效問卷發生可能性總分／有效回收問卷數；衝擊程度平均分數＝所有有效問卷的衝擊程度總分／有效回收問卷數。</p>
            <div class="overflow-x-auto">
            <table class="${simpleTableStyles}">
              <caption class="text-lg font-semibold p-2">正面衝擊評估結果</caption>
              <thead class="bg-gray-100"><tr><th class="${thStyles}">永續議題</th><th class="${thStyles}">發生可能性</th><th class="${thStyles}">衝擊程度</th><th class="${thStyles}">平均分數</th></tr></thead>
              <tbody>
                <tr><td class="${tdStyles}">誠信治理</td><td class="${tdStyles}">4.11</td><td class="${tdStyles}">3.55</td><td class="${tdStyles}">3.83</td></tr>
                <tr><td class="${tdStyles}">經營績效</td><td class="${tdStyles}">3.89</td><td class="${tdStyles}">3.46</td><td class="${tdStyles}">3.68</td></tr>
                <tr><td class="${tdStyles}">風險管理</td><td class="${tdStyles}">3.90</td><td class="${tdStyles}">3.88</td><td class="${tdStyles}">3.89</td></tr>
              </tbody>
            </table>
            </div>
            <div class="overflow-x-auto">
            <table class="${simpleTableStyles}">
              <caption class="text-lg font-semibold p-2">負面衝擊評估結果</caption>
              <thead class="bg-gray-100"><tr><th class="${thStyles}">永續議題</th><th class="${thStyles}">發生可能性</th><th class="${thStyles}">衝擊程度</th><th class="${thStyles}">平均分數</th></tr></thead>
              <tbody>
                <tr><td class="${tdStyles}">誠信治理</td><td class="${tdStyles}">2.30</td><td class="${tdStyles}">4.51</td><td class="${tdStyles}">3.41</td></tr>
                <tr><td class="${tdStyles}">經營績效</td><td class="${tdStyles}">3.12</td><td class="${tdStyles}">3.33</td><td class="${tdStyles}">3.23</td></tr>
              </tbody>
            </table>
            </div>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>四、 確定重大主題</strong></h5>
            <p class="text-gray-700 leading-relaxed">ABC 公司根據分析方法的流程，整併永續議題衝擊的顯著程度以及利害關係人關注度，歸納出 ABC 公司共 <strong>10 項</strong>重大主題，包括治理面向的誠信治理、產品創新及研發、產品品質與安全及供應鏈管理；環境面向的溫室氣體管理及減碳、能源管理及循環經濟，已及社會面向的職場健康安全、人才培育及人權保護。ABC 公司將針對重大主題擬定相對應的政策及目標，並規劃實際行動時所應對的方案。</p>
            `, 
            formId: 'form-3-02' 
        },
        { 
            id: '3.03', 
            title: '3.03 重大主題列表', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">重大主題列表</h4>
            <p class="text-gray-700 leading-relaxed mb-4">彙整衝擊指數與利害關係人關注議題，以雙重重大性原則挑選出 <strong>10 項</strong>重大主題，包含：</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
                <li>誠信治理</li>
                <li>產品創新及研發</li>
                <li>產品品質與安全</li>
                <li>供應鏈管理</li>
                <li>能源管理</li>
                <li>溫室氣體管理及減碳</li>
                <li>循環經濟</li>
                <li>職場健康安全</li>
                <li>人才培育</li>
                <li>人權保護</li>
            </ul>
            <p class="mt-4 text-gray-700 leading-relaxed">ABC 公司 2024 年重大主題與前一年相比新增<strong>供應鏈管理</strong>及<strong>人權保護</strong>。除了外部利害關係人關注度提升外，產業及工會在此兩項議題也提升關注，而衝擊評估結果恰好反映出國內外的重視，因此由原本 8 項重大主題，調整為 10 項重大主題。</p>`, 
            formId: 'form-3-03' 
        },
        { 
            id: '3.04', 
            title: '3.04 重大主題之管理', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <p class="text-gray-700 leading-relaxed mb-4">本公司依照各項重大議題的衝擊性質，制定對應的政策與管理行動，由專責單位負責追縱政策與策略執行之有效性，並訂定指標目標，定期檢視目標達成率。以下按照各重大議題，分別說明其管理措施。</p>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700"> 職業安全衛生</h4>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                <tbody>
                    <tr>
                        <th class="${thStyles} w-1/4 align-top"><strong>衝擊說明</strong></th>
                        <td class="${tdStyles} text-gray-700 leading-relaxed">制定完整的職業安全管理措施，可以降低職災發生率與職安風險，保障工作者的職業健康與安全。</td>
                    </tr>
                    <tr>
                        <th class="${thStyles} align-top"><strong>政策或承諾</strong></th>
                        <td class="${tdStyles}">
                            <table class="w-full">
                                <thead><tr><th class="p-2 text-left font-semibold">政策名稱</th><th class="p-2 text-left font-semibold">核准層級</th><th class="p-2 text-left font-semibold">規範對象</th></tr></thead>
                                <tbody class="text-gray-700">
                                    <tr><td class="p-2">職業安全衛生政策</td><td class="p-2">執行長</td><td class="p-2">員工</td></tr>
                                    <tr><td class="p-2">承攬商安全衛生管理作業指導書</td><td class="p-2">執行長</td><td class="p-2">承攬商</td></tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <th class="${thStyles} align-top"><strong>管理行動</strong></th>
                        <td class="${tdStyles} text-gray-700 leading-relaxed">
                            <ol class="list-decimal list-inside">
                                <li>建立 ISO 45001 職業安全衛生管理系統。</li>
                                <li>制定職業安全衛生管理方針，並透過宣導或開辦課程佈達相關管理措施。</li>
                                <li>承攬商到廠前須完成教育訓練，並且按照管理指導書完成作業。</li>
                            </ol>
                        </td>
                    </tr>
                    <tr>
                        <th class="${thStyles} align-top"><strong>追蹤行動有效流程</strong></th>
                        <td class="${tdStyles} text-gray-700 leading-relaxed">
                             <ol class="list-decimal list-inside">
                                <li>定期辦理 ISO 45001 第三方查證。</li>
                                <li>每季召開安全衛生委員會，檢討安全衛生管理成效。</li>
                                <li>不定期稽核承攬商作業，若有缺失須追蹤改善結果。</li>
                            </ol>
                        </td>
                    </tr>
                     <tr>
                        <th class="${thStyles} align-top"><strong>指標目標</strong></th>
                        <td class="${tdStyles} text-gray-700 leading-relaxed">
                             <ul class="list-disc list-inside">
                                <li><strong>短期目標：</strong>可記錄事故率低於產業 3 年平均值。</li>
                                <li><strong>中期目標：</strong>可記錄事故率低於產業 3 年平均值 1/2 以下。</li>
                                <li><strong>長期目標：</strong>可記錄事故率低於產業 3 年平均值 1/3 以下。</li>
                            </ul>
                        </td>
                    </tr>
                </tbody>
            </table></div>`, 
            formId: 'form-3-04' 
        },
    ],
};
import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_4_STRUCTURE: ReportSection = {
    id: '4',
    title: '4、治理面',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">治理面實踐</h3><p class="text-gray-700 leading-relaxed">揭露在經濟績效、稅務、誠信經營、風險管理、資訊安全、產品責任、供應鏈管理等治理面向的實踐。</p>',
    children: [
        { 
            id: '4.01', 
            title: '4.01 經濟績效', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">營收表現</h4>
            <p class="text-gray-700 leading-relaxed mb-4">2024 年，ABC 公司總營收為 <strong>50 億元</strong>，較 2023 年成長 <strong>5.2%</strong>，全年稅後淨利為 <strong>12 億</strong>，每股盈餘為 <strong>2.23 元</strong>。其它財務績效說明與分析，可詳閱本公司合併財報。</p>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                <caption class="text-lg font-semibold p-2">2024 年 ABC 公司財務表現</caption>
                <tbody>
                    <tr><th class="${thStyles}">資產總額</th><td class="${tdStyles}">10,000,000,000</td></tr>
                    <tr><th class="${thStyles}">債務比例</th><td class="${tdStyles}">40%</td></tr>
                    <tr><th class="${thStyles}">權益比例</th><td class="${tdStyles}">60%</td></tr>
                </tbody>
            </table></div>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                 <caption class="text-lg font-semibold p-2">直接經濟價值</caption>
                <tbody>
                    <tr><th class="${thStyles}" colspan="2"><strong>產生的直接經濟價值</strong></th></tr>
                    <tr><th class="${thStyles}">營業收入</th><td class="${tdStyles}">5,000,000,000</td></tr>
                    <tr><th class="${thStyles}" colspan="2"><strong>分配的經濟價值</strong></th></tr>
                    <tr><th class="${thStyles}">營業成本</th><td class="${tdStyles}">2,500,000,000</td></tr>
                    <tr><th class="${thStyles}">員工薪資福利</th><td class="${tdStyles}">1,200,000,000</td></tr>
                    <tr><th class="${thStyles}">支付出資人款項</th><td class="${tdStyles}">500,000,000</td></tr>
                    <tr><th class="${thStyles}">支付政府的款項</th><td class="${tdStyles}">200,000,000</td></tr>
                    <tr><th class="${thStyles}">社會投資</th><td class="${tdStyles}">100,000,000</td></tr>
                    <tr><th class="${thStyles}"><strong>留存的經濟價值</strong></th><td class="${tdStyles}">500,000,000</td></tr>
                </tbody>
            </table></div>
            <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">員工退休金制度</h4>
            <p class="text-gray-700 leading-relaxed mb-2">本公司遵循各地相關退休法規，致力於保障員工的退休權益，確保員工退休後能夠享有穩定的生活保障。針對員工的退休或終止勞雇關係，公司依法協助過渡，並針對資深主管設有回聘顧問制度，以減少員工在退休後的生活衝擊。</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600">確定提撥計畫</h5>
            <p class="text-gray-700 leading-relaxed">臺灣地區員工所適用<strong>「勞工退休金條例」</strong>之退休金制度，屬於政府管理之確定提撥退休計畫，雇主依法提撥員工每月薪資的 <strong>6%</strong>至勞工保險局個人專戶，作為退休基金使用。2022 及 2023 年度依照確定提撥計畫中明定此制度應提撥之金額已分別於合併綜合損益表認列，費用為新臺幣 <strong>199,271 仟元</strong>及 <strong>202,359 仟元</strong>。</p>
            <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">財務補助</h4>
            <p class="text-gray-700 leading-relaxed">2024 年，ABC 公司共獲得來自政府的財務援助 <strong>1 億元</strong>，主要用於低碳產品研發創新，以及永續發展相關舉措。</p>`, 
            formId: 'form-4-01' 
        },
        { 
            id: '4.02', 
            title: '4.02 稅務', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">1. 稅務方針</h4>
            <p class="text-gray-700 leading-relaxed">ABC 公司承諾不利用租稅天堂及低稅負區進行規避稅負，拒絕透過特殊架構或非常規交易進行稅務移轉利潤。公司遵循法律規範及立法精神來處理所有稅務事務，並特別制定了<strong>《稅務治理及移轉訂價政策》</strong>作為遵循的準則。</p>
            <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">2. 稅務治理、管控與風險管理</h4>
            <p class="text-gray-700 leading-relaxed">ABC 公司擁有健全的稅務治理制度，由<strong>董事會</strong>擔任稅務事務之最高治理單位，每半年檢視海內外各營運據點的稅務遵循狀況與稅法新訊，以充分掌握風險及全球稅務趨勢。同時，為因應國際趨勢，我們制定了<strong>「稅務治理政策」</strong>，以管理稅務政策及相關事務，政策內容可參閱官網的重要公司規章。我們的稅務風險管理流程包括定期的風險辨識、評估與監控，並由內部稽核單位進行獨立查核，確保稅務作業的合規性與有效性。</p>
            <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">3. 利害關係人稅務議題之溝通與管理</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司積極透過多方管道與利害關係人進行交流，並響應國際稅務倡議，以實際行動支持稅制改革，致力於共同建立公平且良善的稅務環境。</p>
            <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
              <li><strong>政府機關</strong>：ABC 公司於 2024 年積極參與立法會舉辦的稅法公聽會，掌握稅務機關修法的最新動態。在面對稅務法令適用有灰色地帶時，公司主動徵詢稅捐稽徵機關的專業意見，確保稅務合規及透明度，以降低稅務風險並維護公司的誠信形象。</li>
              <li><strong>投資人</strong>：ABC 公司的獨立董事具備會計及稅務專長，並每半年經由董事會檢視稅務治理的成果。此外，公司亦透過官網向投資人公開揭露有效稅率變動的原因及相關稅務資訊，確保資訊透明，持續強化與投資人的信任與溝通。</li>
              <li><strong>產業公協會</strong>：本公司積極參與所屬產業公協會的稅務委員會，與同業交流最佳實務，共同研討產業面臨的稅務挑戰，並向主管機關提出具建設性的政策建言，促進產業的健全發展。</li>
            </ul>
            <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">4. 年度稅務繳納狀況</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司 2024 年全球各稅務管轄區稅前淨利、所得稅繳納等資訊（單位新台幣佰萬元）</p>
            <div class="overflow-x-auto">
            <table class="${simpleTableStyles} min-w-[800px]">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="${thStyles}">國別</th><th class="${thStyles}">營業收入</th><th class="${thStyles}">稅前淨利</th><th class="${thStyles}">所得稅費用</th><th class="${thStyles}">有效稅率</th><th class="${thStyles}">當期支付所得稅</th><th class="${thStyles}">當期支付所得稅有效稅率</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td class="${tdStyles}">臺灣</td><td class="${tdStyles}">2,500</td><td class="${tdStyles}">800</td><td class="${tdStyles}">168</td><td class="${tdStyles}">21%</td><td class="${tdStyles}">18.4</td><td class="${tdStyles}">23%</td></tr>
                </tbody>
            </table>
            </div>
            `, 
            formId: 'form-4-02' 
        },
        {
            id: '4.03',
            title: '4.03 誠信經營',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">誠信經營</h3><p class="text-gray-700 leading-relaxed">說明誠信經營相關政策與實踐。</p>',
            children: [
                { id: '4.03.1', title: '4.03.1 誠信經營理念、政策、行為規範', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">誠信經營</h4>
                <p class="text-gray-700 leading-relaxed mb-2">本公司參考<strong>「上市上櫃公司訂定道德行為準則參考範例」</strong>制訂公司誠信經營的政策規範，針對特定風險訂定相關預防措施及事後補救制度，並設有獨立監督單位，跟進事件後續處理狀況，以確保本公司能達成誠信經營標準的要求及目標。本公司制定的誠信經營守則由董事會核准後實施。</p>
                <p class="text-gray-700 leading-relaxed mb-4">為讓員工、供應商等利害關係人瞭解本公司之誠信經營政策，本公司實施一系列措施及管理機制，包括要求相關利害關係人簽署文件，並利用電子郵件、電子報、溝通會等管道與舉辦教育訓練宣導誠信經營守則，且針對供應商做盡職調查，以審查及篩選符合誠信經營標準的合作夥伴。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100"><tr><th class="${thStyles}">身分</th><th class="${thStyles}">時間點</th><th class="${thStyles}">須簽署文件</th><th class="${thStyles}">簽署比例</th></tr></thead>
                    <tbody>
                        <tr><td class="${tdStyles}">新進員工</td><td class="${tdStyles}">入職時</td><td class="${tdStyles}">利益衝突申報、從業人員行為準則聲明暨承諾書、履行保密義務</td><td class="${tdStyles}">100%</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-4-03-1' },
                { id: '4.03.2', title: '4.03.2 反貪腐機制', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">貪腐風險評估</h4>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司定期進行貪腐風險評估，2024 年營運據點 <strong>100%</strong>執行貪腐相關風險評估，並識別出兩項具重大貪腐風險項目，分別為：</p>
                <ol class="list-decimal list-inside space-y-1 text-gray-700 leading-relaxed">
                  <li><strong>財務單位</strong>：員工可能利用職務之便，通過偽造發票、虛假報銷或未經授權的資金轉移進行貪污。</li>
                  <li><strong>採購單位</strong>：採購部門與外部供應商和承攬商有頻繁的交易，且部分採購決策缺乏透明度，容易受到供應商賄賂的影響。</li>
                </ol>
                <p class="text-gray-700 leading-relaxed mt-2">為了應對這些風險，本公司決定加強內部控制措施，包括實施嚴格的審計程序、提高透明度、加強員工培訓和設立內部舉報機制，以防範和減少貪腐行為的發生。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">反貪腐教育訓練</h4>
                <p class="text-gray-700 leading-relaxed mb-2">本公司定期透過公開承諾、資訊宣達及教育訓練等方式，深化誠信經營之理念，宣導對象包含董事會成員、全體員工、供應商及承攬商，形塑誠信經營之企業文化。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100"><tr><th class="${thStyles}">誠信經營教育訓練主題</th><th class="${thStyles}">完訓人次</th><th class="${thStyles}">訓練時數</th></tr></thead>
                    <tbody>
                        <tr><td class="${tdStyles}">誠信經營相關政策宣導</td><td class="${tdStyles}">3,019</td><td class="${tdStyles}">1,717</td></tr>
                        <tr><td class="${tdStyles}"><strong>加總</strong></td><td class="${tdStyles}"><strong>3,192</strong></td><td class="${tdStyles}"><strong>2,100</strong></td></tr>
                    </tbody>
                </table></div>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">貪腐事件處理</h4>
                <p class="text-gray-700 leading-relaxed">2024 年發生 <strong>1 件</strong>員工貪腐案件。一名財務經理利用職務之便，通過偽造發票和虛假報銷的手段，將公司資金轉移到個人帳戶。該經理在幾個月內多次進行此類操作，企圖非法獲取公司資金。在財務部門和內部審計部門的協力下，相關資金得以及時追回，未對公司造成重大經濟損失。涉案員工根據公司人事規定被立即免職，公司同時向檢調機構提起刑事告訴。</p>`, formId: 'form-4-03-2' },
                { id: '4.03.3', title: '4.03.3 反競爭行為', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">反競爭行為、反托拉斯和壟斷行為</h4>
                <p class="text-gray-700 leading-relaxed">在 2024 年度，ABC 公司致力於維持公平競爭的市場環境，嚴格遵守相關的反競爭法規和政策。<strong>公司未參與任何形式的反競爭行為、反托拉斯和壟斷行為。</strong></p>`, formId: 'form-4-03-3' }
            ]
        },
        { 
            id: '4.04', 
            title: '4.04 溝通管道及申訴機制', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">補救負面衝擊之措施及執行有效性</h4>
            <p class="text-gray-700 leading-relaxed mb-4">為即時降低負面衝擊對利害關係人或公司營運的影響，本公司針對各項議題設置申訴機制，當利害關係人發現潛在或已發生的負面衝擊事件時，可與權責單位反映，權責單位於收到申訴案件時，應即時處理制定因應措施。以下按照各重大議題，分別說明其申訴機制：</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600">（舉例）職業安全衛生</h5>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                <tbody>
                    <tr><th class="${thStyles} w-1/4"><strong>申訴管道</strong></th><td class="${tdStyles} text-gray-700"><strong>員工</strong>：職災緊急聯絡專線<br><strong>員工以外工作者</strong>：職災緊急聯絡專線</td></tr>
                    <tr><th class="${thStyles} w-1/4"><strong>申訴處理流程</strong></th><td class="${tdStyles} text-gray-700"><ol class="list-decimal list-inside space-y-1"><li>工安人員接獲職災申訴後，立即記錄申訴內容並確認申訴人安全，並通知相關部門展開調查，搜集證據和相關資料。</li><li>根據調查結果，制定改進措施並及時反饋給申訴人。</li><li>確保落實改進措施，定期追蹤進展，並記錄處理過程以備查驗。</li></ol></td></tr>
                </tbody>
            </table></div>`, 
            formId: 'form-4-04' 
        },
        {
            id: '4.05',
            title: '4.05 風險管理',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">風險管理</h3><p class="text-gray-700 leading-relaxed">說明風險管理機制與法規遵循。</p>',
            children: [
                { id: '4.05.1', title: '4.05.1 風險管理機制', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司採取預防性政策進行風險管理，不僅依法建立嚴謹的內控制度，並由內部稽核部門定期與不定期進行查核，以確保執行狀況符合規範。此外，公司設置多個功能性委員會及危機處理小組，專責執行各項風險控管工作。</p>
                <p class="text-gray-700 leading-relaxed mb-4">2020 年，ABC 公司經董事會核准通過<strong>《ABC 集團風險政策》</strong>，明確規範各風險因子的權責單位。各單位按照風險管理程序，涵蓋風險辨識、風險評估、風險控制、風險監督及資訊溝通，全面掌握風險範疇並採取適當的應對措施，確保相關風險得到有效管理。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">ABC 公司 2024 年重大風險</h4>
                <p class="text-gray-700 leading-relaxed mb-2">因應<strong>全球供應鏈不穩定</strong>及<strong>能源價格波動</strong>，ABC 公司將此識別為中期風險，採取的因應方式如下：</p>
                <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
                    <li>強化與關鍵供應商的合作，建立雙向溝通機制，提升供應鏈韌性。</li>
                    <li>導入節能設備及優化能源使用策略，降低營運成本與風險暴露。</li>
                    <li>進行市場需求的動態分析，靈活調整生產與銷售計畫。</li>
                </ul>`, formId: 'form-4-05-1' },
                { id: '4.05.2', title: '4.05.2 法規遵循', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed mb-4">本公司 2024 年共發生 <strong>3 件</strong>重大違反法規事件（重大性判定標準為涉及公司運營核心且對公司聲譽或財務狀況產生重大影響的事件），其中 <strong>2 件</strong>屬於金錢制裁事件、<strong>1 件</strong>屬於非金錢制裁事件。</p>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100">
                        <tr><th class="${thStyles}">序號</th><th class="${thStyles}">發生據點</th><th class="${thStyles}">違反法規條文</th><th class="${thStyles}">違反事由說明</th><th class="${thStyles}">裁處性質</th><th class="${thStyles}">裁處內容</th><th class="${thStyles}">改善措施</th></tr>
                    </thead>
                    <tbody>
                        <tr><td class="${tdStyles}">1</td><td class="${tdStyles}">台北總處</td><td class="${tdStyles}">勞動基準法第23條</td><td class="${tdStyles}">未按規定支付加班工資</td><td class="${tdStyles}">金錢裁罰</td><td class="${tdStyles}">罰鍰500,000元</td><td class="${tdStyles}">完善薪酬系統，確保加班工資準時支付</td></tr>
                    </tbody>
                </table></div>
                <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                    <thead class="bg-gray-100">
                        <tr><th class="${thStyles}">類別</th><th class="${thStyles}">本年度支付件數(單位：件)</th><th class="${thStyles}">本年度支付金額(單位：元)</th></tr>
                    </thead>
                    <tbody>
                        <tr><td class="${tdStyles}">本年度發生之罰鍰事件</td><td class="${tdStyles}">2</td><td class="${tdStyles}">1,500,000</td></tr>
                        <tr><td class="${tdStyles}">以前年度發生之罰鍰事件</td><td class="${tdStyles}">0</td><td class="${tdStyles}">0</td></tr>
                    </tbody>
                </table></div>`, 
                formId: 'form-4-05-2' }
            ]
        },
        {
            id: '4.06',
            title: '4.06 資訊安全及客戶隱私',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">資訊安全及客戶隱私</h3><p class="text-gray-700 leading-relaxed">說明資訊安全管理與客戶隱私保護。</p>',
            children: [
                { id: '4.06.1', title: '4.06.1 資訊安全管理', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">資訊安全治理架構</h4>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司於 2018 年成立<strong>「資訊安全委員會」</strong>，由各單位一級主管組成，並由總經理擔任主席，資安長（資訊管理處一級主管）擔任召集人。委員會每半年召開一次管理審查會議，負責制訂與推動公司內部各項資訊保護措施，確保資訊安全管理的全面性與有效性。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">資訊安全管理系統</h4>
                <p class="text-gray-700 leading-relaxed mb-2">ABC 公司始終恪守客戶合約內容與保密承諾，並為了有效管控機密資訊，由董事會通過<strong>「資訊安全政策」</strong>。同時建立並運行符合 <strong>ISO/IEC 27001</strong> 標準的資訊安全管理系統，並經過外部認證。ABC 公司在台灣 <strong>100%</strong>營運據點皆已通過認證。</p>
                <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">資訊安全教育訓練</h4>
                <p class="text-gray-700 leading-relaxed">ABC 公司將資訊安全教育訓練列為員工必修課程，從新人報到階段即針對公司資安政策及規定宣導，針對在資安及產線相關同仁，舉辦供應鏈資安風險管理、OT 資安管控與防護等課程，2024 年共開設 <strong>21 堂</strong>課程，參與人次為 <strong>887 人</strong>，總時數為 <strong>2661 小時</strong>。</p>`, formId: 'form-4-06-1' },
                { id: '4.06.2', title: '4.06.2 客戶隱私保護', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <p class="text-gray-700 leading-relaxed mb-2">本公司於 2024 年共收到 <strong>5 件</strong>疑似發生資安疑慮的投訴事件（包含來自主管機關或第三方投訴），其中 <strong>2 件</strong>經釐清無洩漏個資或影響公司營運之情事，而 <strong>2 件</strong>則實際導致 <strong>50位</strong>客戶個資外洩（占資安事件總數的 40%）、<strong>1 件</strong>導致其他資訊（非個資）外洩、遺失或公司資料毀損。</p>
                <p class="text-gray-700 leading-relaxed">本公司已針對每起事件進行深入調查並迅速修復漏洞，同時增強系統安全防護及員工培訓，以預防類似事件再次發生。本公司致力於保護客戶隱私及資料安全，將持續改進資安管理流程，確保資訊安全事件能夠迅速有效地解決。</p>`, formId: 'form-4-06-2' }
            ]
        },
        { 
            id: '4.07', 
            title: '4.07 參與各類社團組織', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">公協會參與</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司保持政治中立，不以公司名義參與政治選舉公關或進行任何政治捐獻，但仍鼓勵員工履行公民義務。<strong>2024 年 ABC 公司無任何政治捐獻相關支出。</strong></p>
            <p class="text-gray-700 leading-relaxed mb-4">然而，由於 ABC 公司的技術與產品領域廣泛，公司積極參與相關產業公會組織、技術聯盟及活動，以獲取產業與技術新知，並與相關領域的企業與機構建立良好合作關係，共同促進產業的永續發展。</p>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                <thead class="bg-gray-100"><tr><th class="${thStyles}">公協會組織</th><th class="${thStyles}">會員身分</th></tr></thead>
                <tbody>
                    <tr><td class="${tdStyles}">台灣電子業協會</td><td class="${tdStyles}">會員</td></tr>
                </tbody>
            </table></div>`, 
            formId: 'form-4-07' 
        },
        {
            id: '4.08',
            title: '4.08 產品責任',
            content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">產品責任</h3><p class="text-gray-700 leading-relaxed">說明產品的健康安全與行銷標示。</p>',
            children: [
                { id: '4.08.1', title: '4.08.1 顧客健康與安全', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">產品健康安全</h4>
                <p class="text-gray-700 leading-relaxed mb-2">本公司致力於確保所有產品和服務符合最高的健康與安全標準。2024 年，針對所有主要產品線進行了 <strong>100%的健康和安全影響評估</strong>，涵蓋了從設計、開發到最終使用的每個環節。這些評估旨在識別和降低潛在風險，以保護消費者和用戶的健康與安全。</p>
                <p class="text-gray-700 leading-relaxed">本公司恪守產品與服務相關之健康和安全法規。2024 年發生<strong>一起</strong>消費者使用產品爆炸意外，導致消費者輕微受傷，除醫療賠償外，遭主管機關開罰 <strong>30,000 元</strong>，並從市場召回所有該型號之產品，並內部檢討改善，確保相關事件不再發生。</p>`, formId: 'form-4-08-1' },
                { id: '4.08.2', title: '4.08.2 行銷與標示', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">產品與服務標誌</h4>
                <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>無違規之範例</strong></h5>
                <p class="text-gray-700 leading-relaxed"><strong>2024 年無未遵循產品與服務之資訊與標示相關法規，亦無違反行銷傳播相關法規。</strong></p>
                <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>有違規之範例</strong></h5>
                <p class="text-gray-700 leading-relaxed mb-2">2024 年，本公司經內部稽核發現部分商品的標示不符合<strong>《商品標示法》第 8 條</strong>要求，未完全標明產品成分與使用方式，導致消費者無法充分了解產品特性。此外，公司在特定廣告中使用誇大不實的產品效能描述，違反了<strong>《公平交易法》</strong>相關規定，並因此遭監管機關處以罰款 <strong>30 萬元</strong>。</p>
                <p class="text-gray-700 leading-relaxed">經提報董事會後，對該情事之改進措施如下：</p>
                <ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
                    <li>全面檢視所有產品的標示內容，確保其符合《商品標示法》及 CNS 標準要求。</li>
                    <li>訂定廣告審核流程，避免誇大性或不實描述，確保符合《公平交易法》。</li>
                </ul>`, formId: 'form-4-08-2' }
            ]
        },
        { 
            id: '4.09', 
            title: '4.09 供應鏈管理', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">供應鏈管理</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司採購的原物料與零組件主要包括積體電路、電路板、顯示面板、機電元件、機構件及包裝材料等類別，生產耗材則包括製程用錫膏與錫絲等消耗性物料。</p>
            <p class="text-gray-700 leading-relaxed mb-2">2024 年，ABC 公司各據點有採購交易記錄的原物料、零組件與生產耗材的合格供應商總數為 <strong>1,077 家</strong>，其中包含一階及關鍵供應商共 <strong>560 家</strong>。</p>
            <p class="text-gray-700 leading-relaxed">ABC 公司將供應商管理視為落實永續經營的關鍵行動之一，並要求供應商確實遵循<strong>《ABC 公司供應商行為準則》</strong>。根據物料採購需求，採購中心負責統籌新供應商的評鑑，並成立調查小組，根據材料屬性對候選供應商進行書面審查或實地評鑑。</p>`, 
            formId: 'form-4-09' 
        },
        { 
            id: '4.10', 
            title: '4.10 其他', 
            content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【請依公司實際情形填寫】</p>`, 
            formId: 'form-4-10' 
        },
    ],
};
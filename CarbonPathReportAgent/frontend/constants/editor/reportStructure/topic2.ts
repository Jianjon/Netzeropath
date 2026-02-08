import type { ReportSection } from '../../../types';

const simpleTableStyles = "w-full my-4 border-collapse border border-gray-300";
const thStyles = "border border-gray-300 p-3 text-left font-semibold bg-gray-100";
const tdStyles = "border border-gray-300 p-3";

export const TOPIC_2_STRUCTURE: ReportSection = {
    id: '2',
    title: '2、永續經營',
    content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">永續發展策略與治理</h3><p class="text-gray-700 leading-relaxed">闡述公司的永續發展策略與治理架構，展現我們對永續經營的承諾與實踐。</p>',
    children: [
      { id: '2.01', title: '2.01 永續發展策略', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed mb-4">本公司永續發展主要策略為：</p><ul class="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
        <li><strong>環境保護</strong>：著重於減少碳排放、使用再生能源、推動循環經濟等，各自訂定明確的目標和計畫。</li>
        <li><strong>技術創新</strong>：強調實現永續發展的技術創新，包括開發節能產品、智慧解決方案等。</li>
        <li><strong>企業治理</strong>：強化內稽內控制度的建立、財務資訊透明化等措施。</li>
        <li><strong>社會責任</strong>：提升員工照顧、社會關懷的重視，包括職業安全、培訓發展、社區參與等方面的舉措。</li>
      </ul>
      <p class="mt-4 text-gray-700 leading-relaxed">鑒於<strong>人權與生物多樣性</strong>議題於近期日益受到重視，本公司內部建立尊重人權、多元、平等和包容的制度與工作環境，也致力於推動全球人才的共融。此外，本公司透過基金會深耕社區關係、關懷弱勢群體，促進社會的共好進步。在面對生物多樣性的挑戰，本公司導入儲能解決方案以應對氣候災害，並與海洋保育組織合作，投入海洋復育工作並在國內外論壇上分享海洋復育方面的經驗。</p>
      <p class="mt-4 text-gray-700 leading-relaxed">在未來，本公司將持續以永續發展為核心價值，積極參與國際會議和合作，推動綠色能源和環境保護措施，以應對氣候變遷和生物多樣性衰退等挑戰。我們將透過創新和整合，持續改進我們的產品和服務，以滿足客戶需求的同時，減少對環境的負面影響。同時，我們也將致力於社會回饋，支持社區發展和弱勢群體，促進社會公益事業的發展。透過這些努力，我們期許能成為一個對社會和環境有所貢獻的企業，並與全球夥伴攜手合作，共同實現永續發展的目標。</p>`, formId: 'form-2-01' },
      {
        id: '2.02',
        title: '2.02 推動永續發展機制',
        content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">推動永續發展機制</h3><p class="text-gray-700 leading-relaxed">描述永續發展的推動組織與運作方式。</p>',
        children: [
            { id: '2.02.1', title: '2.02.1 推動永續發展之治理架構', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">永續發展治理架構</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司成立<strong>永續發展委員會</strong>，做為公司內部最高階的永續發展專責單位，永續發展委員會由 2 名董事及 2 名獨立董事組成。永續發展委員會訂定<strong>永續發展委員會組織規程</strong>，並經由董事會通過，規範永續發展委員會之權責義務，主要為負責管理、決議及監督公司營運相關之重大 ESG 議題治理策略、政策執行有效性及目標達成率。</p>
            <p class="text-gray-700 leading-relaxed mb-2">每年定期向董事會報告執行成果，董事會必須評判這些策略成功的可能性，也必須經常檢視策略的進展，並且在需要時敦促經營團隊進行調整。</p>
            <p class="text-gray-700 leading-relaxed">永續發展委員會由董事長擔任主任委員，委員會轄下按照功能權責成立三個執行小組，包含<strong>環境永續小組、社會責任小組、公司治理小組</strong>，各組指派一名主管擔任小組組長。執行小組負責辨識公司營運相關之 ESG 重大議題、擬定管理策略與目標及編製年度永續報告書，小組組長定期檢視執行小-組之執行績效與目標達成度，並每季向永續發展委員會報告。</p>
            <p class="mt-4 bg-gray-100 p-4 rounded-lg text-gray-600">【建議放置永續發展委員會或公司永續治理之組織圖】</p>`, formId: 'form-2-02-1' },
            { id: '2.02.2', title: '2.02.2 運作情形', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">永續重大事項推展</h4>
            <p class="text-gray-700 leading-relaxed mb-2">ABC 公司永續發展委員會將依照 ESG 策略執行成果定期進行討論，當發生重大 ESG 事件時，例如重大申訴案件或嚴重的負面衝擊事件等，永續發展委員會須將相關部門調查結果及因應措施提報董事會討論。</p>
            <p class="text-gray-700 leading-relaxed mb-4">2024 年永續發展委員會共召開 <strong>4 次</strong>會議，成員平均出席率為 <strong>100%</strong>，其中與董事會溝通重大事項有 <strong>2 件</strong>，一件為廠區員工權益事件，數名員工聯合提出廠區工作環境安全問題，經調查後已要求相關單位改善；另一件為海外廠發生嚴重環境汙染事件，已決議委託外部單位協助改善。</p>
            <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                <caption class="text-lg font-semibold p-2">2024 年永續發展委員會與董事會開會溝通事項</caption>
                <thead class="bg-gray-100">
                    <tr><th class="${thStyles}">開會日期</th><th class="${thStyles}">溝通事項</th><th class="${thStyles}">決議結果</th></tr>
                </thead>
                <tbody>
                    <tr><td class="${tdStyles}">2024 年 03 月 15 日</td><td class="${tdStyles}">廠區工作安全問題</td><td class="${tdStyles}">委請相關單位改善</td></tr>
                    <tr><td class="${tdStyles}">2024 年 09 月 22 日</td><td class="${tdStyles}">海外廠發生嚴重汙染事件</td><td class="${tdStyles}">已委託外部單位協助改善</td></tr>
                </tbody>
            </table></div>`, 
            formId: 'form-2-02-2' },
        ]
      },
      {
        id: '2.03',
        title: '2.03 董事會及功能性委員會',
        content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">董事會及功能性委員會</h3><p class="text-gray-700 leading-relaxed">說明董事會在永續治理中的角色。</p>',
        children: [
            {
                id: '2.03.1',
                title: '2.03.1 董事會對永續治理之角色及成果',
                content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">董事會對永續治理之角色及成果</h3><p class="text-gray-700 leading-relaxed">此為父節點，內容請參考子節點。</p>',
                children: [
                    { id: '2.03.1.1', title: '2.03.1.1 永續治理之角色及督導情形', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">董事會監督永續專案推動</h4><p class="text-gray-700 leading-relaxed mb-2">董事會負責指導長期經營策略與具有監督責任，每年由永續發展委員會根據重大議題與公司經營願景，制定永續策略方針並且向董事會報告，經核准後發布相關政策。</p><p class="text-gray-700 leading-relaxed">本公司定期每年由永續發展委員會負責重大議題評估，向內部高層及利害關係人發放重大議題問卷，調查各項 ESG 議題對經濟、環境與人群的衝擊，分析出當年的重大議題，並將議題呈報給董事會。永續發展委員會各小組負責擬訂各項永續專案方針、風險評估、因應對策等，各小組按季召開會議，檢視風險變化與管理狀況，並回報永續專案執行狀況，再由永續發展主任委員彙整資訊呈報給董事會。</p>`, formId: 'form-2-03-1-1'},
                    { id: '2.03.1.2', title: '2.03.1.2 督導永續管理之績效評估', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">董事會績效評估</h4><p class="text-gray-700 leading-relaxed mb-2">為落實公司治理提升董事會功能，本公司訂定<strong>董事會績效評估辦法</strong>。每年定期執行董事會、功能性委員會（包括審計委員會、薪酬委員會、提名委員會）自評及個別董事成員的績效評估，內容包含永續經營態度、專業職能、職責認知、公司營運參與度、內部控制及持續進修等面向。</p><p class="text-gray-700 leading-relaxed mb-4">2024 年度整體董事會與功能性委員會的自評結果均為<strong>「優」</strong>，並提報至提名委員會及董事會。此外，本公司至少<strong>每三年</strong>聘請外部評估機構進行董事會績效評估一次，最近一次評估時間為 2024 年，其結果被用來修訂組織規程，以增進董事會運作績效。</p><p class="text-gray-700 leading-relaxed mb-2">績效評估內容包含以下三面向：</p><ol class="list-decimal list-inside space-y-2 text-gray-700 leading-relaxed">
                      <li><strong>專業職能與決策效能</strong>：獨立董事席次達 3 人，背景涵蓋稅務、法律、人工智慧、金融及會計等多元專業領域。</li>
                      <li><strong>企業內部控制之監督</strong>：設置審計委員會及風險委員會，定期討論發展策略、營運狀況及重大事項；另設置風險管理委員會於高階管理層，負責監控公司整體風險管理政策，使董事會能更有效掌握並評估企業經營目標的落實情況，強化風險管理及監督。</li>
                      <li><strong>對永續經營之態度</strong>：設置永續發展委員會，由董事長與經理人共同推動永續發展行動，並定期向董事會報告執行情況，以利策略落實並持續監督。此外，將 ESG 稽核指標納入經理人績效評估，強化 ESG 目標之推動。</li>
                    </ol>`, formId: 'form-2-03-1-2'},
                    { id: '2.03.1.3', title: '2.03.1.3 對永續發展之持續進修', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                    <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">董事會進修</h4>
                    <p class="text-gray-700 leading-relaxed mb-2">本公司每年安排董事進修課程，提高在公司治理、經濟、環境和社會等議題上的知識，增加董事會面對風險之管理能力。2024 年董事會全體董事進修時數達 <strong>112 小時</strong>，平均每位董事進修時數超過 <strong>11 小時</strong>，高於法規建議 6 小時，董事會進修情形可參閱 ABC 公司年報第 33 頁。</p>
                    <p class="text-gray-700 leading-relaxed mb-4">參與永續發展相關課程或研討會如下：</p>
                    <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                        <thead class="bg-gray-100">
                            <tr><th class="${thStyles}">類型</th><th class="${thStyles}">日期</th><th class="${thStyles}">課程/研討會名稱</th><th class="${thStyles}">時數</th></tr>
                        </thead>
                        <tbody>
                            <tr><td class="${tdStyles}">線上課程</td><td class="${tdStyles}">2024/02/13</td><td class="${tdStyles}">永續發展新政策</td><td class="${tdStyles}">3 小時</td></tr>
                            <tr><td class="${tdStyles}">實體課程</td><td class="${tdStyles}">2024/03/02</td><td class="${tdStyles}">淨零排放、碳中和與企業法規遵循</td><td class="${tdStyles}">3 小時</td></tr>
                            <tr><td class="${tdStyles}">論壇/研討會</td><td class="${tdStyles}">2024/06/04</td><td class="${tdStyles}">台灣氣候聯盟籌備會議</td><td class="${tdStyles}">5 小時</td></tr>
                        </tbody>
                    </table></div>`, 
                    formId: 'form-2-03-1-3'},
                ]
            },
            {
                id: '2.03.2',
                title: '2.03.2 董事會結構及運作情形',
                content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">董事會結構及運作情形</h3><p class="text-gray-700 leading-relaxed">此為父節點，內容請參考子節點。</p>',
                children: [
                    { id: '2.03.2.1', title: '2.03.2.1 成員及多元化', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                    <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">董事會組成</h4>
                    <p class="text-gray-700 leading-relaxed mb-4">本公司本屆董事會由 <strong>10 位董事</strong>（含 <strong>3 位獨立董事</strong>）組成，其中女性董事有 <strong>3 位</strong>，占比為 <strong>30%</strong>。</p><p class="text-gray-700 leading-relaxed">本屆董事會任期為 2023 年 06 月 27 日至 2026 年 6 月 26 日，個別成員之詳細資料(例如性別、年齡、兼任本公司或其他公司職務等)，請詳股東會年報第 89 頁。</p>
                    <div class="overflow-x-auto"><table class="${simpleTableStyles}">
                        <thead class="bg-gray-100"><tr><th class="${thStyles}">項目</th><th class="${thStyles}">分類</th><th class="${thStyles}">占比</th></tr></thead>
                        <tbody>
                            <tr><td class="${tdStyles}" rowspan="2"><strong>性別</strong></td><td class="${tdStyles}">男性</td><td class="${tdStyles}">70%</td></tr>
                            <tr><td class="${tdStyles}">女性</td><td class="${tdStyles}">30%</td></tr>
                            <tr><td class="${tdStyles}" rowspan="3"><strong>年齡</strong></td><td class="${tdStyles}">29 歲(含)以下</td><td class="${tdStyles}">10%</td></tr>
                            <tr><td class="${tdStyles}">30-50 歲</td><td class="${tdStyles}">60%</td></tr>
                            <tr><td class="${tdStyles}">51 歲(含)以上</td><td class="${tdStyles}">30%</td></tr>
                        </tbody>
                    </table></div>`, 
                    formId: 'form-2-03-2-1'},
                    { id: '2.03.2.2', title: '2.03.2.2 運作情形', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                    <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">董事會運作情形</h4>
                    <p class="text-gray-700 leading-relaxed mb-2">為落實公司治理並提升董事會功能，ABC 公司致力於建立績效目標以加強董事會的運作效率。透過董事會績效評估、董事會成員的多元組織架構，以及設置公司治理主管，積極強化董事會的職能。</p>
                    <p class="text-gray-700 leading-relaxed mb-2">為使董事能全力發揮其職能，本公司已為董事投保<strong>責任險</strong>，確保其權責合理化，並為股東創造最大利益。此外，為確保董事會監督的獨立性，對於涉及董事利害關係的議案，相關董事均進行利益迴避，未參與討論及表決，亦未代理其他董事參與表決。</p>
                    <p class="text-gray-700 leading-relaxed mb-2">董事會主要負責監督經營團隊的運作管理，以確保公司妥善營運並持續成長。為落實 ABC 公司 ESG 政策及「關心生活、善用資源、貢獻社會」的企業願景，本公司於 2024 年修訂了<strong>「公司治理實務守則」</strong>和<strong>「防範內線交易管理辦法」</strong>，以進一步提升公司治理績效。</p>
                    <p class="text-gray-700 leading-relaxed">本公司董事會至少<strong>每季召開 1 次</strong>，2024 年共計召開 <strong>7 次</strong>董事會，實際出席率達 <strong>98%</strong>。</p>`, formId: 'form-2-03-2-2'},
                    { id: '2.03.2.3', title: '2.03.2.3 提名與遴選', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">ABC 公司依據提名人選的學經歷、獨立董事意見、<strong>《董事選舉辦法》</strong>及<strong>《公司治理守則》</strong>等相關規範，並考量提名人選的多元性、獨立性、應對組織衝擊的能力及利害關係人的意見，經董事會審查後，候選人名單將提交股東會投票選任。此外，依據《公司法》規定，持有本公司已發行股份總數百分之一以上的股東，得以書面形式向公司提出董事候選人名單。</p>`, formId: 'form-2-03-2-3'},
                    { id: '2.03.2.4', title: '2.03.2.4 利益迴避', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                    <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">利益迴避</h4>
                    <p class="text-gray-700 leading-relaxed mb-2">ABC 公司之董事依據<strong>《公司章程》、《董事會議事規則》</strong>及相關法令行使職權。根據《董事會議事規則》的利益迴避規定，對於涉及自身或其代表法人有利害關係的會議事項，董事應在當次會議上說明其利害關係的重要內容。如該利害關係可能損害公司利益，董事不得參與討論及表決，並應予迴避，且不得代理其他董事行使表決權；相關董事姓名、重要內容說明及迴避情形均載明於會議記錄。<strong>2024 年董事會所有議案均無涉及董事成員的利益衝突。</strong></p>
                    <p class="text-gray-700 leading-relaxed">至於與其他利害關係人之交叉持股情況或具控制力股東及關係人的相關資訊，均已在公開資訊觀測站、公司網站或年報第 87 頁和第 91 頁揭露。</p>`, formId: 'form-2-03-2-4'},
                    { id: '2.03.2.5', title: '2.03.2.5 薪酬政策', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
                    <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">薪酬政策</h4>
                    <p class="text-gray-700 leading-relaxed mb-2">ABC 公司董事薪酬包含現金報酬(固定)、董事酬勞(變動)、認股權、分紅入股、退休福利或離職給付及各項津貼等，由薪酬委員會參考同業水準及董事個人績效，作為調整個人薪酬之依據。除固定薪資、退職退休金外，另依各項績效指標達成情形計算績效獎金。2024 年董事之酬金、董事酬金級距表及發放標準請參考本公司 2024 年年報第 45 頁。</p>
                    <p class="text-gray-700 leading-relaxed mb-2">ABC 公司高階管理階層薪酬制度由薪酬委員會提請建議予董事會，並由董事會核定。除固定薪資、退職退休金外，另依各項績效指標達成情形計算績效獎金，高階管理階層之退職制度與其他員工相同。2024 年高階管理階層之薪資、級距表請參考 ABC 公司 2024 年年報第 50 頁。</p>
                    <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600">索回機制</h5>
                    <p class="text-gray-700 leading-relaxed">為確保公司永續及誠信經營，依本公誠心經營守則規定，董事及任何員工如因發生弊端而受懲處時，原核定之薪酬或獎勵應予徹銷，並依相關規定收回已領之獎金。</p>
                    <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600">薪酬與永續績效的連結</h5>
                    <p class="text-gray-700 leading-relaxed">本公司亦將 <strong>ESG 策略目標</strong>納入董事變動薪酬的評量項目之一。為鼓勵並肯定高階管理階層對於永續發展之努力與成果，本公司訂定 <strong>ESG 績效獎金制度</strong>，針對其個人對 ESG 議題的參與程度及部門 ESG 目標的達成情形計算 ESG 績效獎金。</p>
                    <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600">董事及高階管理階層離職與退休政策</h5>
                    <p class="text-gray-700 leading-relaxed">本公司董事與高階管理階層之離職預告期係依照當地政府法規而定，通知天數與離職金計算方式皆與其他員工無異，且除離職金外，並不會發放其他款項或實物福利予離職之董事及高階管理階層。</p>
                    <h4 class="font-bold text-lg mt-6 mb-2 text-gray-700">薪酬比率</h4>
                    <p class="text-gray-700 leading-relaxed mb-2">2024 年度本公司最高個人之年度總薪酬與公司年度總薪酬中位數(排除該最高薪酬個人)的比率為 <strong>150</strong>；最高薪酬個人之年度總薪酬增加百分比與公司總薪酬中位數增加百分比(排除該最高薪酬個人)的比率為 <strong>2.5</strong>。</p>
                    <p class="text-gray-700 leading-relaxed">最高薪酬為總經理，薪酬結構包含基本工資、績效獎金、股票期貨及其它長期激勵措施，而中位數薪酬主要由基本工資和年終獎金構成。</p>`, formId: 'form-2-03-2-5'},
                ]
            },
            { id: '2.03.3', title: '2.03.3 功能性委員會結構及運作情形', content: `<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3>
            <h4 class="font-bold text-lg mt-4 mb-2 text-gray-700">功能性委員會</h4>
            <p class="text-gray-700 leading-relaxed mb-4">本屆功能性委員會任期均為 2023 年 6 月 27 日至 2026 年 6 月 25 日，個別成員詳細資料委員會運作情形請詳股東會年報第 112 頁。</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>1. 薪資報酬委員會</strong></h5>
            <p class="text-gray-700 leading-relaxed">薪資報酬委員會由獨立董事擔任召集人，成員共 4 位（其中 2 位為獨立董事）負責協助董事會訂定董事及經理人的績效評估與報酬的政策、制度、標準和結構。本公司通過該委員會定期評估並檢討員工、經理人及董事的績效考核、薪資、獎金和酬勞發放方式，並與同業水準進行比較，將建議提交董事會討論。2024 年，薪資報酬委員會共舉行了 <strong>2 次</strong>會議。</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>2. 審計委員會</strong></h5>
            <p class="text-gray-700 leading-relaxed">審計委員會由全體獨立董事組成，每季至少召開一次常會。該委員會的運作目的是監督公司財務報表的真實表達、公司內部控制的有效實施、公司法令遵循情況、公司對現存或潛在風險的管控，以及簽證會計師的選任或解任、獨立性與績效等。2024 年，審計委員會共舉行了 <strong>4 次</strong>會議。</p>
            <h5 class="font-semibold text-base mt-3 mb-1 text-gray-600"><strong>3. 永續發展委員會</strong></h5>
            <p class="text-gray-700 leading-relaxed">永續委員會由獨立董事擔任召集人，積極履行董事會賦予的相關職權，包括：推動及強化公司治理與誠信經營制度、推動及發展企業永續發展相關事項，以及督導其他經董事會決議的永續發展工作事項。2024 年，企業永續委員會共舉行了 <strong>2 次</strong>會議。</p>`, formId: 'form-2-03-3' },
        ]
      },
      { id: '2.04', title: '2.04 其他', content: '<h3 class="text-xl font-bold text-gray-800 mt-6 mb-3 border-b pb-2">參考範例</h3><p class="text-gray-700 leading-relaxed">【請依公司實際情形填寫】</p>', formId: 'form-2-04' },
    ],
};
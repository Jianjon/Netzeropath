import type { DataForm } from '../../../types';

const griTableStyles = "w-full text-sm my-2 border-collapse border border-gray-300";
const griThStyles = "border border-gray-300 p-2 text-left font-semibold bg-gray-100";
const griTdStyles = "border border-gray-300 p-2";

export const FORMS_PART_2: DataForm[] = [
  {
    id: 'form-2-01',
    title: '2.01 永續發展策略',
    description: `說明公司的永續發展主要策略。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-22</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">永續發展的策略呈述</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-22 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">董事長的話</h5>
            <p>本公司的使命是「透過創新科技，驅動綠色能源轉型，為地球永續發展注入新動能」。為實現此目標，我們聚焦於高效太陽能發電系統、風力發電技術以及儲能解決方案的研發與應用，不僅在經濟層面帶動公司成長，更有效降低碳排放，減緩氣候變遷對環境的衝擊，並為社會創造更多綠色就業機會。</p>
            <p>本公司深知，永續發展並非一蹴可幾，因此，我們制定了明確的短、中期策略藍圖。短期內，將加速提升太陽能板發電效率，擴大風力發電裝置容量，並積極投入智慧電網建設，以強化能源管理效率。中期將持續拓展國際市場，與各國政府、企業及研究機構緊密合作，共同推動再生能源普及化。這些策略不僅與 RE100(在2050 年前達成 100%使用再生能源的目標)緊密相扣，更與各國政府的能源政策方向一致，展現本公司對全球永續發展的堅定承諾。</p>
            <p>過去一年中我們不僅成功開發出更高效的太陽能發電模組，更在多個國家簽訂大型風力發電場的建設合約。同時，我們也積極參與國際再生能源論壇，分享我們的經驗與成果，為全球能源轉型貢獻一份力量。展望未來，我們將持續聚焦於技術創新、市場拓展與人才培育。我們將投入更多資源於新一代再生能源技術的研發，拓展儲能系統的應用範疇，並積極培養具備國際視野的綠能人才，更積極參與全球能源發展的對話與行動。</p>
            <p>董事長 XXX 敬上</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '永續發展主要策略面向 (GRI 2-22)',
        description: '請依據公司實際情況，分別闡述在各主要面向的策略。',
        fields: [
          {
            id: 'strategy_environmental',
            label: '環境保護 (Environmental Protection)',
            type: 'textarea',
            rows: 5,
            placeholder: '著重於減少碳排放、使用再生能源、推動循環經濟等，各自訂定明確的目標和計畫。'
          },
          {
            id: 'strategy_innovation',
            label: '技術創新 (Technological Innovation)',
            type: 'textarea',
            rows: 5,
            placeholder: '強調實現永續發展的技術創新，包括開發節能產品、智慧解決方案等。'
          },
          {
            id: 'strategy_governance',
            label: '企業治理 (Corporate Governance)',
            type: 'textarea',
            rows: 5,
            placeholder: '強化內稽內控制度的建立、財務資訊透明化等措施。'
          },
          {
            id: 'strategy_social',
            label: '社會責任 (Social Responsibility)',
            type: 'textarea',
            rows: 5,
            placeholder: '提升員工照顧、社會關懷的重視，包括職業安全、培訓發展、社區參與等方面的舉措。'
          },
          {
            id: 'strategy_human_rights_bio',
            label: '人權與生物多樣性等新興議題',
            type: 'textarea',
            rows: 5,
            placeholder: '鑒於人權與生物多樣性議題於近期日益受到重視，本公司內部建立尊重人權、多元、平等和包容的制度與工作環境，也致力於推動全球人才的共融。此外，本公司透過基金會深耕社區關係、關懷弱勢群體，促進社會的共好進步。在面對生物多樣性的挑戰，本公司導入儲能解決方案以應對氣候災害，並與海洋保育組織合作，投入海洋復育工作並在國內外論壇上分享海洋復育方面的經驗。'
          },
          {
            id: 'strategy_future_outlook',
            label: '未來展望',
            type: 'textarea',
            rows: 5,
            placeholder: '在未來，本公司將持續以永續發展為核心價值，積極參與國際會議和合作，推動綠色能源和環境保護措施，以應對氣候變遷和生物多樣性衰退等挑戰。我們將透過創新和整合，持續改進我們的產品和服務，以滿足客戶需求的同時，減少對環境的負面影響。同時，我們也將致力於社會回饋，支持社區發展和弱勢群體，促進社會公益事業的發展。透過這些努力，我們期許能成為一個對社會和環境有所貢獻的企業，並與全球夥伴攜手合作，共同實現永續發展的目標。'
          },
        ]
      }
    ]
  },
  {
    id: 'form-2-02-1',
    title: '2.02.1 推動永續發展之治理架構',
    description: `介紹永續發展委員會或相關單位的組成與職責。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-9</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">治理結構及組成</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-9 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司董事會為最高治理單位，下設審計委員會、薪酬委員會、及永續發展委員會。審計委員會負責財務報告、內部控制及審計相關事務；薪酬委員會則負責董事及高級管理層的薪酬政策和方案；永續發展委員會致力於公司在環境保護和社會責任方面的策略與實踐，亦負責決策和監督管理本公司對經濟、環境和人群之衝擊。</p>
            <p>董事會由具備多元背景的成員組成，現有 9 名董事，包括 3 名獨立董事，占比為 33.33%，4 名女性董事，占比為 44.44%。獨立董事的選任依據嚴格的標準，確保其能夠在不受任何外部影響或利益衝突的情況下進行獨立判斷，並且納入產、學界風險衝擊、環境保護、財務會計等專家。治理單位成員的任期一般為三年，連選得連任。每位成員均具有豐富的專業背景和行業經驗，如財務、法律、環境科學和社會責任等方面的能力，部分董事承擔外部重要職位及承諾，這些職位包括其他公司的董事會成員和學術機構的顧問等。本公司重視多元化和包容性，治理單位成員在性別、年齡、種族與專業上呈現出多元性，其中女性董事比例達 40%。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-13</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">衝擊管理的負責人</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-13 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司董事會下設有永續發展委員會，由董事長擔任主任委員，負責統籌監督企業永續發展策略，並設立永續工作小組，由總經理為負責人，成員涵蓋各部門高階主管，負責推動永續發展相關工作，並定期向委員會報告進度與成果。永續工作小組每月召開一次例行性會議，各部門主管依據職權範圍，負責相關永續議題的執行與管理，並向工作小組彙報執行情形與成效。工作小組每季將彙整之衝擊管理績效與改善措施提報至永續發展委員會，由委員會評估並提出建議，以確保公司達成永續發展目標，並於每年底由永續發展委員會提報董事會，說明整年度的永續發展的成果及隔年度的執行計畫。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '治理單位',
            fields: [
                { id: 'committee_name', label: '永續發展治理單位名稱', type: 'text', placeholder: '永續發展委員會' },
                { id: 'committee_composition', label: '單位組成', type: 'textarea', rows: 4, placeholder: '由永續長、總經理、2 名獨立董事、2 名其他成員組成。' },
                { id: 'committee_head', label: '主任委員', type: 'text', placeholder: '由董事長擔任主任委員' },
                { id: 'committee_regulations', label: '相關規範', type: 'text', placeholder: '訂定永續發展委員會組織規程並經由董事會通過' },
                { id: 'committee_responsibilities', label: '權責義務', type: 'textarea', rows: 5, placeholder: '主要為負責管理、決議及監督公司營運相關之重大 ESG 議題治理策略、政策執行有效性及目標達成率，每年定期向董事會報告執行成果，董事會必須評估這些策略成功的可能性，也必須經常檢視策略的進展，在需要時敦促經營團隊進行調整。' },
            ]
        },
        {
            title: '執行小組',
            fields: [
                { id: 'task_force_count', label: '執行小組數量', type: 'number', placeholder: '3' },
                { id: 'task_force_names', label: '執行小組名稱', type: 'text', placeholder: '包含環境永續小組、社會責任小組、公司治理小組' },
                { id: 'task_force_leader', label: '小組組長', type: 'text', placeholder: '各組指派一名主管擔任小組組長。' },
                { id: 'task_force_duties', label: '小組職責', type: 'textarea', rows: 4, placeholder: '各執行小組負責辨識公司營運相關之 ESG 重大議題、擬定管理策略與目標及編製年度永續報告書，小組組長定期檢視執行小組之執行績效與目標達成度，並每季向永續發展委員會報告。' },
            ]
        },
        {
            title: '組織圖',
            fields: [
                 { id: 'org_chart_placeholder', label: '組織圖', type: 'textarea', rows: 2, placeholder: '【建議放置永續發展委員會或公司永續治理之組織圖】', description: '目前暫不支援圖片上傳，請先以文字描述或於最終排版時加入。' },
            ]
        }
    ]
  },
  {
    id: 'form-2-02-2',
    title: '2.02.2 運作情形',
    description: `說明永續發展組織的運作與溝通機制。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-16</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">溝通關鍵重大事件</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司於報導期間內，透過董事會定期會議與專案報告，由總經理向董事會報告各項關鍵重大事件，包括但不限於再生能源政策變動、重大投資案、環境安全事故及供應鏈風險等，並由董事會提供專業建議與監督決策。本年度共計向董事會報告 4 件關鍵重大事件，分別涵蓋組織變動、法規遵循、永續相關政策變動、重大再生能源案場投資等範疇。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '運作說明',
            fields: [
                { id: 'operation_description', label: '運作說明', type: 'textarea', rows: 5, placeholder: 'ABC 公司永續發展委員會將依照 ESG 策略執行成果定期進行討論，當發生重大 ESG 事件時，例如重大申訴案件或嚴重的負面衝擊事件等，永續發展委員會須將相關部門調查結果及因應措施提報董事會討論。' },
                { id: 'meeting_frequency', label: '會議次數', type: 'number', placeholder: '4' },
                { id: 'attendance_rate', label: '成員平均出席率', type: 'number', placeholder: '100' },
                { id: 'major_events_count', label: '與董事會溝通重大事項件數', type: 'number', placeholder: '2' },
            ]
        },
        {
            title: '董事會歷次開會溝通事項',
            fields: [
                {
                    id: 'meeting_records',
                    label: '會議記錄',
                    type: 'list',
                    buttonLabel: '新增會議記錄',
                    itemFields: [
                        { id: 'date', label: '開會日期', type: 'text', placeholder: '2024 年 03 月 15 日' },
                        { id: 'topic', label: '溝通事項', type: 'text', placeholder: '廠區工作安全問題' },
                        { id: 'resolution', label: '決議結果', type: 'textarea', rows: 2, placeholder: '委請相關單位改善' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-2-03-1-1',
    title: '2.03.1.1 永續治理之角色及督導情形',
    description: `說明董事會如何監督永續專案及管理永續報導。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-12</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位於監督衝擊管理的角色</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-12 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司之董事會作為最高治理單位，肩負永續發展的重責大任。董事會不僅制定並定期檢視公司的宗旨、願景與策略，更將永續發展目標融入其中。為確保決策兼顧與企業相關之經濟、環境與社會之重大議題面向，本公司每兩年執行永續議題重大性分析調查，納入利害關係人觀點，並將結果提報董事會，這些意見將作為董事會決策的重要參考，確保企業永續發展策略顧及利害關係人期望。董事會亦扮演督導與指導的角色，評判策略成功的可行性，要求永續發展委員會每半年一次提報企業永續策略執行情形檢視策略的進展，並在需要時敦促經營團隊進行調整。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-14</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位於永續報導的角色</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 2-14 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">(非永續發展委員會核准)</h5>
            <p>本報告書之資料及數據係由各主責部門與各廠區提供，永續工作小組彙整編輯並經主管覆核修訂，再依內部作業程序送總經理、永續發展委員會及董事會審議通過後出版。</p>
            <h5 class="font-semibold mt-2">(由永續發展委員會核准)</h5>
            <p>本公司永續報告書所揭露之資訊，皆經由董事會下設立之永續發展委員會檢視與核准同意後發布，以支持最高治理單位的檢視和核准程序。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '董事會監督永續專案推動',
        fields: [
          {
            id: 'board_supervision_policy',
            label: '策略制定與呈報',
            type: 'textarea',
            rows: 6,
            placeholder: '董事會負責指導長期經營策略與具有監督責任，每年由永續發展委員會根據重大議題與公司經營願景，制定永續策略方針並且向董事會報告，經核准後發布相關政策。'
          },
          {
            id: 'board_supervision_process',
            label: '重大議題評估與呈報流程',
            type: 'textarea',
            rows: 8,
            placeholder: '本公司定期每年由永續發展委員會負責重大議題評估，向內部高層及利害關係人發放重大議題問卷，調查各項 ESG 議題對經濟、環境與人群的衝擊，分析出當年的重大議題，並將議題呈報給董事會。永續發展委員會各小組負責擬訂各項永續專案方針、風險評估、因應對策等，各小組按季召開會議，檢視風險變化與管理狀況，並回報永續專案執行狀況，再由永續發展主任委員彙整資訊呈報給董事會。'
          }
        ]
      },
      {
        title: '永續報導管理',
        fields: [
          {
            id: 'reporting_management_process',
            label: '報導管理流程',
            type: 'textarea',
            rows: 6,
            placeholder: '每年度由永續發展委員會各小組蒐集相關內容及數據資料，再由各小組經理檢核資料，而後由主任委員辦公室進行資訊彙整，每年上報給董事會審核與檢視，經核定後發行。'
          }
        ]
      }
    ]
  },
  {
    id: 'form-2-03-1-2',
    title: '2.03.1.2 督導永續管理之績效評估',
    description: `說明公司如何評估董事會在永續管理上的績效。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-18</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位的績效評估</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-18 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司每年內部進行一次董事會績效評估，主要為非財務指標，並納入永續相關指標，例如公司治理、環境保護、員工福利等面向之推動績效，確保董事會於永續實踐等各方面克盡職責。另外，本公司每三年委託外部獨立機構針對整體董事會執行績效評估，提出具體建議，以提升其整體效能。2024 年本公司已委託中華公司治理協會完成整體董事會成員以及功之績效評估，各董事績效結果均達「A+」最高等級，並將結果提報董事會。近年來，根據評估結果，本公司不僅強化了董事會成員的永續專業知能，要求董事會成員每年必須完成一定時數之永續教育訓練，亦推動永續委員會及其下工作小組成立，以精進公司在永續發展之表現。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '董事會績效評估',
        fields: [
          {
            id: 'board_performance_evaluation_description',
            label: '績效評估總體說明',
            type: 'textarea',
            rows: 5,
            placeholder: '為落實公司治理提升董事會功能，本公司訂定董事會績效評估辦法。每年定期執行董事會、功能性委員會自評及個別董事成員的績效評估，內容包含永續經營態度、專業職能、職責認知、公司營運參與度、內部控制及持續進修等面向。'
          },
          { id: 'internal_evaluation_frequency', label: '內部績效評估頻率', type: 'text', placeholder: '每年' },
          { id: 'external_evaluation_frequency', label: '外部績效評估頻率', type: 'text', placeholder: '每三年' },
          { id: 'latest_evaluation_year', label: '最近一次評估年份', type: 'text', placeholder: '2024' },
          { id: 'evaluation_result', label: '評估結果', type: 'text', placeholder: '優' },
          {
            id: 'evaluation_aspects',
            label: '績效評估面向',
            type: 'list',
            buttonLabel: '新增評估面向',
            itemFields: [
              { id: 'aspect_description', label: '面向說明', type: 'textarea', rows: 3, placeholder: '例如：專業職能與決策效能：獨立董事席次達 3 人，背景涵蓋稅務、法律、人工智慧、金融及會計等多元專業領域。' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-2-03-1-3',
    title: '2.03.1.3 對永續發展之持續進修',
    description: `說明董事會成員的持續進修情形。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-17</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位的群體智識</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>為提升董事會在永續發展議題上的專業能力，本公司定期舉辦董事會永續發展相關培訓課程，內容涵蓋氣候變遷、循環經濟、社會責任等面向，邀請外部專家分享國際趨勢與最佳實踐案例，每名董事每一年需參與至少 5 小時永續發展相關培訓。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '年度進修概況',
        fields: [
          { id: 'training_purpose', type: 'textarea', rows: 3, label: '進修目的', placeholder: '本公司每年安排董事進修課程，提高在公司治理、經濟、環境和社會等議題上的知識，增加董事會面對風險之管理能力。' },
          { id: 'report_year', type: 'text', label: '報告年度', placeholder: '2024' },
          { id: 'total_hours', type: 'number', label: '全體董事總進修時數 (小時)', placeholder: '112' },
          { id: 'avg_hours', type: 'number', label: '平均每位董事進修時數 (小時)', placeholder: '11' },
          { id: 'annual_report_ref', type: 'text', label: '股東會年報參考', placeholder: 'ABC 公司年報第 33 頁。' },
        ]
      },
      {
        title: '董事參與永續發展相關進修情形',
        fields: [
          {
            id: 'training_list',
            label: '進修課程列表',
            type: 'list',
            buttonLabel: '新增進修課程',
            itemFields: [
              { id: 'type', label: '類型', type: 'select', options: ['線上課程', '實體課程', '論壇/研討會'], placeholder: '線上課程' },
              { id: 'date', label: '日期', type: 'text', placeholder: '2024/02/13' },
              { id: 'name', label: '課程/研討會名稱', type: 'text', placeholder: '永續發展新政策' },
              { id: 'hours', label: '時數 (小時)', type: 'number', placeholder: '3' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-2-03-2-1',
    title: '2.03.2.1 成員及多元化',
    description: `揭露董事會的組成與多元化政策。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-9</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">治理結構及組成</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-9 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司董事會為最高治理單位，下設審計委員會、薪酬委員會及永續發展委員會。審計委員會負責財務報告、內部控制及審計相關事務，薪酬委員會則負責董事及高級管理層的薪酬政策和方案，永續發展委員會則致力於公司在環境保護和社會責任方面的策略與實踐，亦負責決策和監督管理本公司對經濟、環境和人群之衝擊。</p>
            <p>董事會由具備多元背景的成員組成，現有 9 名董事，包括 3 名獨立董事，占比為33.33%。獨立董事的選任依據嚴格的標準，確保其能夠在不受任何外部影響或利益衝突的情況下進行獨立判斷，並且納入產、學界風險衝擊、環境保護、財務會計等專家。董事會成員的任期一般為三年，連選得連任。每位成員均具有豐富的專業背景和行業經驗，如財務、法律、環境科學和社會責任等方面的能力，部分董事承擔外部重要職位及承諾，這些職位包括其他公司的董事會成員和學術機構的顧問等。本公司重視多元化和包容性，董事會成員在性別、年齡、種族與專業上呈現出多元性，其中女性董事佔 4 席，占比為 44.44%。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">405-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">治理單位與員工的多元化</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 405-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司致力於提升治理單位與員工的多元化，促進包容性的工作環境，並積極落實多元化管理策略。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '董事會組成',
        fields: [
          { id: 'term_start_date', label: '本屆董事會任期 (起)', type: 'text', placeholder: '2023 年 06 月 27 日' },
          { id: 'term_end_date', label: '本屆董事會任期 (迄)', type: 'text', placeholder: '2026 年 6 月 26 日' },
          { id: 'total_directors', label: '董事會席次', type: 'number', placeholder: '10' },
          { id: 'independent_directors', label: '獨立董事席次', type: 'number', placeholder: '3' },
          { id: 'female_directors', label: '女性董事席次', type: 'number', placeholder: '3' },
          { id: 'female_director_percentage', label: '女性董事比例 (%)', type: 'number', placeholder: '30' },
          { id: 'annual_report_ref', label: '詳細資料參考', type: 'text', placeholder: '個別成員之詳細資料(例如性別、年齡、兼任本公司或其他公司職務等)，請詳股東會年報第 89 頁。' },
        ]
      },
      {
        title: '董事會成員結構',
        fields: [
          { id: 'male_director_percent', label: '男性董事比例 (%)', type: 'number', placeholder: '70' },
          { id: 'female_director_percent_stat', label: '女性董事比例 (%)', type: 'number', placeholder: '30' },
          { id: 'age_under_29_percent', label: '年齡-29歲(含)以下比例 (%)', type: 'number', placeholder: '10' },
          { id: 'age_30_50_percent', label: '年齡-30-50歲比例 (%)', type: 'number', placeholder: '60' },
          { id: 'age_over_51_percent', label: '年齡-51歲(含)以上比例 (%)', type: 'number', placeholder: '30' },
        ]
      }
    ]
  },
  {
    id: 'form-2-03-2-2',
    title: '2.03.2.2 運作情形',
    description: `說明董事會的運作頻率與出席狀況。`,
    griReference: `<p>本章節為實務上必要之說明，對應至 GRI 2-9 (治理結構及組成) 的精神。</p>`,
    groups: [
      {
        title: '董事會運作情形',
        fields: [
          { id: 'operations_description', label: '運作質化說明', type: 'textarea', rows: 8, placeholder: '為落實公司治理並提升董事會功能，ABC 公司致力於建立績效目標以加強董事會的運作效率。透過董事會績效評估、董事會成員的多元組織架構，以及設置公司治理主管，積極強化董事會的職能。\n為確保董事會監督的獨立性，對於涉及董事利害關係的議案，相關董事均進行利益迴避，未參與討論及表決，亦未代理其他董事參與表決。\n董事會主要負責監督經營團隊的運作管理，以確保公司妥善營運並持續成長。為落實 ABC 公司 ESG 政策及「關心生活、善用資源、貢獻社會」的企業願景，本公司於 2024 年修訂了「公司治理實務守則」和「防範內線交易管理辦法」，以進一步提升公司治理績效。' },
          { id: 'has_liability_insurance', label: '是否為董事投保責任險', type: 'select', options: ['是', '否'], placeholder: '是' },
          { id: 'meeting_principle', label: '召開原則', type: 'text', placeholder: '本公司董事會至少每季召開 1 次' },
          { id: 'report_year', label: '報告年度', type: 'text', placeholder: '2024' },
          { id: 'regular_meetings_count', label: '董事常會次數', type: 'number', placeholder: '7' },
          { id: 'special_meetings_count', label: '臨時董事會議次數', type: 'number', placeholder: '0' },
          { id: 'attendance_rate', label: '平均出席率 (%)', type: 'number', placeholder: '98' },
        ]
      }
    ]
  },
  {
    id: 'form-2-03-2-3',
    title: '2.03.2.3 提名與遴選',
    description: `說明董事成員的提名與遴選制度。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-10</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位的提名與遴選</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-10 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司之最高治理單位為董事會，由股東會選舉產生。董事提名程序考量多元性、獨立性及與組織衝擊相關之能力，以確保董事會成員組成能有效因應公司發展及永續經營。</p>
            <p>本公司提名委員會負責董事候選人資格審查，並向股東會提出建議名單。提名委員會由獨立董事組成，以確保遴選過程之客觀性與獨立性。董事候選人之評估標準涵蓋專業知識、產業經驗、領導能力、誠信正直及獨立判斷能力等面向，評估過程亦參酌利害關係人之觀點，包括股東、員工、客戶及供應商等，以了解候選人是否能兼顧各方利益，並促進公司永續發展。</p>
            <p>為確保董事會成員多元性，本公司鼓勵不同性別、年齡、背景及專業領域之人士參與董事會。同時，為維護董事會獨立性，本公司訂有獨立董事席次比例及獨立性判斷標準，以確保董事會成員能獨立行使職權，不受外界干擾。</p>
            <p>此外，考量本公司業務特性，董事候選人於再生能源產業之相關經驗亦為重要評估項目。具備相關能力之董事成員有助於公司掌握產業趨勢、評估投資風險及制定永續發展策略。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '提名與遴選政策',
        fields: [
          { id: 'nomination_system', label: '提名制度', type: 'text', placeholder: '本公司董事成員採候選人提名制，由股東會就候選人名單選任 10 人' },
          { id: 'director_term_years', label: '董事任期 (年)', type: 'number', placeholder: '3' },
          { id: 'selection_criteria', label: '提名及遴選標準', type: 'textarea', rows: 4, placeholder: 'ABC 公司依據提名人選的學經歷、獨立董事意見、《董事選舉辦法》及《公司治理守則》等相關規範，並考量提名人選的多元性、獨立性、應對組織衝擊的能力及利害關係人的意見，經董事會審查後，候選人名單將提交股東會投票選任。此外，依據《公司法》規定，持有本公司已發行股份總數百分之一以上的股東，得以書面形式向公司提出董事候選人名單。' },
        ]
      }
    ]
  },
  {
    id: 'form-2-03-2-4',
    title: '2.03.2.4 利益迴避',
    description: `說明公司的利益迴避政策與執行情況。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-11</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">最高治理單位的主席</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-11 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>董事會為本公司最高治理單位，由董事長擔任主席，並領導董事會制訂與監督公司各項業務之執行。最高管理階層則為執行長兼總經理，負責本公司各項業務推展與政策執行，本公司董事長與總經理非由同一人擔任，總經理並非董事成員。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-15</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">利益衝突</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-15 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司訂有「董事與經理人誠信經營準則」，嚴格遵守利益迴避與反貪腐原則，當議案涉及上開規章中訂定董事自身或其代表之法人有自行迴避事項或其自身利害可能損及公司利益者，董事必須自行迴避，不得加入討論及表決，亦不得代理其他董事行使表決權，若發生利益衝突，公司將立即啟動相關調查處理機制，以確保公司決策不受影響。</p>
            <p>董事會成員須定期揭露其在其他企業董事會的任職情況、與供應商或其他利害關係人的交叉持股狀況，以及是否存在具控制力的股東，同時為確保資訊揭露的完整性及正確性，公司設有專責單位定期審查相關資訊，董事會成員亦須簽署聲明，確認其所提供資訊的真實性。此外，公司亦定期向利害關係人揭露相關資訊於年報中，以確保資訊透明，維護公司及所有利害關係人的權益。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '利益迴避政策',
        fields: [
          { id: 'chair_and_ceo', label: '董事長與總經理兼任情況', type: 'textarea', rows: 2, placeholder: '本公司董事長無身兼高階管理階層職位。' },
          { id: 'conflict_of_interest_policy', label: '利益迴避規定', type: 'textarea', rows: 8, placeholder: 'ABC 公司之董事依據《公司章程》、《董事會議事規則》及相關法令行使職權。根據《董事會議事規則》的利益迴避規定，對於涉及自身或其代表法人有利害關係的會議事項，董事應在當次會議上說明其利害關係的重要內容。如該利害關係可能損害公司利益，董事不得參與討論及表決，並應予迴避，且不得代理其他董事行使表決權；相關董事姓名、重要內容說明及迴避情形均載明於會議記錄。' },
          { id: 'conflicts_occurred_count', label: '報告年度發生利益衝突議案數', type: 'number', placeholder: '0' },
          { id: 'conflict_info_disclosure', label: '利益衝突相關資訊揭露', type: 'text', placeholder: '至於與其他利害關係人之交叉持股情況或具控制力股東及關係人的相關資訊，均已在公開資訊觀測站、公司網站或年報第 87 頁和第 91 頁揭露。' },
        ]
      }
    ]
  },
  {
    id: 'form-2-03-2-5',
    title: '2.03.2.5 薪酬政策',
    description: `說明董事及高階管理層的薪酬政策、決定流程與績效連結。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-19</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">薪酬政策</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-19 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">董事薪酬政策</h5>
            <p>本公司依訂有董事薪酬政策，董事會成員薪酬結構包含董事酬勞、董事報酬及交通費等。董事酬勞依《公司章程》第 31 條之 1 規定，每年按扣除分配董事及員工酬勞前之稅前利益，扣除累積虧損後，提撥不高於 0.5%。董事報酬則考量其對公司營運參與程度、監督公司永續發展之責任等項目，予以評核並提報給薪酬委員會審核。董事會成員不參與公司員工持股計畫或其他股票獎勵計畫，且於離任時，除依法令規定之給付外，不另行提供額外離職金或其他補償。本公司無設置董事會酬金索回機制及退休福利機制。</p>
            <h5 class="font-semibold mt-2">高階管理階層薪酬政策</h5>
            <p>本公司針對高階管理階層訂有相關薪酬政策，固定薪酬依照職位職責、績效及能力而訂定；變動薪酬主要為年度績效酬勞，主要與業務績效指標、永續發展目標達成狀況及個人績效評估結果緊密連結。其中，永續發展目標包含 ESG 三個面向，包含減碳管理、水資源管理、供應鏈管理、法規遵循等方面，並依其職位調整比重，透過公司與經理人利益結合，使企業永續成為共同目標；股票獎勵包含股票選擇權及限制性股票，激勵高階管理階層關注公司長期價值創造。另本公司針對高階管理基層設有薪酬索回機制，當發生財務重述或違反法規情事，可追回已發放之績效獎金或股票獎勵。退休福利方面，高階管理階層與全體員工均享有相同之退休金提撥比例，確保全體員工退休保障。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-20</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">薪酬決定流程</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-20 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司設有獨立薪酬委員會，由獨立董事組成，專責監督薪酬決定流程，確保客觀公正。委員會每年一次定期與股東及員工代表進行溝通，廣泛蒐集各方意見，並將其納入薪酬政策的考量。薪酬政策完成擬定提報於股東會供股東檢視，經股東投票核准後方可實施。此外，本公司亦聘請第三方獨立機構擔任薪酬顧問，在制定薪酬方案時提供專業建議，確保薪酬政策符合市場趨勢及公司發展策略。2024 年度股東會上，股東對於薪酬政策及相關提案的投票結果皆獲得超過 95%支持，顯示絕大多數股東認可本公司現行之薪酬制度。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-21</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">年度總薪酬比率</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-21 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
             <table class="w-full text-sm my-2 border-collapse">
                <thead>
                    <tr>
                        <th class="${griThStyles}"></th>
                        <th class="${griThStyles}">最高薪酬與年度總薪酬中位數之比率</th>
                        <th class="${griThStyles}">最高薪酬年總收入增加之百分比與年度總薪酬增加百分比中位數之比率</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td class="${griTdStyles}">臺灣</td><td class="${griTdStyles}">25.10</td><td class="${griTdStyles}">3.24</td></tr>
                </tbody>
             </table>
            <p class="text-xs">註：本公司薪酬最高的個人為總經理。</p>
            <p class="text-xs">註：統計對象以 2024 年度全年在職且完整支領薪酬者為基準。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '1. 董事會薪酬結構與薪酬決定流程',
        fields: [
          { id: 'director_compensation_process', label: '董事薪酬決定流程', type: 'textarea', rows: 3, placeholder: 'ABC 公司董事薪酬包含現金報酬(固定)、董事酬勞(變動)、認股權、分紅入股、退休福利或離職給付及各項津貼等，由薪酬委員會參考同業水準及董事個人績效，作為調整個人薪酬之依據。' },
          { id: 'director_compensation_items', label: '董事薪酬項目', type: 'textarea', rows: 3, placeholder: '除固定薪資、退職退休金外，另依各項績效指標達成情形計算績效獎金。2024 年董事之酬金、董事酬金級距表及發放標準請參考本公司 2024 年年報第 45 頁。' },
          { id: 'executive_compensation_process', label: '高階管理階層薪酬制度', type: 'textarea', rows: 4, placeholder: 'ABC 公司高階管理階層薪酬制度由薪酬委員會提請建議予董事會，並由董事會核定。除固定薪資、退職退休金外，另依各項績效指標達成情形計算績效獎金，高階管理階層之退職制度與其他員工相同。2024 年高階管理階層之薪資、級距表請參考 ABC 公司 2024 年年報第 50 頁。' },
          { id: 'clawback_policy', label: '索回機制', type: 'textarea', rows: 3, placeholder: '為確保公司永續及誠信經營，依本公誠心經營守則規定，董事及任何員工如因發生弊端而受懲處時，原核定之薪酬或獎勵應予徹銷，並依相關規定收回已領之獎金。' },
          { id: 'esg_linkage', label: '薪酬與永續績效的連結', type: 'textarea', rows: 4, placeholder: '本公司亦將 ESG 策略目標納入董事變動薪酬的評量項目之一。為鼓勵並肯定高階管理階層對於永續發展之努力與成果，本公司訂定 ESG 績效獎金制度，針對其個人對 ESG 議題的參與程度及部門 ESG 目標的達成情形計算 ESG 績效獎金。' },
          { id: 'severance_policy', label: '離職與退休政策', type: 'textarea', rows: 3, placeholder: '本公司董事與高階管理階層之離職預告期係依照當地政府法規而定，通知天數與離職金計算方式皆與其他員工無異，且除離職金外，並不會發放其他款項或實物福利予離職之董事及高階管理階層。' },
        ]
      },
      {
        title: '2. 薪酬比率',
        fields: [
          { id: 'ratio_report_year', label: '報告年度', type: 'text', placeholder: '2024' },
          { id: 'highest_to_median_ratio', label: '最高個人總薪酬 vs. 總薪酬中位數比率', type: 'number', placeholder: '150' },
          { id: 'increase_percentage_ratio', label: '最高個人總薪酬增加百分比 vs. 總薪酬中位數增加百分比比率', type: 'number', placeholder: '2.5' },
          { id: 'ratio_background_info', label: '比率背景資訊說明', type: 'textarea', rows: 4, placeholder: '最高薪酬為總經理，薪酬結構包含基本工資、績效獎金、股票期貨及其它長期激勵措施，而中位數薪酬主要由基本工資和年終獎金構成。' },
        ]
      }
    ]
  },
  {
    id: 'form-2-03-3',
    title: '2.03.3 功能性委員會結構及運作情形',
    description: `揭露各功能性委員會（如薪酬、審計委員會）的結構與運作。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-9</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">治理結構及組成</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司董事會為最高治理單位，下設審計委員會、薪酬委員會、及永續發展委員會。審計委員會負責財務報告、內部控制及審計相關事務，薪酬委員會則負責董事及高級管理層的薪酬政策和方案，永續發展委員會致力於公司在環境保護和社會責任方面的策略與實踐，亦負責決策和監督管理本公司對經濟、環境和人群之衝擊。</p>
            <p>董事會由具備多元背景的成員組成，現有 9 名董事，包括 3 名獨立董事，占比為 33.33%，4 名女性董事，占比為 44.44%。獨立董事的選任依據嚴格的標準，確保其能夠在不受任何外部影響或利益衝突的情況下進行獨立判斷，並且納入產、學界風險衝擊、環境保護、財務會計等專家。治理單位成員的任期一般為三年，連選得連任。每位成員均具有豐富的專業背景和行業經驗，如財務、法律、環境科學和社會責任等方面的能力，部分董事承擔外部重要職位及承諾，這些職位包括其他公司的董事會成員和學術機構的顧問等。本公司重視多元化和包容性，治理單位成員在性別、年齡、種族與專業上呈現出多元性，其中女性董事比例達 40%。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '功能性委員會總覽',
        fields: [
            { id: 'committee_term_info', type: 'textarea', rows: 2, label: '任期資訊', placeholder: '本屆功能性委員會任期均為 2023 年 6 月 27 日至 2026 年 6 月 25 日，個別成員詳細資料委員會運作情形請詳股東會年報第 112 頁。'}
        ]
      },
      {
        title: '薪資報酬委員會',
        fields: [
            { id: 'comp_committee_composition', type: 'textarea', rows: 3, label: '組成與職責', placeholder: '薪資報酬委員會由獨立董事擔任召集人，成員共 4 位（其中 2 位為獨立董事）負責協助董事會訂定董事及經理人的績效評估與報酬的政策、制度、標準和結構。' },
            { id: 'comp_committee_meetings_count', label: '2024年會議次數', type: 'number', placeholder: '2' },
        ]
      },
      {
        title: '審計委員會',
        fields: [
            { id: 'audit_committee_composition', type: 'textarea', rows: 3, label: '組成與職責', placeholder: '審計委員會由全體獨立董事組成，每季至少召開一次常會。該委員會的運作目的是監督公司財務報表的真實表達、公司內部控制的有效實施、公司法令遵循情況、公司對現存或潛在風險的管控，以及簽證會計師的選任或解任、獨立性與績效等。' },
            { id: 'audit_committee_meetings_count', label: '2024年會議次數', type: 'number', placeholder: '4' },
        ]
      },
       {
        title: '永續發展委員會',
        fields: [
            { id: 'sustainability_committee_composition', type: 'textarea', rows: 3, label: '組成與職責', placeholder: '永續委員會由獨立董事擔任召集人，積極履行董事會賦予的相關職權，包括：推動及強化公司治理與誠信經營制度、推動及發展企業永續發展相關事項，以及督導其他經董事會決議的永續發展工作事項。' },
            { id: 'sustainability_committee_meetings_count', label: '2024年會議次數', type: 'number', placeholder: '2' },
        ]
       }
    ]
  },
  {
    id: 'form-2-04',
    title: '2.04 其他',
    description: '本章節用於補充「永續經營」相關的其他資訊。',
    groups: [
        {
            title: '其他資訊',
            fields: [
                { id: 'other_info_2_04', label: '補充說明', type: 'textarea', rows: 10, placeholder: '請在此填寫其他相關資訊。' }
            ]
        }
    ]
  }
];

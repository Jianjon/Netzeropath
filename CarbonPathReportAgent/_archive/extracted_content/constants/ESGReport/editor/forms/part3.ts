import type { DataForm } from '../../../types';

const griTableStyles = "w-full text-sm my-2 border-collapse border border-gray-300";
const griThStyles = "border border-gray-300 p-2 text-left font-semibold bg-gray-100";
const griTdStyles = "border border-gray-300 p-2";

export const FORMS_PART_3: DataForm[] = [
  {
    id: 'form-3-01',
    title: '3.01 利害關係人議合',
    description: `說明如何鑑別利害關係人，以及與其溝通互動的方式。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-29</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">利害關係人的溝通管道</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司致力於與多元的利害關係人群體進行開放、透明的溝通，通過溝通和合作，企業能了解並回應各方需求，共同創造共享價值。</p>
            <p>本公司依據國際標準 AA1000 利害關係人議合原則，採用五大面向評估方法，考量責任、影響力、張力、多元觀點及依賴性，鑑別與排序利害關係人之關係程度，並透過永續小組與各部門主管及員工進行調查，了解各利害關係人的關注議題。2024 年鑑別結果以主管機關、員工、股東、客戶、供應商、媒體、非營利團體等 7 類，為本公司重要利害關係人與優先溝通對象。利害關係人鑑別結果及溝通情形經由永續發展委員會確認，並已於 2025 年 1 月 16 日向董事會報告。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '鑑別利害關係人',
        fields: [
          { id: 'stakeholder_identification_methodology', label: '鑑別方法論', type: 'textarea', rows: 4, placeholder: 'ABC 公司參考 AA1000 SES 利害關係人議合標準(2015)（Stakeholder Engagement Standard, AA1000 SES 2015）」的依賴程度(Dependency)、責任度(Responsibility)、急迫性(Tension)、影響力(Influence)及多元觀點(Diverse Perspectives)等五大原則，判斷對本公司具有影響性及受本公司影響的團體或組織。' },
          { id: 'stakeholder_groups', label: '利害關係人群體', type: 'textarea', rows: 3, placeholder: '經鑑別與本公司直接相關的利害關係人分別為員工、股東/投資人、主管機關、社區鄰里、供應商、客戶。' },
          { id: 'stakeholder_engagement_description', label: '溝通與議合說明', type: 'textarea', rows: 3, placeholder: '為了瞭解及回應利害關係人關注的事項，我們提供不同的溝通管道與利害關係人溝通與議合，讓利害關係人能夠隨時提出意見，以瞭解不同利害關係人所關心的永續議題並給予回應。' },
        ]
      },
      {
        title: '各利害關係人溝通機制及關注議題',
        fields: [
          {
            id: 'stakeholder_communication_list',
            label: '溝通機制列表',
            type: 'list',
            buttonLabel: '新增利害關係人類別',
            itemFields: [
              { id: 'stakeholder_type', label: '利害關係人', type: 'text', placeholder: '員工' },
              { id: 'relationship', label: '關係說明', type: 'text', placeholder: '公司運營重要資產' },
              { id: 'channel', label: '溝通管道', type: 'text', placeholder: '員工大會、內部MAIL、敬業調查、電子公佈欄' },
              { id: 'frequency', label: '溝通頻率', type: 'text', placeholder: '每季' },
              { id: 'key_topics', label: '主要關注議題', type: 'text', placeholder: '職業安全衛生、薪資報酬、人力資源發展' },
              { id: 'responsible_unit', label: '負責單位', type: 'text', placeholder: '人力資源部門' },
              { id: 'outcome', label: '溝通結果', type: 'text', placeholder: '各工會辦會議、平均教育訓練時數達 46 小時、0 起重大職業災害' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-3-02',
    title: '3.02 決定重大主題的流程',
    description: `詳細描述重大性分析的流程，從了解組織脈絡、鑑別衝擊、排序到最終確定。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">3-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">決定重大主題的流程</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">重大性主題評估</h5>
            <p>本公司參考 AA1000 當責性四大原則：重大性、包容性、回應性及衝擊性，並依循GRI3：重大主題 2021，進一步評估重大主題在經濟、環境、人權等方面衝擊的顯著性，執行步驟如下：</p>
            <ol class="list-decimal list-inside space-y-2">
              <li><strong>了解組織脈絡</strong><br>本公司考量企業的營運要項、營運重點資源、企業持續營運要點，供應鏈及價值鏈的各個環節，同時關注國際永續趨勢以及國外投資評比機構對產業之關注議題，最終彙整出涵蓋 8 個治理面向、6 個社會面向及 5 個環境面向共 15 項永續議題。</li>
              <li><strong>鑑別衝擊並評估顯著性</strong><br>根據前項步驟識別出之永續議題清單，ABC 公司進一步對各永續議題評估實際與潛在之正面及負面衝擊
                <ul class="list-disc list-inside ml-4">
                    <li>實際或潛在的正面衝擊可能發生於企業對該永續議題有相關管理政策並落實而產生良好或顯著績效時，為永續發展在經濟、環境、社會所產生之正面影響</li>
                    <li>實際或潛在的負面衝擊可能發生於企業對該永續議題未執行或執行未盡良善管理時，企業整體營運對外部經濟、環境、社會所產生之負面影響</li>
                </ul>
              </li>
              <li><strong>排定衝擊優先順序</strong><br>本公司針對利害關係人發送問卷並經統計及整合內外部結果，將正面及負面衝擊發生可能性及衝擊程度進行統計，分別計算平均數並排序，有效評估各議題對公司營運的重要性。</li>
            </ol>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '步驟一、了解組織脈絡',
        fields: [
          { id: 'step1_context_method', label: '永續議題清單決定方式', type: 'textarea', rows: 3, placeholder: 'ABC 公司考量企業的營運要項、營運重點資源、企業持續營運要點，供應鏈及價值鏈的各個環節，同時關注國際永續趨勢以及國外投資評比機構對產業之關注議題...' },
          { id: 'step1_gov_topics_count', label: '治理面向永續議題數量', type: 'number', placeholder: '8' },
          { id: 'step1_social_topics_count', label: '社會面向永續議題數量', type: 'number', placeholder: '6' },
          { id: 'step1_env_topics_count', label: '環境面向永續議題數量', type: 'number', placeholder: '5' },
          { id: 'step1_total_topics_count', label: '總永續議題數量', type: 'number', placeholder: '19' },
        ]
      },
      {
        title: '步驟二、鑑別衝擊並評估顯著性',
        fields: [
          { id: 'step2_impact_assessment_description', label: '衝擊評估說明', type: 'textarea', rows: 2, placeholder: '根據前項步驟識別出之永續議題清單，ABC 公司進一步對各永續議題評估實際與潛在之正面及負面衝擊。' },
          { id: 'step2_positive_impact_def', label: '正面衝擊定義', type: 'textarea', rows: 3, placeholder: '■ 實際或潛在的正面衝擊可能發生於企業對該永續議題有相關管理政策並落實而產生良好或顯著績效時，為永續發展在經濟、環境、社會所產生之正面影響' },
          { id: 'step2_negative_impact_def', label: '負面衝擊定義', type: 'textarea', rows: 3, placeholder: '■ 實際或潛在的負面衝擊可能發生於企業對該永續議題未執行或執行未盡良善管理時，企業整體營運對外部經濟、環境、社會所產生之負面影響' },
        ]
      },
      {
        title: '步驟三、排定衝擊優先順序',
        fields: [
          { id: 'step3_prioritization_method', label: '排序方法說明', type: 'textarea', rows: 3, placeholder: 'ABC 公司針對利害關係人發送問卷並經統計及整合內外部結果，將正面及負面衝擊發生可能性及衝擊程度進行統計，分別計算平均數並排序，有效評估各議題對公司營運的重要性。' },
          {
            id: 'positive_impact_assessment_list',
            label: '正面衝擊評估列表',
            type: 'list',
            buttonLabel: '新增正面衝擊議題',
            itemFields: [
              { id: 'topic', label: '永續議題', type: 'text' },
              { id: 'likelihood', label: '發生可能性', type: 'number' },
              { id: 'impact_level', label: '衝擊程度', type: 'number' },
              { id: 'average_score', label: '平均分數', type: 'number' },
            ]
          },
          {
            id: 'negative_impact_assessment_list',
            label: '負面衝擊評估列表',
            type: 'list',
            buttonLabel: '新增負面衝擊議題',
            itemFields: [
              { id: 'topic', label: '永續議題', type: 'text' },
              { id: 'likelihood', label: '發生可能性', type: 'number' },
              { id: 'impact_level', label: '衝擊程度', type: 'number' },
              { id: 'average_score', label: '平均分數', type: 'number' },
            ]
          },
          { id: 'step3_ranking_chart_placeholder', label: '永續議題排序結果圖表', type: 'textarea', rows: 2, placeholder: '【以圖表說明永續議題排序結果】', description: '目前暫不支援圖片上傳，請先以文字描述或於最終排版時加入。' },
        ]
      },
      {
        title: '步驟四、確定重大主題',
        fields: [
          { id: 'step4_finalization_method', label: '確定方法說明', type: 'textarea', rows: 4, placeholder: 'ABC 公司根據分析方法的流程，整併永續議題衝擊的顯著程度以及利害關係人關注度，歸納出 ABC 公司共 10 項重大主題。' },
          { id: 'step4_final_topics', label: '鑑別出的重大主題', type: 'textarea', rows: 3, placeholder: '包括治理面向的誠信治理、產品創新及研發、產品品質與安全及供應鏈管理；環境面向的溫室氣體管理及減碳、能源管理及循環經濟，已及社會面向的職場健康安全、人才培育及人權保護。' },
          { id: 'step4_action_plan', label: '後續行動說明', type: 'textarea', rows: 2, placeholder: 'ABC 公司將針對重大主題擬定相對應的政策及目標，並規劃實際行動時所應對的方案。' },
          {
            id: 'step4_topic_ranking_list',
            label: '永續議題排序列表',
            type: 'list',
            buttonLabel: '新增議題排序項目',
            itemFields: [
              { id: 'topic', label: '永續議題', type: 'text', placeholder: '誠信治理' },
              { id: 'positive_rank', label: '正向排序', type: 'number', placeholder: '3.83' },
              { id: 'negative_rank', label: '負向排序', type: 'number', placeholder: '3.41' },
              { id: 'is_material', label: '選定為重大主題', type: 'select', options: ['是', '否'] },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-3-03',
    title: '3.03 重大主題列表',
    description: `呈現最終鑑別出的重大主題清單及其與前一年度的變化。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">3-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">重大主題列表</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">重大主題列表</h5>
            <p>彙整衝擊指數與利害關係人關注議題，以雙重重大性原則挑選出 19 項重大主題，包含：</p>
            <ul class="list-disc list-inside">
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
            <p>本公司 2024 年重大主題與前一年相比新增供應鏈管理及人權保護。除了外部利害關係人關注度提升外，產業及工會在此兩項議題也提升關注，而衝擊評估結果恰好反映出國內外的重視，因此由原本 17 項重大主題，調整為 19 項重大主題。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '重大主題列表 (GRI 3-2)',
            fields: [
                { id: 'material_topics_summary', type: 'textarea', rows: 4, label: '重大主題歸納說明', placeholder: '彙整衝擊指數與利害關係人關注議題，以雙重重大性原則挑選出 19 項重大主題，包含：\n- 誠信治理\n- 產品創新及研發\n- 產品品質與安全\n- 供應鏈管理\n- 能源管理\n- 溫室氣體管理及減碳\n- 循環經濟\n- 職場健康安全\n- 人才培育\n- 人權保護' },
                { id: 'topics_added', type: 'text', label: '新增重大主題', placeholder: '供應鏈管理及人權保護' },
                { id: 'topics_removed', type: 'text', label: '刪除重大主題', placeholder: '無' },
                {
                    id: 'material_topics_comparison_list',
                    label: '重大主題清單與變動說明',
                    type: 'list',
                    buttonLabel: '新增主題項目',
                    itemFields: [
                        { id: 'current_year_topic', label: '本年度重大主題', type: 'text', placeholder: '供應鏈管理' },
                        { id: 'previous_year_topic', label: '前一年度重大主題', type: 'text', placeholder: '無' },
                        { id: 'change_description', label: '變動說明', type: 'text', placeholder: '新增重大主題' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-3-04',
    title: '3.04 重大主題之管理',
    description: `說明針對各重大主題的管理方針。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-23</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">政策承諾</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-23 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">商業行為準則</h5>
            <p>本公司將責任商業行為視為企業永續經營的基石，訂有「誠信經營守則」，要求所有員工、供應商、董事及經理人執行職務應恪遵誠信經營原則，除每年需於線上重新點閱守則內容外，新進人員皆需簽署誠信守則聲明書。本公司內部稽核室定期查核各部門遵循情形，確保無任何違反誠信道德或貪腐及賄賂之情事，每年將擇定一廠區進行盡職調查評估不誠信行為風險，同時設有匿名檢舉專線，鼓勵並保護員工舉報內部不正當之行為。</p>
            <h5 class="font-semibold mt-2">人權政策</h5>
            <p>本公司恪守全球各營運據點所在地法規，致力維護員工基本人權，支持並遵循世界人權宣言（Universal Declaration of Human Rights, UDHR）、聯合國全球盟約(Global Compact)、國際勞工組織（International Labor Organization, ILO）、責任商業聯盟(Responsible Business Alliance, RBA)等國際公認之人權公約及保護準則，訂定「人權政策」，適用集團所有企業，以公平、合理、友善地對待及尊重所有員工，包含正職人員、臨時員工、外籍移工、實習生、約聘人員等。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-24</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">嵌入政策承諾</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-24 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司致力於將責任商業行為融入企業 DNA。永續發展委員會，由董事長親自領導，負責監督所有商業行為政策的執行。各部門主管則負責日常的政策實踐，並定期向永續發展委員會匯報。委員會每季召開會議，檢視各項政策的執行成效，並針對新興議題進行討論。此外，公司亦設有跨部門工作小組，促進各部門在責任商業行為議題上的協作與溝通。</p>
            <p>我們的政策承諾不僅與整體風險管理系統緊密結合，更融入各項決策流程，如在採購決策中將供應商的永續表現納入評估標準；內部稽核團隊定期檢視各項營運活動是否符合政策承諾；績效獎勵制度亦與責任商業行為的實踐緊密連結，鼓勵員工在日常工作中融入永續思維。</p>
            <p>在商業夥伴關係上，我們要求所有供應商簽署並遵守本公司《供應商行為準則》，包含誠信經營及人權相關規範，並透過定期的審核與訪廠，確保其符合永續標準。我們亦積極協助供應商提升永續能力，透過舉辦培訓課程、分享最佳實務等方式，共同打造更具韌性的供應鏈。</p>
            <p>此外，本公司提供全體員工多元化的永續培訓課程，內容涵蓋人權、勞工權益、環境保護等面向。所有新進員工皆須參與基礎課程，各部門主管則須定期參與進階課程。我們透過線上學習平台、實體工作坊等多元形式，確保所有員工皆能持續提升永續知識與技能。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">3-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">重大主題管理</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 3-3 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
             <p>本公司依照各項重大議題的衝擊性質，制定對應的政策與管理行動，由專責單位負責追縱政策與策略執行之有效性，並訂定指標目標，定期檢視目標達成率。以下按照各重大議題，分別說明其管理措施</p>
             <h5 class="font-semibold">職業安全衛生</h5>
             <p><strong>衝擊說明:</strong> 制定完整的職業安全管理措施，可以降低職災發生率與職安風險，保障工作者的職業健康與安全。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '重大主題管理方針',
            description: '本公司依照各項重大議題的衝擊性質，制定對應的政策與管理行動，由專責單位負責追縱政策與策略執行之有效性，並訂定指標目標，定期檢視目標達成率。以下按照各重大議題，分別說明其管理措施。',
            fields: [
                {
                    id: 'management_approach_list',
                    label: '各重大主題管理措施',
                    type: 'list',
                    buttonLabel: '新增重大主題管理說明',
                    itemFields: [
                        { id: 'topic_name', label: '重大主題名稱', type: 'text', placeholder: '職業安全衛生' },
                        { id: 'impact_description', label: '衝擊說明', type: 'textarea', rows: 3, placeholder: '制定完整的職業安全管理措施，可以降低職災發生率與職安風險，保障工作者的職業健康與安全。' },
                        { id: 'policy_name', label: '政策名稱', type: 'text', placeholder: '職業安全衛生政策' },
                        { id: 'approval_level', label: '核准層級', type: 'text', placeholder: '執行長' },
                        { id: 'target_audience', label: '規範對象', type: 'text', placeholder: '員工' },
                        { id: 'management_actions', label: '管理行動', type: 'textarea', rows: 4, placeholder: '1. 建立 ISO 45001 職業安全衛生管理系統\n2. 制定職業安全衛生管理方針，並透過宣導或開辦課程佈達相關管理措施\n3. 承攬商到廠前須完成教育訓練，並且按照管理指導書完成作業' },
                        { id: 'tracking_process', label: '追蹤行動有效流程', type: 'textarea', rows: 4, placeholder: '1. 定期辦理 ISO 45001 第三方查證\n2. 每季召開安全衛生委員會，檢討安全衛生管理成效\n3. 不定期稽核承攬商作業，若有缺失須追蹤改善結果' },
                        { id: 'short_term_goal', label: '短期目標', type: 'text', placeholder: '可記錄事故率低於產業 3 年平均值' },
                        { id: 'mid_term_goal', label: '中期目標', type: 'text', placeholder: '可記錄事故率低於產業 3 年平均值 1/2 以下' },
                        { id: 'long_term_goal', label: '長期目標', type: 'text', placeholder: '可記錄事故率低於產業 3 年平均值 1/3 以下' },
                    ]
                }
            ]
        }
    ]
  }
];

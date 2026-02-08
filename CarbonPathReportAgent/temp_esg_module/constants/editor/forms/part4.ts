import type { DataForm } from '../../../types';

const griTableStyles = "w-full text-sm my-2 border-collapse border border-gray-300";
const griThStyles = "border border-gray-300 p-2 text-left font-semibold bg-gray-100";
const griTdStyles = "border border-gray-300 p-2";

export const FORMS_PART_4: DataForm[] = [
  {
    id: 'form-4-01',
    title: '4.01 經濟績效',
    description: `說明公司的經濟表現、退休金計畫及政府財務援助情況。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">201-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">組織所產生及分配的直接經濟價值</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司 2024 年合併營收總額為新臺幣 1,000 億元，較 2023 年成長 5.23%，其他財務績效說明與分析，可詳閱本公司合併財報。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">201-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">確定給付制義務與其他退休計畫</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">員工退休金制度</h5>
            <p>本公司遵循各地相關退休法規，致力於保障員工的退休權益，確保員工退休後能夠享有穩定的生活保障。針對員工的退休或終止勞雇關係，公司依法協助過渡，並針對資深主管設有回聘顧問制度，以減少員工在退休後的生活衝擊。</p>
            <h5 class="font-semibold mt-2">確定提撥計畫</h5>
            <p>臺灣地區員工所適用「勞工退休金條例」之退休金制度，屬於政府管理之確定提撥退休計畫，雇主依法提撥員工每月薪資的 6%至勞工保險局個人專戶，作為退休基金使用。2022 及 2023 年度依照確定提撥計畫中明定此制度應提撥之金額已分別於合併綜合損益表認列，費用為新臺幣 199,271 仟元及 202,359 仟元。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">201-4</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">取自政府之財務援助</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司積極投入經費於研究發展，同時配合各營業據點政府政策，如產業創新、建立友善工作環境、導入智能 AI 等各項措施，2023 年本公司總計獲得 2.97 億元補助，各據點獲補助項目彙整如下表：</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '營收表現',
        fields: [
          {
            id: 'revenue_performance_description',
            label: '整體營收表現說明',
            type: 'textarea',
            rows: 3,
            placeholder: '2024 年，ABC 公司總營收為 50 億元，較 2023 年成長 5.2%，全年稅後淨利為 12 億，每股盈餘為 2.23 元，其它財務績效說明與分析，可詳閱本公司合併財報。'
          },
          { id: 'total_assets', label: '資產總額 (元)', type: 'number', placeholder: '10000000000' },
          { id: 'debt_ratio', label: '債務比例 (%)', type: 'number', placeholder: '40' },
          { id: 'equity_ratio', label: '權益比例 (%)', type: 'number', placeholder: '60' },
        ]
      },
      {
        title: '1. 產生及分配的直接經濟價值 (GRI 201-1)',
        fields: [
          {
            id: 'direct_economic_value_table',
            label: '直接經濟價值表',
            type: 'list',
            buttonLabel: '新增項目',
            itemFields: [
              { id: 'category', label: '類別', type: 'select', options: ['產生的直接經濟價值', '分配的經濟價值', '留存的經濟價值'] },
              { id: 'item', label: '項目', type: 'text', placeholder: '營業收入' },
              { id: 'value', label: '金額 (元)', type: 'number', placeholder: '5000000000' },
            ]
          }
        ]
      },
      {
        title: '2. 確定給付制義務與其他退休計畫 (GRI 201-3)',
        fields: [
          {
            id: 'retirement_plan_description',
            label: '退休計畫說明',
            type: 'textarea',
            rows: 8,
            placeholder: '請分別說明「確定提撥計畫」與「確定福利計畫」的內容。'
          }
        ]
      },
      {
        title: '3. 取自政府之財務援助 (GRI 201-4)',
        fields: [
          {
            id: 'financial_aid_status',
            label: '本年度是否獲得政府財務援助',
            type: 'select',
            options: ['有補助', '無補助']
          },
          {
            id: 'financial_aid_amount',
            label: '總補助金額 (元)',
            type: 'number',
            placeholder: '100000000'
          },
          {
            id: 'financial_aid_purpose',
            label: '主要用途',
            type: 'textarea',
            rows: 3,
            placeholder: '主要用於低碳產品研發創新，以及永續發展相關舉措。'
          }
        ]
      }
    ]
  },
  {
    id: 'form-4-02',
    title: '4.02 稅務',
    description: `說明公司的稅務政策、治理與溝通。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">207-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">稅務方針</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 207-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">稅務政策</h5>
            <p>本公司承諾不利用租稅天堂或低稅負區來進行稅務規避，並拒絕透過特殊架構或非常規交易進行利潤移轉。為因應國際趨勢，本公司遵循法律規範及立法精神來處理所有稅務事務，並制定「稅務治理政策」以管理稅務相關事務。該政策由財務部門於每年第四季進行審閱，若因營運據點所在地的法規修改而需調整，將提報董事會進行修訂。相關政策內容可參閱公司官網中的重要規章。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">207-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">稅務治理、管控與風險管理</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 207-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">稅務治理制度</h5>
            <p>本公司擁有健全的稅務治理制度，日常稅務行政與管理由財務部門執行，由董事會擔任稅務事務之最高之理單位，每年檢視各營運據點的稅務遵循狀況，以充分掌握風險及全球稅務趨勢。此外，有鑑於稅務本質之專業性，本公司於每半年定期安排教育訓練，以確保財務同仁具備必要之稅務技能與認知。</p>
            <p>本公司為了確保稅務遵循，於 2022 年對海外各據點進行稅制盤點，並導入海外各據點的重大費用調節表，建立了稅務事件通報機制，以掌握跨國間財稅差異，提升全球稅務管理細緻度。此外，董事會將稅務風險納入承受設定，致力將稅務相關風險降至最低，經由風險辨識及三道防線機制充分發揮監理作用。內部則設有檢舉專線及郵件信箱，供員工檢舉不合法或不道德之事項。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">207-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">稅務相關議題之利害關係人議合與管理</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 207-3 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">利害關係人稅務議題之溝通與管理</h5>
            <p>本公司積極透過多方管道與利害關係人進行交流，並響應國際稅務倡議，以實際行動支持稅制改革，致力於共同建立公平且良善的稅務環境。</p>
            <p><strong>1. 政府機關</strong><br>本公司於 2024 年積極參與立法院舉辦的公聽會，掌握稅務法規修訂的最新動態。在面對稅務法令適用有灰色地帶時，公司主動徵詢稅捐稽徵機關的專業意見，確保稅務合規及透明度，以降低稅務風險並維護公司的誠信形象。</p>
            <p><strong>2. 投資人</strong><br>本公司的獨立董事具備會計及稅務專長，並每半年經由董事會檢視稅務治理的成果。此外，公司亦透過官網向投資人公開揭露有效稅率變動的原因及相關稅務資訊，確保資訊透明，持續強化與投資人的溝通。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">207-4</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">國別報告</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 207-4 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">年度稅務繳納狀況</h5>
            <p>本公司 2024 年全球各稅務管轄區稅前淨利、所得稅繳納等資訊</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '稅務政策、治理與溝通 (GRI 207-1, 207-2, 207-3)',
        fields: [
          {
            id: 'tax_policy',
            label: '1. 稅務政策',
            type: 'textarea',
            rows: 4,
            placeholder: 'ABC 公司承諾不利用租稅天堂及低稅負區進行規避稅負，拒絕透過特殊架構或非常規交易進行稅務移轉利潤。公司遵循法律規範及立法精神來處理所有稅務事務，並特別制定了《稅務治理及移轉訂價政策》作為遵循的準則。'
          },
          {
            id: 'tax_governance',
            label: '2. 稅務治理、管控與風險管理',
            type: 'textarea',
            rows: 4,
            placeholder: 'ABC 公司擁有健全的稅務治理制度，由董事會擔任稅務事務之最高之理單位，每半年檢視海內外各營運據點的稅務遵循狀況與稅法新訊，以充分掌握風險及全球稅務趨勢，同時因應國際趨勢，制定「稅務治理政策」，以管理稅務政策及相關事務，政策內容可參閱官網的重要公司規章。'
          },
          {
            id: 'tax_stakeholder_engagement',
            label: '3. 利害關係人稅務議題之溝通與管理',
            type: 'textarea',
            rows: 4,
            placeholder: 'ABC 公司積極透過多方管道與利害關係人進行交流，並響應國際稅務倡議，以實際行動支持稅制改革，致力於共同建立公平且良善的稅務環境。\n- 政府機關：ABC 公司於 2024 年積極參與立法會舉辦的稅法公聽會...\n- 投資人：ABC 公司的獨立董事具備會計及稅務專長...'
          }
        ]
      },
      {
        title: '4. 年度稅務繳納狀況 (GRI 207-4)',
        fields: [
          {
            id: 'tax_payment_list',
            label: '各國稅務繳納列表',
            type: 'list',
            buttonLabel: '新增國家/地區',
            description: '單位：新台幣佰萬元',
            itemFields: [
              {
                id: 'country',
                label: '國別',
                type: 'text',
                placeholder: '臺灣'
              },
              {
                id: 'revenue',
                label: '營業收入',
                type: 'number',
                placeholder: '2500'
              },
              {
                id: 'profit_before_tax',
                label: '稅前淨利',
                type: 'number',
                placeholder: '800'
              },
              {
                id: 'income_tax_expense',
                label: '所得稅費用',
                type: 'number',
                placeholder: '168'
              },
              {
                id: 'effective_tax_rate',
                label: '有效稅率 (%)',
                type: 'number',
                placeholder: '21'
              },
              {
                id: 'current_tax_paid',
                label: '當期支付所得稅',
                type: 'number',
                placeholder: '18.4'
              },
              {
                id: 'current_tax_paid_rate',
                label: '當期支付所得稅有效稅率 (%)',
                type: 'number',
                placeholder: '23'
              },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-4-03-1',
    title: '4.03.1 誠信經營理念、政策、行為規範',
    description: `說明誠信經營相關政策與實踐。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-23</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">政策承諾</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-23 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">商業行為準則</h5>
            <p>本公司將責任商業行為視為企業永續經營的基石，訂有「誠信經營守則」，要求所有員工、供應商、董事及經理人執行職務應恪遵誠信經營原則，除每年需於線上重新點閱守則內容外，新進人員皆需簽署誠信守則聲明書。本公司內部稽核室定期查核各部門遵循情形，確保無任何違反誠信道德或貪腐及賄賂之情事，每年將擇定一廠區進行盡職調查評估不誠信行為風險，同時設有公開匿名檢舉專線，鼓勵並保護員工舉報內部不正當之行為。</p>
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
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '誠信經營政策承諾 (GRI 2-23, 2-24)',
            fields: [
                { id: 'integrity_policy_description', label: '政策規範說明', type: 'textarea', rows: 5, placeholder: '本公司參考「上市上櫃公司訂定道德行為準則參考範例」制訂公司誠信經營的政策規範，針對特定風險訂定相關預防措施及事後補救制度，並設有獨立監督單位，跟進事件後續處理狀況，以確保本公司能達成誠信經營標準的要求及目標。本公司制定的誠信經營守則由董事會核准後實施。' },
                {
                    id: 'integrity_policy_list',
                    label: '誠信經營政策承諾列表',
                    type: 'list',
                    buttonLabel: '新增政策',
                    itemFields: [
                        { id: 'policy_name', label: '政策規範名稱', type: 'text' },
                        { id: 'reference', label: '參考文獻', type: 'text' },
                        { id: 'approver', label: '核准單位', type: 'text' },
                        { id: 'executor', label: '執行單位', type: 'text' },
                        { id: 'link', label: '公告連結', type: 'text' },
                    ]
                },
                {
                    id: 'stakeholder_commitment_list',
                    label: '利害關係人誠信經營標準',
                    type: 'list',
                    buttonLabel: '新增利害關係人類別',
                    itemFields: [
                        { id: 'stakeholder_type', label: '身分', type: 'text', placeholder: '新進員工' },
                        { id: 'timing', label: '時間點', type: 'text', placeholder: '入職時' },
                        { id: 'document', label: '須簽署文件', type: 'text', placeholder: '利益衝突申報、從業人員行為準則聲明暨承諾書、履行保密義務' },
                        { id: 'ratio', label: '簽署比例 (%)', type: 'number', placeholder: '100' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-4-03-2',
    title: '4.03.2 反貪腐機制',
    description: `說明反貪腐機制。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">205-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">已進行貪腐風險評估的營運據點</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 205-1 範例(無貪腐風險)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司每年針對全球營運據點皆執行誠信經營相關風險評估，並依據所鑑別出的風險擬定行動方案，2024 年經評估無重大違反誠信經營或貪腐之風險。</p>
        </td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 205-1 範例(具貪腐風險)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司定期進行貪腐風險評估，識別出具有重大貪腐風險之項目為：</p>
            <p>1.財務單位：員工可能利用職務之便，通過偽造發票、虛假報銷或未經授權的資金轉移進行貪污。</p>
            <p>2.採購單位：採購部門與外部供應商和承攬商有頻繁的交易，且部分採購決策缺乏透明度，容易受到供應商賄賂的影響。</p>
            <p>為了應對這些風險，本公司決定加強內部控制措施，包括實施嚴格的審計程序、提高透明度、加強員工培訓和設立內部舉報機制，以防範和減少貪腐行為的發生。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">205-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">有關反貪腐政策和程序的溝通及訓練</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 205-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司定期透過公開承諾、資訊宣達及教育訓練等方式，深化誠信經營之理念，宣導對象包含董事會成員、全體員工、供應商及承攬商，形塑誠信經營之企業文化。2024 年執行項目：</p>
            <p>1. 董事會成員：2024 年 6 月透過 email 向所有董事會成員宣導公司「誠信經營準則」並說明相關政策推動情形，並要求董事完成線上誠信經營教育訓練，完訓率為100%。</p>
            <p>2. 員工：本公司要求所有員工每年至內部系統點閱「誠信經營準則」，2024 年完成率為 100%；此外，2024 年共舉辦兩場與誠信經營相關之教育訓練，共計 2,100 小時。</p>
            <p>3. 供應商及承攬商：本公司要求所有供應商及承攬商簽署供應商行為準則，準則內容包含誠信經營相關項目，2024 年新合作之供應商簽署率為 100%；另透過每年供應商大會辦理誠信經營、永續趨勢等教育訓練，2024 年共計 60 家供應商參與，占比 58%。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">205-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">已確認的貪腐事件及採取的行動</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 205-3 範例(無貪腐事件)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2"><p>2024 年未發生賄賂及貪瀆、洗錢、違反公司法、違反內線交易等違反商業道德相關事件。</p></td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 205-3 範例(有貪腐事件)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2"><p>2024 年發生 1 件員工貪腐案件。一名財務經理利用職務之便，通過偽造發票和虛假報銷的手段，將公司資金轉移到個人帳戶。該經理在幾個月內多次進行此類操作，企圖非法獲取公司資金。在財務部門和內部審計部門的協力下，相關資金得以同時追回，未對公司造成重大經濟損失。涉案員工根據公司人事規定被立即免職，公司同時向檢調機構提起刑事告訴。</p></td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '反貪腐機制 (GRI 205)',
            fields: [
                { id: 'anti_corruption_risk_assessment', label: '反貪腐風險評估', type: 'textarea', rows: 4, placeholder: 'ABC 公司定期進行貪腐風險評估，2024 年營運據點 100%執行貪腐相關風險評估，並識別出兩項具重大貪腐風險項目，分別為：\n1.財務單位：員工可能利用職務之便，通過偽造發票、虛假報銷或未經授權的資金轉移進行貪污。\n2.採購單位：採購部門與外部供應商和承攬商有頻繁的交易，且部分採購決策缺乏透明度，容易受到供應商賄賂的影響。' },
                { id: 'corruption_incident_handling', label: '貪腐事件處理', type: 'textarea', rows: 4, placeholder: '2024 年發生 1 件員工貪腐案件。一名財務經理利用職務之便，通過偽造發票和虛假報銷的手段，將公司資金轉移到個人帳戶。該經理在幾個月內多次進行此類操作，企圖非法獲取公司資金。在財務部門和內部審計部門的協力下，相關資金得以及時追回，未對公司造成重大經濟損失。涉案員工根據公司人事規定被立即免職，公司同時向檢調機構提起刑事告訴。' },
                {
                    id: 'anti_corruption_training',
                    label: '反貪腐教育訓練',
                    type: 'list',
                    buttonLabel: '新增訓練類別',
                    itemFields: [
                        { id: 'category', label: '類別', type: 'text', placeholder: '臺灣員工' },
                        { id: 'attendees', label: '訓練人數', type: 'number' },
                        { id: 'hours', label: '訓練時數', type: 'number' },
                        { id: 'completion_rate', label: '達成率 (%)', type: 'number' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-4-03-3',
    title: '4.03.3 反競爭行為',
    description: `說明反競爭行為相關政策。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">206-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">反競爭行為、反托拉斯和壟斷行為的法律行動</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">GRI 206-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">範例（有發生）</h5>
            <p>本公司致力於維持公平競爭的市場環境，嚴格遵守相關的反競爭法規和政策。2023年度公司未參與任何形式的反競爭行為、反托拉斯和壟斷行為。</p>
            <h5 class="font-semibold mt-2">範例（無發生）</h5>
            <p>本公司於 2023 年度涉及一起反托拉斯案，被控訴聯合操控價格，於 2023 年 9 月一審結果須罰款 4.5 億，本公司已準備相關事證，並將對判決結果採取法律救濟行動，以保護公司及股東權益。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '反競爭行為 (GRI 206)',
            fields: [
                { id: 'anti_competition_statement', label: '反競爭行為說明', type: 'textarea', rows: 5, placeholder: '在 2024 年度，ABC 公司致力於維持公平競爭的市場環境，嚴格遵守相關的反競爭法規和政策。公司未參與任何形式的反競爭行為、反托拉斯和壟斷行為。' }
            ]
        }
    ]
  },
  {
    id: 'form-4-04',
    title: '4.04 溝通管道及申訴機制',
    description: `說明公司的溝通、申訴與補救機制。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-25</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">補救負面衝擊的程序</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-25 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司建立了多層次的申訴與補救機制，並積極與利害關係人合作，以減輕負面衝擊。我們鼓勵所有可能受到我們營運影響的個人或團體，包括員工、社區居民、供應商夥伴等，透過公司網站、電子郵件或專線電話等管道提出疑慮或申訴。每項申訴皆為匿名，且均會被仔細記錄、調查，並由專責團隊處理。為保障舉報者權益，公司設有嚴格的反報復措施，並定期對員工進行相關教育訓練。舉報管道全年無休，並提供多種語言服務，以確保每位利害關係人都能充分表達意見。過去一年，公司共收到 1 件建議請求，其中 100%已獲得回覆及處理。另收到 2 件疑慮舉報，其中 100%經查證屬實並已解決。公司將持續精進相關機制，確保所有疑慮皆能獲得妥善處理，並積極回應各方建議。</p>
            <p><strong>檢舉管道：</strong><br>專線電話：02-12345678<br>申訴信箱：aaa@com.tw</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-26</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">尋求建議與提升意識的機制</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-26 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司建立了多層次的申訴與補救機制，並積極與利害關係人合作，以減輕負面衝擊。我們鼓勵所有可能受到我們營運影響的個人或團體，包括員工、社區居民、供應商夥伴等，透過公司網站、電子郵件或專線電話等管道提出疑慮或申訴。每項申訴皆為匿名，且均會被仔細記錄、調查，並由專責團隊處理。為保障舉報者權益，公司設有嚴格的反報復措施，並定期對員工進行相關教育訓練。舉報管道全年無休，並提供多種語言服務，以確保每位利害關係人都能充分表達意見。過去一年，公司共收到 1 件建議請求，其中 100%已獲得回覆及處理。另收到 2 件疑慮舉報，其中 100%經查證屬實並已解決。公司將持續精進相關機制，確保所有疑慮皆能獲得妥善處理，並積極回應各方建議。</p>
            <p><strong>檢舉管道：</strong><br>專線電話：02-12345678<br>申訴信箱：aaa@com.tw</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '1. 獨立溝通管道及申訴機制 (GRI 2-25)',
            fields: [
                { id: 'grievance_mechanism_description', label: '申訴機制總說明', type: 'textarea', rows: 4, placeholder: '為即時降低負面衝擊對利害關係人或公司營運的影響，本公司針對各項議題設置申訴機制，當利害關係人發現潛在或已發生的負面衝擊事件時，可與權責單位反映，權責單位於收到申訴案件時，應即時處理制定因應措施。' },
                {
                    id: 'grievance_mechanism_list',
                    label: '各重大主題申訴機制',
                    type: 'list',
                    buttonLabel: '新增主題申訴機制',
                    itemFields: [
                        { id: 'topic', label: '重大主題', type: 'text', placeholder: '職業安全衛生' },
                        { id: 'channel', label: '申訴管道', type: 'textarea', rows: 2, placeholder: '員工：職災緊急聯絡專線\n員工以外工作者：職災緊急聯絡專線' },
                        { id: 'procedure', label: '申訴處理流程', type: 'textarea', rows: 3, placeholder: '1. 工安人員接獲職災申訴後，立即記錄申訴內容並確認申訴人安全，並通知相關部門展開調查，搜集證據和相關資料。\n2. 根據調查結果，制定改進措施並及時反饋給申訴人。\n3. 確保落實改進措施，定期追蹤進展，並記錄處理過程以備查驗。' },
                        { id: 'remediation', label: '補救措施', type: 'textarea', rows: 2, placeholder: '於確認申訴案件後，若申訴案件對申訴人或相關人員造成傷害，應立即通知醫療人員，提供充分的醫療協助，並依法給予假勤與薪資補償' },
                    ]
                }
            ]
        },
        {
            title: '2. 建議管道及程序 (GRI 2-26)',
            fields: [
                { id: 'advice_mechanism_policy', label: '建議管道與政策說明', type: 'textarea', rows: 4, placeholder: '為建立誠信透明之企業文化及促進健全經營，ABC 公司訂定了《檢舉案件處理辦法》，適用範圍包括子公司。公司鼓勵員工及相關方透過檢舉電子郵件信箱或其他管道進行檢舉，無論是對內部員工或外部人員，皆可檢舉不法或不當行為。為確保調查過程之公平性與透明性，公司設立了獨立調查單位，並於公司網站上公開相關資訊，以便外部人員能夠檢舉相關情事。' },
                { id: 'report_year_cases_count', label: '報告年度受理檢舉案件總數', type: 'number', placeholder: '33' },
                { id: 'major_cases_handling', label: '重大檢舉案件處理情形', type: 'textarea', rows: 3, placeholder: '所有案件均為非屬重大違反公司內部規範之案件，並已依公司政策進行處理。處理結果已報告至公司治理委員會及董事會，以強化公司治理。' }
            ]
        }
    ]
  },
  {
    id: 'form-4-05-1',
    title: '4.05.1 風險管理機制',
    description: `說明公司的風險管理流程與當年度重大風險。`,
    griReference: `<p>本章節為實務上重要揭露，與 GRI 2 (通用準則) 中的治理相關要求精神一致。</p>`,
    groups: [
        {
            title: '風險管理流程',
            fields: [
                {
                    id: 'risk_management_process_list',
                    label: '風險管理流程說明',
                    type: 'list',
                    buttonLabel: '新增流程步驟',
                    itemFields: [
                      { id: 'step', label: '流程步驟', type: 'select', options: ['風險辨識', '風險評估', '風險控制及監督', '風險溝通'], placeholder: '風險辨識' },
                      { id: 'description', label: '流程說明', type: 'textarea', rows: 4, placeholder: 'ABC 公司針對風險面進行全面辨識，範疇涵蓋策略面、營運面、財務面、危害事件面及法規遵循面，確保各層級風險皆納入管理範疇。' }
                    ]
                }
            ]
        },
        {
            title: '年度重大風險',
            fields: [
                { id: 'major_risk_year', label: '年度', type: 'text', placeholder: '2024' },
                { id: 'major_risk_description', label: '重大風險說明', type: 'textarea', rows: 4, placeholder: '因應全球供應鏈不穩定及能源價格波動，ABC 公司將此識別為中期風險' },
                { id: 'major_risk_response', label: '因應方式', type: 'textarea', rows: 4, placeholder: '採取的因應方式如下：\n- 強化與關鍵供應商的合作，建立雙向溝通機制，提升供應鏈韌性。\n- 導入節能設備及優化能源使用策略，降低營運成本與風險暴露。\n- 進行市場需求的動態分析，靈活調整生產與銷售計畫。' }
            ]
        }
    ]
  },
  {
    id: 'form-4-05-2',
    title: '4.05.2 法規遵循',
    description: `揭露公司在法規遵循方面的表現。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-27</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">法規遵循</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(有重大違法事件)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">法規遵循</h5>
            <p>本公司於報導期間內發生一起重大違規事件，該事件為疏失所致，並遭主管機關裁處罰款，其事由因員工操作不慎，導致工廠區域發生一起小型火災，雖未造成人員傷亡，然違反《職業安全衛生法》遭主管機關裁罰新台幣 50 萬元，針對此違規，本公司已加強員工教育訓練，強化廠區安全管理措施。此外，本公司亦發生一起非金錢制裁的違規事件，事由為本公司於例行消防安檢中，因部分消防設備未定期完成保養，違反《消防法》，遭主管機關勒令限期改善，已於期限內完成改善通過複檢。針對本次違規事件，本公司已制定消防保養與檢核標準作業流程，避免類似情況再度發生。</p>
            <p>在報導期間內，本公司支付總計新台幣 90 萬元的違反法規裁罰。其中，新台幣 50 萬元的罰款來自上述報導期間內發生的違規事件。此外，公司還支付了新台幣 40 萬元的罰款，源於前一報導年度發生的兩起違反稅務法規事件，所有裁罰均在本報導期間內完成支付。</p>
            <p class="text-xs">註：本公司依據以下標準判定重大違規事件：<br>1. 事件嚴重性是否對公司營運、財務狀況、聲譽或環境造成重大影響，包含股東重大減資、負面新聞等。<br>2. 罰款金額是否達到或超過新台幣 20 萬元。</p>
        </td></tr>
         <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(無重大違法事件)</td></tr>
         <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">法規遵循</h5>
            <p>本公司於報導期間內並無發生任何違反公司治理、環境及社會相關法令的情況發生。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '重大違反法規事件 (GRI 2-27)',
            fields: [
                { id: 'major_violation_count', label: '報告年度重大違反法規事件件數', type: 'number', placeholder: '3' },
                { id: 'major_violation_criteria', label: '重大性判定標準', type: 'textarea', rows: 2, placeholder: '重大性判定標準為涉及公司運營核心且對公司聲譽或財務狀況產生重大影響的事件' },
                {
                    id: 'major_violation_list',
                    label: '重大違反法規事件列表',
                    type: 'list',
                    buttonLabel: '新增事件',
                    itemFields: [
                        { id: 'location', label: '發生據點', type: 'text', placeholder: '台北總處' },
                        { id: 'regulation', label: '違反法規條文', type: 'text', placeholder: '勞動基準法第 23 條' },
                        { id: 'reason', label: '違反事由說明', type: 'textarea', rows: 2, placeholder: '未按規定支付加班工資' },
                        { id: 'penalty_nature', label: '裁處性質', type: 'select', options: ['金錢制裁', '非金錢制裁'], placeholder: '金錢制裁' },
                        { id: 'penalty_content', label: '裁處內容', type: 'textarea', rows: 2, placeholder: '罰鍰 500,000 元' },
                        { id: 'improvement_measure', label: '改善措施', type: 'textarea', rows: 2, placeholder: '完善薪酬系統，確保加班工資準時支付' },
                    ]
                }
            ]
        },
        {
            title: '罰鍰事件說明',
            fields: [
                 {
                    id: 'fine_events_list',
                    label: '罰鍰事件列表',
                    type: 'list',
                    buttonLabel: '新增罰鍰年度',
                    itemFields: [
                        { id: 'period', label: '期間', type: 'text', placeholder: '本年度發生之罰鍰事件' },
                        { id: 'case_count', label: '支付件數 (件)', type: 'number', placeholder: '2' },
                        { id: 'amount', label: '金額 (元)', type: 'number', placeholder: '1500000' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-4-06-1',
    title: '4.06.1 資訊安全管理',
    description: `說明公司的資訊安全治理架構與管理系統。`,
    griReference: `<p>本章節為實務上重要揭露，與 GRI 2 (通用準則) 中的治理與風險管理相關要求精神一致。</p>`,
    groups: [
        {
            title: '資訊安全治理與管理',
            fields: [
                { id: 'infosec_governance', label: '資訊安全治理架構', type: 'textarea', rows: 5, placeholder: 'ABC 公司於 2018 年成立「資訊安全委員會」，由各單位一級主管組成，並由總經理擔任主席，資安長（資訊管理處一級主管）擔任召集人。委員會每半年召開一次管理審查會議，負責制訂與推動公司內部各項資訊保護措施，確保資訊安全管理的全面性與有效性。' },
                { id: 'infosec_management_system', label: '資訊安全管理系統', type: 'textarea', rows: 5, placeholder: 'ABC 公司始終恪守客戶合約內容與保密承諾，並為了有效管控機密資訊，由董事會通過「資訊安全政策」。同時建立並運行符合 ISO/IEC 27001 標準的資訊安全管理系統，並經過外部認證。ABC 公司在台灣 100%營運據點皆已通過認證。' },
                { id: 'infosec_training', label: '資訊安全教育訓練', type: 'textarea', rows: 5, placeholder: 'ABC 公司將資訊安全教育訓練列為員工必修課程，從新人報到階段即針對公司資安政策及規定宣導，針對在資安及產線相關同仁，舉辦供應鏈資安風險管理、OT 資安管控與防護等課程，2024 年共開設 21 堂課程，參與人次為 887 人，總時數為 2661 小時。' },
                 {
                    id: 'infosec_key_initiatives',
                    label: '資訊安全重點工作項目',
                    type: 'list',
                    buttonLabel: '新增工作項目',
                    itemFields: [
                        { id: 'initiative', label: '項目名稱', type: 'text', placeholder: '加強藍隊資安人才培育' },
                        { id: 'description', label: '項目說明', type: 'textarea', rows: 3, placeholder: '著重提升藍隊專業技能與實戰能力。' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-4-06-2',
    title: '4.06.2 客戶隱私保護',
    description: `說明客戶隱私保護政策與投訴處理情況。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">418-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">經證實侵犯客戶隱私或遺失客戶資料的投訴</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(無相關事件)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司於報告期間內，並未接獲任何經證實的客戶隱私侵犯投訴，亦無來自監管機關的相關投訴。此外，本公司在資訊安全方面持續投入，報告期間內未發生任何客戶資料洩露、失竊或遺失事件。</p>
        </td></tr>
         <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(有相關事件)</td></tr>
         <tr><td class="${griTdStyles}" colspan="2">
            <p>在報告期間，本公司共收到兩件可能的資訊洩漏風險漏洞投訴，其中一件來自外部客戶，另一件則來自監管機關，經查明後已完成內控改善，並經確認，未發生任何客戶資料洩露、失竊或遺失事件。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '客戶隱私保護 (GRI 418)',
            fields: [
                { id: 'privacy_policy', label: '客戶隱私保護政策', type: 'textarea', rows: 4, placeholder: '為保障顧客線上隱私，遵循台灣「個人資料保護法」在個人資料之蒐集、處理或利用之規範，本公司頒佈【「個人資料檔案蒐集、處理與利用管理辦法」】供相關單位遵循。' },
                { id: 'complaints_received_count', label: '報告年度收到疑似資安疑慮投訴件數', type: 'number', placeholder: '5' },
                { id: 'complaints_cleared_count', label: '經釐清無洩漏個資或影響營運件數', type: 'number', placeholder: '2' },
                { id: 'complaints_leakage_count', label: '實際導致客戶個資外洩件數', type: 'number', placeholder: '2' },
                { id: 'customers_affected_count', label: '受影響的顧客數', type: 'number', placeholder: '50' },
                { id: 'complaints_other_breach_count', label: '導致其他資訊(非個資)外洩、遺失或毀損件數', type: 'number', placeholder: '1' },
            ]
        }
    ]
  },
  {
    id: 'form-4-07',
    title: '4.07 參與各類社團組織',
    description: `揭露公司參與的公協會組織。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-28</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">公協會的會員資格</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">產業公協會及倡導組織參與</h5>
            <p>本公司積極參與再生能源產業相關組織，以促進產業發展及永續目標。本公司為「台灣再生能源產業協會」之創始會員，並於該協會之「離岸風電發展委員會」擔任副主席，共同推動離岸風電政策制定及技術交流。此外，本公司亦透過積極參與產業公協會及倡導組織，並參與國際倡議活動，提升台灣再生能源產業之國際能見度，不僅能為產業發展貢獻心力，更能與各界夥伴共同推動再生能源之普及與應用。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '公協會參與 (GRI 2-28)',
            fields: [
                { id: 'association_participation_description', label: '參與說明', type: 'textarea', rows: 4, placeholder: 'ABC 公司保持政治中立，不以公司名義參與政治選舉公關或進行任何政治捐獻，但仍鼓勵員工履行公民義務。2024 年 ABC 公司無任何政治捐獻相關支出。然而，由於 ABC 公司的技術與產品領域廣泛，公司積極參與相關產業公會組織、技術聯盟及活動，以獲取產業與技術新知，並與相關領域的企業與機構建立良好合作關係，共同促進產業的永續發展。' },
                {
                    id: 'association_list',
                    label: '參與的公協會列表',
                    type: 'list',
                    buttonLabel: '新增公協會',
                    itemFields: [
                        { id: 'name', label: '公協會組織', type: 'text', placeholder: '台灣電子業協會' },
                        { id: 'role', label: '會員身分', type: 'text', placeholder: '會員' },
                    ]
                },
                { id: 'major_project_description', label: '重大專案說明', type: 'textarea', rows: 4, placeholder: '2024 年，本公司參與了亞洲科技創新聯盟的「智慧城市發展計劃」，投入了專業技術及資源，與其他成員公司合作，共同研發智能交通系統和綠能建設方案，旨在提升城市生活品質並促進永續發展。' },
            ]
        }
    ]
  },
  {
    id: 'form-4-08-1',
    title: '4.08.1 顧客健康與安全',
    description: `說明產品的健康安全機制與事件。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">416-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">評估產品和服務類別對健康和安全的衝擊</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>自 2010 年起，本公司依據 IECQ QC 080000 標準，並參考最新國際趨勢與法規進行產品和服務對健康和安全的系統性評估。公司針對所有產品和物料進行嚴格的管控，以達到高標準的健康與安全管理目標。</p>
            <p>2024 年本公司對 100%的主要產品進行了健康與安全衝擊評估。這些評估涵蓋了產品的生產、包裝、運輸及最終使用階段，確保所有產品符合客戶與市場對健康和安全的要求。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">416-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">違反有關產品與服務的健康和安全法規之事件</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(無相關事件)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司恪守產品與服務相關之健康和安全法規，未有導致罰款、警告之情事。</p>
        </td></tr>
         <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(有相關事件)</td></tr>
         <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司恪守產品與服務相關之健康和安全法規。本報告年度曾發生一次消費者使用產品爆炸意外，導致消費者輕微受傷，除醫療賠償外，遭主管機關開罰 30,000 元，並從市場召回所有該型號之產品，並內部檢討改善，確保相關事件不再發生。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '顧客健康與安全 (GRI 416)',
            fields: [
                { id: 'health_safety_mechanism', label: '產品健康安全機制', type: 'textarea', rows: 5, placeholder: '本公司致力於確保所有產品和服務符合最高的健康與安全標準。2024 年，針對所有主要產品線進行了 100%的健康和安全影響評估，涵蓋了從設計、開發到最終使用的每個環節。' },
                { id: 'health_safety_assessment_percentage', label: '健康安全影響評估百分比 (%)', type: 'number', placeholder: '100' },
                { id: 'health_safety_assessment_scope', label: '評估涵蓋範圍', type: 'textarea', rows: 3, placeholder: '智能設備：電磁波輻射測試和電池安全性檢查。\n自動化系統：機械結構穩定性和操作安全性測試。\n軟體服務：安全漏洞掃描和數據隱私保護評估。' },
                { id: 'health_safety_incident_count', label: '報告年度相關事件件數', type: 'number', placeholder: '1' },
                { id: 'health_safety_incident_description', label: '事件相關資訊', type: 'textarea', rows: 4, placeholder: '2024 年發生一起消費者使用產品爆炸意外，導致消費者輕微受傷，除醫療賠償外，遭主管機關開罰 30,000 元，並從市場召回所有該型號之產品，並內部檢討改善，確保相關事件不再發生。' },
            ]
        }
    ]
  },
  {
    id: 'form-4-08-2',
    title: '4.08.2 行銷與標示',
    description: `說明產品行銷與標示的合規情況。`,
    griReference: ``,
    groups: [
        {
            title: '行銷與標示 (GRI 417)',
            fields: [
                { id: 'marketing_labeling_description', label: '產品與服務標誌說明', type: 'textarea', rows: 5, placeholder: '有違規之範例：\n本公司致力於生產符合國家及國際標準的高品質電子產品，所有商品均獲得正字標記，並定期通過標準檢驗局的查核認可。同時，公司透過產品標示的 QR Code 功能，讓消費者可檢視 SGS 檢測報告，以提升產品透明度與消費者信任。\n2024 年，本公司經內部稽核發現部分商品的標示不符合《商品標示法》第 8 條要求，未完全標明產品成分與使用方式，導致消費者無法充分了解產品特性。此外，公司在特定廣告中使用誇大不實的產品效能描述，違反了《公平交易法》相關規定，並因此遭監管機關處以罰款 30 萬元。' },
                { id: 'marketing_labeling_compliance', label: '法規遵循情況', type: 'textarea', rows: 3, placeholder: '經提報董事會後，對該情事之改進措施如下：\n- 全面檢視所有產品的標示內容，確保其符合《商品標示法》及 CNS 標準要求。\n- 訂定廣告審核流程，避免誇大性或不實描述，確保符合《公平交易法》。\n- 加強內部員工對產品標示及行銷法規的教育與培訓，杜絕類似違規事件再次發生。' },
            ]
        }
    ]
  },
  {
    id: 'form-4-09',
    title: '4.09 供應鏈管理',
    description: `說明供應鏈管理政策、評選標準與稽核情形。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-6</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">活動、價值鏈和其他商業關係</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-6 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司屬再生能源產業，主要業務範疇涵蓋電力供應業與專業、科學及技術服務業。本公司的價值鏈始於再生能源發電系統的研發與設計，與供應商合作取得太陽能板、風力發電機、儲能設備等關鍵零組件，進而建置並維運各類再生能源發電系統，亦提供能源管理諮詢服務，協助客戶規劃再生能源導入方案，並提供發電系統監控與優化建議。本公司的產品與服務主要提供予政府機構、企業用戶及一般住宅用戶，服務市場涵蓋台灣、日本、東南亞等地區。本公司積極參與再生能源產業相關協會與組織，如台灣 XX 產業協會、台灣 XX 協會等，與業界夥伴共同推動再生能源發展。同時，本公司亦與學術機構合作，進行再生能源技術研發，提升產業競爭力。相較 2022 年，本公司於價值鏈、產品與服務、商業關係無顯著變化。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">204-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">來自當地供應商的採購支出比例</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 204-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司持續推動在地採購，透過與當地供應商合作，促進在地經濟及降低運輸能耗。2024 年度重要營運據點採購支出中來自當地供應商的比率為 35.12%。</p>
            <p class="text-xs">註 1：當地供應商定義為其工廠登記地與營運據點所在地在同一個國家。</p>
            <p class="text-xs">註 2：重要營運據點定義為營業收入占總營收超過 10%之據點。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">308-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">採用環境標準篩選新供應商</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 308-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <table class="w-full text-sm my-2 border-collapse">
              <thead>
                <tr>
                  <th class="${griThStyles}"></th>
                  <th class="${griThStyles}">受環境標準所篩選之供應商數量(家)</th>
                  <th class="${griThStyles}">新供應商數量(家)</th>
                  <th class="${griThStyles}">篩選比例</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="${griTdStyles}">2024</td><td class="${griTdStyles}">39</td><td class="${griTdStyles}">41</td><td class="${griTdStyles}">95%</td></tr>
                <tr><td class="${griTdStyles}">2023</td><td class="${griTdStyles}">28</td><td class="${griTdStyles}">32</td><td class="${griTdStyles}">88%</td></tr>
                <tr><td class="${griTdStyles}">2022</td><td class="${griTdStyles}">33</td><td class="${griTdStyles}">20</td><td class="${griTdStyles}">165%</td></tr>
              </tbody>
            </table>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">308-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">供應鏈對環境的負面衝擊，以及所採取的行動</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 308-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司每年針對資本規模不同，採取對應嚴格的審查制度，2024 年鑑別出 2 間供應商有發生環境相關負面衝擊之情事，主要是廢棄物未依規定處置及空污排放數據超標，在事件發生當下已立刻暫緩所有合約履行，並提供一個月的時間由供應商提出改善計畫，相關供應商已於期限內順利改善，恢復既有合作。</p>
            <table class="w-full text-sm my-2 border-collapse">
                <thead>
                  <tr><th class="${griThStyles}"></th><th class="${griThStyles}">2022</th><th class="${griThStyles}">2023</th><th class="${griThStyles}">2024</th></tr>
                </thead>
                <tbody>
                  <tr><td class="${griTdStyles}">已進行環境衝擊評估之供應商數量</td><td class="${griTdStyles}">33</td><td class="${griTdStyles}">38</td><td class="${griTdStyles}">44</td></tr>
                  <tr><td class="${griTdStyles}">已鑑別具有負面衝擊之供應商數量</td><td class="${griTdStyles}">9</td><td class="${griTdStyles}">4</td><td class="${griTdStyles}">2</td></tr>
                  <tr><td class="${griTdStyles}">已改善之供應商數量</td><td class="${griTdStyles}">8</td><td class="${griTdStyles}">4</td><td class="${griTdStyles}">2</td></tr>
                  <tr><td class="${griTdStyles}">已改善之供應商數量比例</td><td class="${griTdStyles}">89%</td><td class="${griTdStyles}">100%</td><td class="${griTdStyles}">100%</td></tr>
                  <tr><td class="${griTdStyles}">終止合約之供應商數量</td><td class="${griTdStyles}">0</td><td class="${griTdStyles}">0</td><td class="${griTdStyles}">0</td></tr>
                  <tr><td class="${griTdStyles}">終止合約之供應商數量比例</td><td class="${griTdStyles}">0%</td><td class="${griTdStyles}">0%</td><td class="${griTdStyles}">0%</td></tr>
                </tbody>
            </table>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">414-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">使用社會標準篩選新供應商</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 414-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>2024 年本公司採購單位對新供應商進行了書面或實地評鑑，並將供應商分級作為選擇標準，以確保供應商符合本公司的社會責任要求。針對採購金額超過總採購金額 10%的重要關鍵供應商，本公司更與生產單位每年進行綜合評估，評估結果將作為下一年度是否繼續合作的依據。</p>
            <p>2024 年，本公司新增了 1,439 家供應商，並對其中 1,298 家供應商進行了詳細的社會責任評估，評估比例達到 90%。這些評估涵蓋了供應商是否遵守勞工權益、職業安全、強迫勞動等社會標準，以確保供應鏈的社會責任表現達到預期要求。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">414-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">供應鏈中負面的社會衝擊以及所採取的行動</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 414-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>在 2024 年，本公司持續加強對供應鏈中社會衝擊的評估與管理，積極採取行動，減少供應商在社會層面的負面影響，並推動供應鏈的永續發展。本公司採用一套全面的供應商社會衝擊評估機制，並實施具體的管理措施，確保供應商的行為符合社會責任標準，降低可能產生的負面社會衝擊。</p>
            <p>具體措施如下：</p>
            <ol class="list-decimal list-inside space-y-2">
              <li><strong>已進行社會衝擊評估的供應商數量：</strong><br>本年度共對 301 家供應商進行了社會衝擊評估。</li>
              <li><strong>鑑別出具有重大實際或潛在負面社會衝擊的供應商數量：</strong><br>經評估，確定有 12 家供應商存在重大實際或潛在的負面社會影響。</li>
              <li><strong>供應鏈中被鑑別為具有重大實際或潛在負面社會衝擊的供應商：</strong><br>主要涉及勞工待遇不當、工人安全保障不足等問題。本公司已對這些供應商展開詳細的改善計劃。</li>
              <li><strong>鑑別後已經改善的供應商比例：</strong><br>在 12 家供應商中，有 9 家在本公司的協助下，通過培訓和監管措施，顯著改善了社會責任表現，改善比例達到 75%。</li>
              <li><strong>終止合作的供應商比例及原因：</strong><br>有 3 家供應商因無法達到本公司設定的改善要求而被終止合作，終止原因包括勞工權益持續侵害及未遵守安全標準。</li>
            </ol>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '供應鏈概況',
            fields: [
                { id: 'supply_chain_value_chain', label: '價值鏈說明', type: 'textarea', rows: 4, placeholder: 'ABC 公司採購的原物料與零組件主要包括積體電路、電路板、顯示面板、機電元件、機構件及包裝材料等類別，生產耗材則包括製程用錫膏與錫絲等消耗性物料。' },
                { id: 'total_suppliers_count', label: '合格供應商總數', type: 'number', placeholder: '1077' },
                { id: 'local_sourcing_percentage', label: '在地採購比例 (%)', type: 'number', placeholder: '35.12' },
                { id: 'local_sourcing_definition', label: '在地定義', type: 'text', placeholder: '當地供應商定義為其工廠登記地與營運據點所在地在同一個國家。' },
            ]
        },
        {
            title: '評選與稽核',
            fields: [
                { id: 'supplier_selection_criteria', label: '評選標準', type: 'textarea', rows: 4, placeholder: 'ABC 公司將供應商管理視為落實永續經營的關鍵行動之一，並要求供應商確實遵循《ABC 公司供應商行為準則》。根據物料採購需求，採購中心負責統籌新供應商的評鑑，並成立調查小組，根據材料屬性對候選供應商進行書面審查或實地評鑑。' },
                { id: 'audited_suppliers_count', label: '年度稽核供應商家數', type: 'number', placeholder: '119' },
                { id: 'audited_suppliers_percentage', label: '年度稽核供應商百分比 (%)', type: 'number', placeholder: '66.4' },
                { id: 'audit_items', label: '稽核項目', type: 'text', placeholder: '營運績效(品質管理、研發投入、生產製造)；永續績效(能源使用、產品碳足跡、溫室氣體減量、職業安全衛生、社會投入)' },
                { id: 'audit_results', label: '年度稽核結果', type: 'textarea', rows: 3, placeholder: '2024 年，新供應商依照《供應商評鑑管理作業規範》完成評鑑，並入選 ABC 公司合格供應商名單，共計 119 家，其中 57 家供應商簽署了《供應商永續承諾聲明書》，佔合格供應商的 66.4%。' },
            ]
        },
        {
            title: '負面衝擊管理',
            fields: [
                { id: 'negative_impact_description', label: '負面衝擊說明與因應措施', type: 'textarea', rows: 5, placeholder: '本公司每年針對資本規模不同，採取對應嚴格的審查制度，2024 年鑑別出 2 間供應商有發生環境相關負面衝擊之情事，主要是廢棄物未依規定處置及空污排放數據超標，在事件發生當下已立刻暫緩所有合約履行，並提供一個月的時間由供應商提出改善計畫，相關供應商已於期限內順利改善，恢復既有合作。' },
                {
                    id: 'supplier_audit_impact_list',
                    label: '對供應商進行稽核之稽核結果',
                    type: 'list',
                    buttonLabel: '新增衝擊評估',
                    itemFields: [
                        { id: 'item', label: '項目', type: 'text', placeholder: '已進行環境衝擊評估之供應商數量' },
                        { id: 'env_impact', label: '環境衝擊評估', type: 'text', placeholder: '44' },
                        { id: 'social_impact', label: '社會衝擊評估', type: 'text', placeholder: '301' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-4-10',
    title: '4.10 其他',
    description: '本章節用於補充「治理面」相關的其他資訊。',
    groups: [
      {
        title: '其他資訊',
        fields: [
          { id: 'other_info_4_10', label: '補充說明', type: 'textarea', rows: 10, placeholder: '請在此填寫其他相關資訊。' }
        ]
      }
    ]
  }
];

import type { DataForm } from '../../../types';

const griTableStyles = "w-full text-sm my-2 border-collapse border border-gray-300";
const griThStyles = "border border-gray-300 p-2 text-left font-semibold bg-gray-100";
const griTdStyles = "border border-gray-300 p-2";

export const FORMS_PART_1: DataForm[] = [
  {
    id: 'form-1-01',
    title: '1.01 經營者的話',
    description: `由公司最高治理單位（如董事長、執行長）撰寫，闡述對永續發展的承諾與本年度的觀察。`,
    groups: [
      {
        title: '經營者的話',
        fields: [
          {
            id: 'leader_statement_content',
            label: '內容',
            type: 'textarea',
            rows: 20,
            placeholder: `當今全球面臨著多重挑戰，包括新冠疫情對全球經濟和社會造成的衝擊、地緣政治的不穩定、氣候變遷帶來的環境壓力、以及供應鏈和貿易的不確定性。這些挑戰顯示出我們所處時代的複雜性，需要全球共同努力應對，加強環境、社會、治理（ESG）行動，推動綠色和平等的未來。

**GRI 揭露項目 2-22**：永續發展策略的呈述，通常由組織中最高層級人員（董事長或執行長）發表。`
          },
        ]
      },
    ]
  },
  {
    id: 'form-1-02',
    title: '1.02 關於本公司',
    description: `收集公司的基本資料、價值鏈組成等資訊。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">組織詳細資訊</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">關於本公司</h5>
            <p>XX 科技股份有限公司(以下簡稱本公司)為專注於再生能源解決方案的上市公司。母公司位於臺灣台南科學園區，擁有超過 20 年的產業經驗。作為一家全球性企業，本公司目前在臺灣、中國、美國、德國和新加坡設有研發中心和生產基地，致力於透過創新技術推動全球能源轉型。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-6</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">活動、價值鏈和其他商業關係</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 2-6 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司屬再生能源產業，主要業務範疇涵蓋電力供應業與專業、科學及技術服務業。本公司的價值鏈始於再生能源發電系統的研發與設計，與供應商合作取得太陽能板、風力發電機、儲能設備等關鍵零組件，進而建置、維運各類再生能源發電系統，亦提供能源管理諮詢服務，協助客戶規劃再生能源導入方案，並提供發電系統監控與優化建議。</p>
            <p>本公司的產品與服務主要提供予政府機構、企業用戶及一般住宅用戶，服務市場涵蓋台灣、日本、東南亞等地區。</p>
            <p>本公司積極參與再生能源產業相關協會與組織，如台灣 XX 產業協會、台灣 XX 協會等，與業界夥伴共同推動再生能源發展。同時，本公司亦與學術機構合作，進行再生能源技術研發，提升產業競爭力。</p>
            <p>相對於 2023 年，本公司於價值鏈、產品與服務、商業關係無顯著變化。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '公司簡介 (GRI 2-1)',
        description: '依據 GRI 2-1 揭露組織的詳細資訊。',
        fields: [
          { id: 'company_name', label: '公司名稱', type: 'text', placeholder: 'ABC 股份有限公司'},
          { id: 'company_type', label: '公司型態', type: 'text', placeholder: '上市公司'},
          { id: 'stock_code', label: '股票代號', type: 'text', placeholder: '9999'},
          { id: 'chairman', label: '董事長', type: 'text', placeholder: '王慶慶'},
          { id: 'general_manager', label: '總經理', type: 'text', placeholder: '何曉莉'},
          { id: 'founding_date', label: '組織創立時間', type: 'text', placeholder: '1995 年 3 月 21 日'},
          { id: 'hq_location', label: '總部位置', type: 'text', placeholder: '台北市幸福區'},
          { id: 'hq_full_address', label: '總部詳細地址', type: 'text', placeholder: '台北市幸福區永續路一段 88 號'},
          { id: 'operating_countries', label: '營運所在國家', type: 'text', placeholder: '中華民國'},
          { id: 'industry', label: '產業類別', type: 'text', placeholder: '電子科技'},
          { id: 'main_products_services', label: '主要產品及服務', type: 'text', placeholder: '手機、平板及相關軟體服務'},
          { id: 'capital', label: '實收資本額(元)', type: 'number', placeholder: '1800000000'},
          { id: 'net_sales', label: '淨銷售額(元)', type: 'number', placeholder: '5000000000'},
          { id: 'employee_count', label: '員工人數', type: 'number', placeholder: '2949'},
          { id: 'company_intro_expansion', label: '公司基本介紹擴充', type: 'textarea', rows: 5, placeholder: 'ABC 公司成立於 1995 年，專注於電子產品研發與製造，提供智能設備、自動化系統及相關軟體服務。總部位於臺灣台北市，公司以技術創新和卓越品質為核心，致力於為全球客戶提供優質產品和服務。多年來，ABC 公司在市場中樹立了良好的聲譽，並持續擴展其產品線和服務範圍，以滿足不斷變化的市場需求。' },
        ]
      },
      {
        title: '價值鏈簡介 (GRI 2-6)',
        description: '依據 GRI 2-6 說明價值鏈上下游關係。',
        fields: [
            { id: 'value_chain_description', label: '價值鏈質化說明', type: 'textarea', rows: 5, placeholder: 'ABC 公司作為智慧型手機及平板電腦產業的領先推動者，最早應用於行動設備的生產製造流程中，包含核心零組件的設計與生產測試，並逐步拓展到整體裝置的系統整合與優化。近年來，隨著通訊技術、網路和軟硬體的迅速發展，智慧型手機及平板電腦的應用已滲透到日常生活的各個層面，ABC 公司也隨之加強對智慧裝置控制系統的開發，並進一步推動數位生活的普及化。\n智慧型手機及平板電腦產業具有高度的上下游聯結性，從上游的晶片、顯示屏、電池等零組件供應商，到下游的整合商及終端消費者，形成了一個完善的供應鏈網絡。\nABC 公司憑藉強大的供應鏈管理能力，與上游零組件供應商及下游銷售網絡保持密切合作，確保產品的品質與市場供應的穩定性。\n此外，ABC 公司推動「共創」（Co-creation）的理念，通過整合人工智慧與物聯網（AIoT）技術，將其智慧型手機及平板電腦產品進一步提升至新的技術高度。公司積極布局全球市場，涵蓋北美、歐洲、中國、東北亞（日本及韓國）等主要市場，不僅致力於產品技術創新，也通過與技術夥伴及供應商的協作來擴展市場影響力。' },
            {
                id: 'value_chain_list',
                label: '價值鏈組成列表',
                type: 'list',
                buttonLabel: '新增價值鏈項目',
                description: '請依據公司實際情況，列出價值鏈中的主要參與者及其類型與數量。',
                itemFields: [
                  { id: 'chain_link', label: '價值鏈環節', type: 'select', options: ['供應商', '客戶', '其他商業關係'], placeholder: '供應商'},
                  { id: 'type', label: '類型', type: 'text', placeholder: '承包商' },
                  { id: 'quantity', label: '數量', type: 'number', placeholder: '120' },
                ]
            },
            {
                id: 'value_chain_changes',
                label: '價值鏈重大變化',
                type: 'list',
                buttonLabel: '新增變化項目',
                description: '說明本年度價值鏈發生的重大變化。',
                itemFields: [
                  { id: 'change_description', label: '變化說明', type: 'textarea', rows: 2, placeholder: '例如：由於市場需求增加，新增了 20 家經銷商，以確保產品的生產和供應鏈的穩定。' },
                ]
            }
        ]
      }
    ]
  },
  {
    id: 'form-1-03-1',
    title: '1.03.1 編製依據',
    description: `說明報告書撰寫所依循的國內外規範。`,
    griReference: `<table class="${griTableStyles}">
      <thead class="${griThStyles}"><tr class="bg-gray-100"><th class="${griThStyles}">GRI 準則參考</th></tr></thead>
      <tbody><tr><td class="${griTdStyles}">本章節為實務上必要之說明，對應至 GRI 的精神，但無直接條文編號。</td></tr></tbody>
    </table>`,
    groups: [
      {
        title: '編製依據',
        fields: [
          {
            id: 'basis_description',
            label: '依循規範說明',
            type: 'textarea',
            rows: 8,
            placeholder: '本報告參考全球永續性報告倡議組織（Global Reporting Initiative, GRI）發布的 2021 版 GRI 永續報告準則（GRI Sustainability Reporting Standards, GRI Standards）；並採用永續會計準則委員會（Sustainability Accounting Standards Board, SASB）準則進行揭露。此外，本報告亦依照臺灣證券交易所「上市公司編製與申報永續報告書作業辦法」及「上市上櫃公司永續發展實務守則」進行撰寫，以具體說明本公司在企業社會責任方面的相關作為及成效，向利害關係人進行揭露。相關對照表可詳見附錄。'
          },
        ]
      }
    ]
  },
    {
    id: 'form-1-03-2',
    title: '1.03.2 報告涵蓋期間、頻率',
    description: `定義報告書的時間範圍與發布週期。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">報導期間、頻率及聯絡人</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">報告頻率與涵蓋期間</h5>
            <p>本公司之永續報告書頻率為一年一次，通常於每年的第二季度發布，報導期間為發布日前一年的 1 月 1 日至 12 月 31 日，其週期與範圍與財務報告一致。本報告書發行日期為 2025 年 7 月 30 日，報告期間為 2024 年 1 月 1 日至 2024 年 12 月 31 日，同財務資訊報導期間。</p>
            <h5 class="font-semibold mt-2">聯絡資訊</h5>
            <p>如果您對本公司的報告有任何問題或需要進一步的資訊，請聯絡本公司企業永續部門聯絡人，非常歡迎您的回饋和建議，並期待與您進一步交流</p>
            <p>Email：Sustainability@xxenergy.com<br>電話：02-2222222 #222</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '期間與頻率 (GRI 2-3)',
            fields: [
                { id: 'report_number', label: '報告書期數 (第 X 本)', type: 'number', placeholder: '3' },
                { id: 'reporting_period_start', label: '報導期間 (起)', type: 'text', placeholder: '2024 年 1 月 1 日' },
                { id: 'reporting_period_end', label: '報導期間 (迄)', type: 'text', placeholder: '2024 年 12 月 31 日' },
                { id: 'publication_cycle', label: '發行週期', type: 'select', options: ['每年', '每兩年', '其他'] },
                { id: 'current_publication_date', label: '本次報告書發行時間', type: 'text', placeholder: '2025 年 07 月' },
                { id: 'previous_publication_date', label: '前次報告書發行時間', type: 'text', placeholder: '2024 年 07 月' },
                { id: 'notes', label: '附註說明', type: 'textarea', rows: 3, placeholder: '本報告書報導期間與合併財務報表一致，為求報告的完整性與可比較性，部分章節內容會涵蓋 2024 年 1 月 1 日以前，以及 2024 年 12 月 31 日之後的資訊，將於該章節附註說明。' },
            ]
        }
    ]
  },
  {
    id: 'form-1-03-3',
    title: '1.03.3 報告邊界與範疇',
    description: `定義報告書涵蓋的實體與邊界。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">組織永續報導中包含的實體</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(報告範疇同財報)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">報告範疇</h5>
            <p>本報告書涵蓋了臺灣母公司及位於中國、美國、德國和新加坡的子公司，包括我們的研發中心和生產基地，且本報告書與本公司的財務報告涵蓋的實體一致，且已在公開財務資訊中提供了這些實體的詳細列表。</p>
        </td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(報告範疇不同於財報)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">報告範疇</h5>
            <p>本報告書報導涵蓋實體以臺灣母公司與中國及新加坡子公司為主體，其餘子公司並未納入永續報告書涵蓋實體。另依資料的可蒐集性，部分數據包含美國及德國子公司，並於內文特別標註。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '報告範疇 (GRI 2-2)',
            fields: [
                {
                    id: 'boundary_consistency',
                    label: '報告書範疇與合併財報是否一致',
                    type: 'select',
                    options: ['是，完全一致', '否，不一致']
                },
                { id: 'boundary_description', label: '報告書資訊揭露範疇說明', type: 'textarea', rows: 5, placeholder: '範例(報告範疇不同於財報)：\n本報告書邊界涵蓋 ABC 股份有限公司母公司本身（以下簡稱 ABC 公司），包含台北辦公大樓（以下簡稱台北總處）、桃園製造廠（以下簡稱桃園廠）、新竹物流中心（以下簡稱物流中心）、台中製造廠（以下簡稱台中廠），未涵蓋合併財報子公司。' },
                {
                    id: 'boundary_locations',
                    label: '涵蓋據點列表',
                    type: 'list',
                    buttonLabel: '新增據點',
                    itemFields: [
                      { id: 'location_name', label: '據點名稱', type: 'text', placeholder: '台北辦公大樓' },
                      { id: 'location_short_name', label: '據點簡稱', type: 'text', placeholder: '台北總處' },
                    ]
                },
                { id: 'financial_report_link', label: '合併財報連結 (若適用)', type: 'text', placeholder: 'https://example.com/financial_report.pdf' },
                { id: 'discrepancy_note', label: '範疇不一致說明 (若不一致)', type: 'textarea', rows: 3, placeholder: '範例(報告範疇不同於財報)：\n本報告書報導涵蓋實體以臺灣母公司與中國及新加坡子公司為主體，其餘子公司並未納入永續報告書涵蓋實體。另依資料的可蒐集性，部分數據包含美國及德國子公司，並於內文特別標註。' },
                { id: 'additional_notes', label: '補充說明', type: 'textarea', rows: 2, placeholder: '本報告書各章節揭露範疇若與前述有異，將於各章節補充說明。' },
            ]
        },
        {
            title: '統計數據計算基礎',
            fields: [
                { id: 'financial_data_basis', label: '財務數據', type: 'textarea', rows: 2, placeholder: '經濟收入分配表採用經會計師簽證之合併財務報告數據。若無特別標註，財務數據皆以「新台幣」為單位。' },
                { id: 'environmental_data_basis', label: '環境數據', type: 'textarea', rows: 3, placeholder: '溫室氣體排放量為依循【ISO 14064-1：2018 或其他盤查標準(自行說明)】盤查之數據，水資源與廢棄物統計資料為各營運據點申報予當地主管機關之數據。' },
                { id: 'other_data_basis', label: '其他數據', type: 'textarea', rows: 2, placeholder: '彙總各營運據點自行統計數據。' },
            ]
        }
    ]
  },
  {
    id: 'form-1-03-4',
    title: '1.03.4 資訊重編',
    description: `若有重編資訊，在此說明。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-4</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">資訊重編</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(無重編)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">資訊重編情形</h5>
            <p>本報告書未有資訊重編情形。</p>
        </td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-yellow-100" colspan="2">範例(有重編)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">資訊重編情形</h5>
            <p>本公司因於 2024 年 1 月收購德國 YY 能源(YY Energy)，故於本報告書涉及 2023 年、基期設定等資訊存在重編情形，各資訊重編情形均於報告書內註明。另 2023 年之永續報告書於 P.123 頁表 23 之溫室氣體總量為誤植，正確數據為 32,422.32 tCO2e，特此更正。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '重編資訊說明 (GRI 2-4)',
            fields: [
                { id: 'has_restatement', label: '是否有重編資訊', type: 'select', options: ['是', '否'] },
                {
                    id: 'restatement_list',
                    label: '重編資訊列表',
                    type: 'list',
                    buttonLabel: '新增重編資訊',
                    itemFields: [
                      { id: 'info', label: '重編資訊', type: 'text', placeholder: '2023 年取水量' },
                      { id: 'reason', label: '重編原因', type: 'text', placeholder: '數據誤植' },
                      { id: 'effect', label: '重編影響', type: 'text', placeholder: '取水量增加 10%' },
                      { id: 'section', label: '報告章節', type: 'text', placeholder: '6-04-2 用水情況' },
                    ]
                },
                { id: 'no_restatement_note', label: '無重編說明', type: 'textarea', rows: 2, placeholder: '2023 年 ABC 公司永續報告書無資訊重編情形。' },
            ]
        }
    ]
  },
  {
    id: 'form-1-03-5',
    title: '1.03.5 外部確信/保證情形',
    description: `揭露第三方確信或保證的資訊。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-5</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">外部保證/確信</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">外部保證/確信情形</h5>
            <p><strong>保證：</strong>本公司委託台灣檢驗科技股份有限公司（SGS Taiwan）對報告書依據 GRI Standard 依循選項與 AA1000 AS v3 Type II 的高度保證等級；SASB 準則通過 SGS 保證，保證聲明書附於本報告書附錄。</p>
            <p><strong>確信：</strong>本公司委託勤業眾信聯合會計師事務所(Deloitte Taiwan)對特定關鍵績效資訊，依據 ISAE 3000 進行有限確信（limited assurance），確信報告附於本報告書附錄。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '確信/保證狀態 (GRI 2-5)',
            fields: [
                { id: 'assurance_status', type: 'select', label: '確信狀態', options: ['未確信', '有確信/保證'] },
                { id: 'assurance_body', label: '外部查證機構名稱', type: 'text', placeholder: 'TW 專業驗證機構' },
                { id: 'assurance_standard', label: '依循標準', type: 'text', placeholder: 'GRI Standards 及 AA1000AS v3' },
                { id: 'assurance_level', label: '類型及等級', type: 'text', placeholder: '第一類型中度保證等級' },
                { id: 'assurance_scope', label: '確認範圍', type: 'textarea', rows: 4, placeholder: 'XXXX，請填寫確認範圍' },
                { id: 'assurance_report_location', label: '相關聲明書或報告位置', type: 'text', placeholder: '請參閱附錄' },
            ]
        }
    ]
  },
  {
    id: 'form-1-03-6',
    title: '1.03.6 永續報告之責任單位',
    description: `提供報告書的聯絡窗口資訊。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">2-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">報導期間、頻率及聯絡人</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">報告頻率與涵蓋期間</h5>
            <p>本公司之永續報告書頻率為一年一次，通常於每年的第二季度發布，報導期間為發布日前一年的 1 月 1 日至 12 月 31 日，其週期與範圍與財務報告一致。本報告書發行日期為 2025 年 7 月 30 日，報告期間為 2024 年 1 月 1 日至 2024 年 12 月 31 日，同財務資訊報導期間。</p>
            <h5 class="font-semibold mt-2">聯絡資訊</h5>
            <p>如果您對本公司的報告有任何問題或需要進一步的資訊，請聯絡本公司企業永續部門聯絡人，非常歡迎您的回饋和建議，並期待與您進一步交流</p>
            <p>Email：Sustainability@xxenergy.com<br>電話：02-2222222 #222</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '聯絡資訊 (GRI 2-3)',
            fields: [
                { id: 'contact_unit', label: '聯絡單位', type: 'text', placeholder: '永續發展小組' },
                { id: 'contact_window', label: '聯絡窗口', type: 'text', placeholder: '王小明' },
                { id: 'contact_phone', label: '電話', type: 'text', placeholder: '0912-345-678' },
                { id: 'contact_email', label: '電子信箱', type: 'text', placeholder: 'ABC_ESG@abc.com' },
                { id: 'contact_website', label: '公司 ESG 專區網站', type: 'text', placeholder: 'https://www.abc.com/tw/esgIndex.html' },
                { id: 'contact_address', label: '公司地址', type: 'text', placeholder: '【公司地址】' },
            ]
        }
    ]
  },
  {
    id: 'form-1-04',
    title: '1.04 其他',
    description: '本章節用於補充「報告書資訊」相關的其他資訊。',
    groups: [
        {
            title: '其他資訊',
            fields: [
                { id: 'other_info_1_04', label: '補充說明', type: 'textarea', rows: 10, placeholder: '請在此填寫其他相關資訊。' }
            ]
        }
    ]
  }
];

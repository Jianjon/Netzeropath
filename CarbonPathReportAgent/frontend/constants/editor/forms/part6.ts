import type { DataForm } from '../../../types';

const griTableStyles = "w-full text-sm my-2 border-collapse border border-gray-300";
const griThStyles = "border border-gray-300 p-2 text-left font-semibold bg-gray-100";
const griTdStyles = "border border-gray-300 p-2";

export const FORMS_PART_6: DataForm[] = [
  {
    id: 'form-6-01',
    title: '6.01 氣候變遷 (TCFD)',
    description: `依循 TCFD 框架，揭露氣候變遷相關的治理、策略、風險管理、指標與目標。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">201-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">氣候變遷所產生的財務影響及其它風險與機會</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 201-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司依據 TCFD 指引所定義的風險與機會，透過多面向議題的蒐集、跨部門討論及外部專家諮詢，具體識別對公司至關重要的重大風險與機會議題，並分析其潛在發生情境、衝擊程度及財務影響。</p>
            <p>為了確保辨識過程的全面性，分析重點聚焦在三大領域：營運（減量、天災）、產品與供應鏈、以及市場。本公司全面盤點涵蓋整體價值鏈之氣候風險與機會，並精準提出相應的策略。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '1. 治理 (Governance)',
        description: '揭露組織對氣候相關風險與機會的治理情況。',
        fields: [
          { id: 'tcfd_gov_board_supervision', label: 'a) 董事會的監督情形', type: 'textarea', rows: 4, placeholder: '描述董事會如何監督氣候相關議題，例如：監督的頻率、聽取報告的單位、如何確保董事會成員具備相關知能等。' },
          { id: 'tcfd_gov_management_role', label: 'b) 管理階層的角色', type: 'textarea', rows: 4, placeholder: '描述管理階層（如永續委員會、特定高階主管）在鑑別、評估與管理氣候相關風險與機會中所扮演的角色與職責。' }
        ]
      },
      {
        title: '2. 策略 (Strategy)',
        description: '揭露氣候相關風險與機會對組織業務、策略及財務規劃的實際與潛在衝擊。',
        fields: [
          {
            id: 'tcfd_strategy_risks_opportunities',
            label: 'a) 已鑑別的氣候相關風險與機會',
            type: 'list',
            buttonLabel: '新增風險/機會項目',
            description: '請列出短、中、長期的主要氣候風險與機會，並說明其對財務的潛在影響及公司的因應策略。',
            itemFields: [
              { id: 'type', label: '類別', type: 'select', options: ['轉型風險', '實體風險', '機會'] },
              { id: 'description', label: '風險/機會描述', type: 'text', placeholder: '例如：碳費徵收導致營運成本增加' },
              { id: 'time_horizon', label: '時間範疇', type: 'select', options: ['短期', '中期', '長期'] },
              { id: 'financial_impact', label: '潛在財務衝擊', type: 'text', placeholder: '例如：增加營運成本、資產減損' },
              { id: 'response_strategy', label: '因應策略', type: 'text', placeholder: '例如：導入內部碳定價、投資節能設備' },
            ]
          },
          { id: 'tcfd_strategy_resilience', label: 'b) 策略韌性與情境分析', type: 'textarea', rows: 6, placeholder: '描述公司策略在不同氣候情境（例如升溫 1.5°C 或 2.7°C）下的韌性。請說明所使用的情境、假設、分析結果，以及這些結果如何影響您的策略。' }
        ]
      },
      {
        title: '3. 風險管理 (Risk Management)',
        description: '揭露組織如何鑑別、評估及管理氣候相關風險。',
        fields: [
          { id: 'tcfd_risk_identification_process', label: 'a) 鑑別與評估風險的流程', type: 'textarea', rows: 4, placeholder: '描述公司用來鑑別與評估氣候風險的流程，例如：使用的工具、評估的範圍、判斷重大性的標準等。' },
          { id: 'tcfd_risk_management_process', label: 'b) 管理風險的流程', type: 'textarea', rows: 4, placeholder: '描述公司管理氣候風險的具體流程，例如：風險緩解措施的決策過程、權責單位等。' },
          { id: 'tcfd_risk_integration', label: 'c) 整合至整體風險管理', type: 'textarea', rows: 4, placeholder: '說明氣候風險管理如何整合至公司整體的企業風險管理(ERM)框架中。' }
        ]
      },
      {
        title: '4. 指標與目標 (Metrics and Targets)',
        description: '揭露用於評估與管理氣候相關風險與機會的指標及目標。',
        fields: [
          { id: 'tcfd_metrics_used', label: 'a) 使用的指標', type: 'textarea', rows: 5, placeholder: '條列出公司用以評估氣候風險與機會的指標，例如：溫室氣體排放量、能源消耗量、水資源使用、與氣候相關的資本支出等。' },
          { id: 'tcfd_ghg_emissions_link', label: 'b) 溫室氣體排放量與相關風險', type: 'textarea', rows: 2, placeholder: '說明範疇一、二及（若適用）三的溫室氣體排放量，並可引導讀者至報告書中更詳細的數據章節。' },
          {
            id: 'tcfd_targets',
            label: 'c) 溫室氣體減量目標',
            type: 'list',
            buttonLabel: '新增減量目標',
            itemFields: [
              { id: 'time_horizon', label: '時間範疇', type: 'select', options: ['短期', '中期', '長期'] },
              { id: 'target_year', label: '目標年份', type: 'text', placeholder: '2030' },
              { id: 'target_description', label: '目標描述', type: 'text', placeholder: '範疇一與範疇二排放量較 2020 年減少 42%' },
              { id: 'base_year', label: '基準年', type: 'text', placeholder: '2020' },
              { id: 'progress', label: '目前進度 (%)', type: 'number', placeholder: '15' },
            ]
          },
           { id: 'tcfd_internal_carbon_price', label: 'd) 內部碳定價 (若有)', type: 'textarea', rows: 3, placeholder: '若公司有使用內部碳定價，請說明其價格、應用範圍與如何影響決策。' }
        ]
      }
    ]
  },
  {
    id: 'form-6-02-1',
    title: '6.02.1 溫室氣體管理之策略、方法、目標',
    description: `說明溫室氣體管理的策略與減量目標。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">305-5</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">溫室氣體排放減量</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 305-5 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司訂有年度節能減碳目標並持續推動多項節能方案，主要分為辦公室節能及製程節能兩大類別，2024 年共執行 30 件專案，總節能成效為較 2023 年節省約 181 千兆焦耳，其中節電率達 3%，減碳成效約 24.74 tCO2e。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '溫室氣體管理及減量目標',
        fields: [
          { id: 'ghg_base_year_reason', label: '基準年選定原因', type: 'textarea', rows: 2, placeholder: '2020 年進行首次碳盤查，並將此年盤查結果設定為本公司減碳基準年。' },
          { id: 'ghg_base_year_data', label: '溫室氣體減量基準年及其數據、減量目標', type: 'text', placeholder: '基準年: 2020, 目標: 2025 年將範疇一和範疇二的排放量較基準年減少 30%。' }
        ]
      },
      {
        title: '溫室氣體策略及具體行動計畫',
        fields: [
          { id: 'ghg_strategy_plan', label: '策略及行動計畫', type: 'textarea', rows: 8, placeholder: '在範疇一減量上，ABC 公司參考政府頒布的「使用高效率動力設備，加速汰換老舊設備」節能減碳方針，並考量未來國內碳費法規落地、碳權市場交易漸趨成熟之趨勢，當擴充新廠房與空間時，以優先採用低碳排之設備，並全面汰換燃油公務車改採電動化車輛使用、將原先所燃燒的煤炭改為高熱值替代品燃料，以降低產品製程所排放之溫室氣體。\n除了降低資本財相關的溫室氣體產出外，ABC 公司也注重產品和製程方面的減碳措施。例如，在主要的智慧型裝置產品方面，ABC 公司採取了多項技術改進，旨在降低整體碳足跡並提高能源效率。' },
          { id: 'ghg_calculation_methodology', label: '減量計算方法學/工具', type: 'textarea', rows: 3, placeholder: '排放量數據皆依循 ISO 14064-1 標準計算，並已經過外部查驗認證。' },
          { id: 'ghg_reduction_progress', label: '年度減量目標達成情形', type: 'textarea', rows: 3, placeholder: 'ABC 公司每年設定的範疇一與範疇二排放減量目標為 1%。然而，2024 年範疇一的排放量達到 4,313.06 公噸 CO2e...相比前一年，範疇一與範疇二的總排放量增加了 2,092.37 公噸 CO2e' }
        ]
      }
    ]
  },
  {
    id: 'form-6-02-2',
    title: '6.02.2 溫室氣體排放量',
    description: `揭露範疇一、二、三的溫室氣體排放量數據。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">305-1 & 305-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">直接（範疇一）溫室氣體排放 & 能源間接（範疇二）溫室氣體排放</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 305-1 + 305-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司於 2024 年首次依據 ISO14064-1：2018 進行溫室氣體盤查，將其設定為盤查基準年，藉以掌握溫室氣體排放情形，並據以進行後續減碳規畫。為提高盤查資訊與報告之可信度，以下數據皆通過第三方單位查證。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">305-3 & 305-4</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">其它間接（範疇三）溫室氣體排放 & 溫室氣體排放密集度</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">305-3 + 305-4 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司採用重大性鑑別標準準則，考量排放量、改善潛力、量化方法等評估因子，鑑別並揭露範疇 3 類別項目。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">305-6</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">破壞臭氧層物質的排放</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 305-6 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <h5 class="font-semibold">範例（有排放）</h5>
            <p>本公司於製程中使用含有臭氧層破壞潛勢之氯氟碳化物（CFCs）作為製造過程中的冷卻劑，在 2023 年度共排放了約 0.09 公噸 CFC-11 當量的臭氧層破壞物質（ODS）。該 ODS 的排放來自於特定製程階段的冷媒洩漏與維修過程中的未回收冷媒。本公司持續投入經費引進先進設備並持續優化維護流程，近年 ODS 排放量已有顯著下降，未來仍將持續努力減少營運對環境的衝擊</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">305-7</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">氮氧化物(NOx)、硫氧化物(SOx)，及其它重大的氣體排放</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 305-7 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司空氣污染物排放包含氮氧化物(NOx)、硫氧化物(SOx)、揮發性有機化合物(VOC)、懸浮微粒(PM)等，皆已設有處理防治設備，並持續落實源頭管理改善製程設備等，降低空氣污染排放造成之環境衝擊。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '溫室氣體排放總量與強度',
        fields: [
          { id: 'ghg_reporting_standard', label: '盤查標準', type: 'text', placeholder: 'ISO 14064-1:2018' },
          {
            id: 'ghg_emissions_summary',
            label: '溫室氣體排放量分析表',
            type: 'list',
            buttonLabel: '新增年度數據',
            itemFields: [
                { id: 'year', label: '年度', type: 'text', placeholder: '2024' },
                { id: 'scope1', label: '範疇一 (tCO2e)', type: 'number', placeholder: '4313.06' },
                { id: 'scope2', label: '範疇二 (tCO2e)', type: 'number', placeholder: '2715.82' },
                { id: 'scope3', label: '範疇三 (tCO2e)', type: 'number', placeholder: '7028.88' },
                { id: 'total', label: '總計 (tCO2e)', type: 'number', placeholder: '7028.88' },
                { id: 'intensity', label: '排放密集度 (tCO2e/百萬元營業額)', type: 'number', placeholder: '0.517' },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'form-6-03-1',
    title: '6.03.1 能源使用政策',
    description: `說明公司的能源使用效率政策與節能成效。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">302-4</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">減少能源消耗</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 302-4 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司訂有年度節能目標並持續推動多項節能方案，主要分為辦公室節能及製程節能兩大類別，2024 年共執行 30 件專案，總節能成效為較 2023 年節省約 181 十億焦耳，其中節電率達 3%。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '能源使用效率政策',
            fields: [
                { id: 'energy_policy_description', label: '提升能源使用效率政策', type: 'textarea', rows: 5, placeholder: 'ABC 公司持續致力於提升能源使用效率，通過設備升級和多種節能措施，在節約能源的同時成功增加了生產產量，有效提升了整體生產效率。公司已有 3 個生產據點獲得 ISO 50001 能源管理系統認證，並計劃在 2025 年進一步擴大 ISO 50001 的導入範圍。通過結合節能計劃，公司致力於降低生產用電量並提高產品生產效率。' },
            ]
        },
        {
            title: '節能成效',
            fields: [
                {
                    id: 'energy_saving_list',
                    label: '節能成效列表',
                    type: 'list',
                    buttonLabel: '新增能源類型',
                    itemFields: [
                        { id: 'energy_type', label: '能源類型', type: 'text', placeholder: '天然氣' },
                        { id: 'saving_amount', label: '節約量', type: 'text', placeholder: '20 立方公尺' },
                        { id: 'consumption_reduction_gj', label: '減少能耗 (GJ)', type: 'number', placeholder: '0.67' },
                        { id: 'energy_unit_calorific', label: '單位能源熱值', type: 'text', placeholder: '8000 千卡/立方公尺' },
                        { id: 'calorific_coefficient', label: '熱值係數', type: 'text', placeholder: '4186.8' },
                    ]
                }
            ]
        }
    ]
  },
  {
    id: 'form-6-03-2',
    title: '6.03.2 能源使用情況',
    description: `揭露組織內部與外部的能源消耗量。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">302-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">組織內部的能源消耗量</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司營運所需能源主要為電力為最大宗，另包含柴油、液化天然氣、天然氣、汽油等，2024 年能源消耗總量約為 10,945.35GJ。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">302-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">組織外部的能源消耗量</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司參照溫室氣體盤查之範疇三分類，鑑別來自上下游營運活動的能源消耗，2023 年外部能源總消耗為 17,966,031 仟焦耳。</p>
        </td></tr>
      </tbody>
    </table>
     <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">302-3</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">能源密集度</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司營運所需能源主要為電力為最大宗，另包含柴油、液化天然氣、天然氣、汽油等，2024 年能源消耗總量約為 10,945.35GJ。</p>
            <p>能源密集度: 0.11 GJ/百萬元</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '能源消耗分析表 (組織內部)',
            fields: [
                { id: 'self_generated_energy_description', label: '自產能源說明', type: 'textarea', rows: 3, placeholder: '【請說明是否有架設太陽能板等自產能源設備】' },
                {
                    id: 'internal_consumption_list',
                    label: '能源消耗列表',
                    type: 'list',
                    buttonLabel: '新增能源項目',
                    itemFields: [
                        { id: 'fuel_type', label: '能耗項目', type: 'text', placeholder: '汽油(公升)' },
                        { id: 'year_current', label: '報告年度消耗量', type: 'number', placeholder: '157354' },
                        { id: 'year_minus_1', label: '報告年度-1消耗量', type: 'number', placeholder: '151670' },
                        { id: 'year_minus_2', label: '報告年度-2消耗量', type: 'number', placeholder: '137314' },
                    ]
                },
                { id: 'energy_intensity', label: '能源密集度 (GJ/仟噸)', type: 'number', placeholder: '87.79' },
            ]
        },
        {
            title: '組織外部能源消耗量',
            fields: [
                { id: 'external_consumption_gj', label: '組織外部能源消耗量 (GJ)', type: 'number', placeholder: '5005100.52' },
                { id: 'external_intensity', label: '組織外部能源密集度 (GJ/新台幣)', type: 'number', placeholder: '12547.52' },
            ]
        }
    ]
  },
  {
    id: 'form-6-04-1',
    title: '6.04.1 水資源管理或減量目標',
    description: `說明公司的水資源管理策略與目標。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">303-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">共享水資源之相互影響</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 303-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司營運主要水資源來源為自來水，用於製程、冷卻系統和員工日常需求，並建有雨水回收系統。本公司運用 WRI Aqueduct Water Risk Atlas 工具定期評估各生產據點所處區域的水風險指標等級，目前所有臺灣營運據點均未位於高水資源壓力地區。然為因應氣候變遷導致降雨模式變化產生的水資源短缺風險，我们透過設置儲水池做為主要緊急應變措施。此外，本公司以單位產品用水量較前一年度減少 1%為目標，為達到此一目標，持續推動各項節水措施，如製程技術開發、建置廢水回收系統等，以提升用水效率，同時降低水資源環境衝擊。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">303-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">與排水相關衝擊的管理</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 303-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司各廠區使用後之廢水皆經由廠內廢水處理設施妥善處理，符合放流水標準後排放，除了內部水質檢測外，同步委由第三方進行廢水水質採樣與分析，避免廢水排放對環境造成影響，確保廢水水質均符合當地放流水標準。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '水資源管理',
            fields: [
                { id: 'water_management_strategy', label: '水資源管理策略', type: 'textarea', rows: 4, placeholder: '在全球極端氣候的影響下，水資源日益減少，許多地區面臨旱災風險。ABC 公司使用 WRI 的水風險評估工具分析臺灣的水資源狀況，顯示目前處於低風險範圍內。ABC 公司遵循 ISO 46001 水資源管理系統，建立了全面的管理機制，包括水資源管理、風險分析、目標設定和持續節水等措施，同時與供應商共同研發節水技術及水資源回收系統，降低用水量，並建立緊急水車供應鏈，每年定期進行水車載運演練，確保營運與產線運作的供水穩定。' },
                { id: 'water_source', label: '主要用水來源', type: 'textarea', rows: 2, placeholder: '公司用水主要來自自來水，主要用於員工生活及廠房設備。' },
                { id: 'wastewater_management', label: '排放水管理', type: 'textarea', rows: 4, placeholder: 'ABC 公司確保排水系統放流水質符合環保要求，少量生產廢水經過廠內處理設施處理後排放，生活用水通過污水系統處理，確保對環境無顯著影響。' },
            ]
        },
        {
            title: '水資源管理或減量目標',
            fields: [
                { id: 'water_goals_description', label: '目標制定流程與內容', type: 'textarea', rows: 4, placeholder: '本公司依據水利署舉辦之水資源溝通會議，訂定水資源管理或減量目標，將公共政策與本公司之減量目標結合。' },
            ]
        }
    ]
  },
  {
    id: 'form-6-04-2',
    title: '6.04.2 用水情況',
    description: `揭露取水、排水與耗水量的詳細數據。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">303-3 & 303-4 & 303-5</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">取水量 & 排水量 & 耗水量</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>2024 年，本公司總取水量為 416,000 千立方公尺，較前一年減少 3.03%。未來將持續減少 1%的用水量，並考慮引入循環水資源利用措施，以降低水資源短缺對營運的影響。相關用水數據已經過第三方確信，確信報告請參考附錄。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '用水情況 (GRI 303-3, 303-4, 303-5)',
        fields: [
          {
            id: 'water_usage_description',
            label: '用水情況說明',
            type: 'textarea',
            rows: 4,
            placeholder: '2024 年，ABC 公司總取水量為 416,000 千立方公尺，較前一年減少 3.03%。未來將持續減少 1%的用水量，並考慮引入循環水資源利用措施，以降低水資源短缺對營運的影響。相關用水數據已經過第三方確信，確信報告請參考附錄。'
          },
          {
            id: 'water_withdrawal_list',
            label: '總取水量 (千立方公尺)',
            type: 'list',
            buttonLabel: '新增取水類別',
            itemFields: [
              { id: 'source', label: '取水類別', type: 'text', placeholder: '地表水' },
              { id: 'year_current', label: '報告年度', type: 'number', placeholder: '322300' },
              { id: 'year_minus_1', label: '報告年度-1', type: 'number', placeholder: '354090' },
              { id: 'year_minus_2', label: '報告年度-2', type: 'number', placeholder: '359130' },
            ]
          },
          {
            id: 'water_discharge_list',
            label: '總排水量 (千立方公尺)',
            type: 'list',
            buttonLabel: '新增排水類別',
            itemFields: [
              { id: 'destination', label: '排水類別', type: 'text', placeholder: '地表水' },
              { id: 'year_current', label: '報告年度', type: 'number', placeholder: '37559' },
              { id: 'year_minus_1', label: '報告年度-1', type: 'number', placeholder: '39723' },
              { id: 'year_minus_2', label: '報告年度-2', type: 'number', placeholder: '41190' },
            ]
          },
          {
            id: 'water_consumption_total',
            label: '總耗水量 (千立方公尺)',
            type: 'number',
            placeholder: '398329',
            description: '總耗水量=總取水量-總排水量'
          },
          {
            id: 'water_stress_area_list',
            label: '水資源壓力地區的取水量及排水量 (千立方公尺)',
            type: 'list',
            buttonLabel: '新增項目',
            itemFields: [
              { id: 'item', label: '項目', type: 'select', options: ['總取水量', '總排水量', '總耗水量'] },
              { id: 'year_current', label: '報告年度', type: 'number' },
              { id: 'year_minus_1', label: '報告年度-1', type: 'number' },
              { id: 'year_minus_2', label: '報告年度-2', type: 'number' },
            ]
          },
        ]
      }
    ]
  },
  {
    id: 'form-6-05-1',
    title: '6.05.1 廢棄物管理或減量目標',
    description: `說明公司的廢棄物管理政策與減量目標。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">306-1</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">廢棄物的產生與廢棄物相關顯著衝擊</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 306-1 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>2024 年，本公司持續對營運活動中所產生的廢棄物進行監控和管理，並深入分析這些廢棄物對環境和社會可能造成的顯著影響。根據內部數據及評估，本公司識別出導致廢棄物衝擊的具體來源及相關活動，並採取了一系列的改善措施以降低這些衝擊。</p>
            <p>本公司主要投入的物料為原鋼材和輔助材料，在鋼鐵生產過程中將產生大量的鋼渣、粉塵以及廢水，此外，公司在生產過程中使用的包裝材料，如塑膠包裝和紙箱，如果未能妥善處理，會加劇垃圾填埋場的負擔，並對環境構成長期威脅。針對相關的廢棄物產生，本公司每年制定廢棄物改善計畫。2024 年提升對鋼渣的回收利用，運用更高效的技術來促進資源再利用，減少鋼渣進入垃圾填埋場的數量。在包裝材料的使用上，公司逐步採用了可回收或生物降解的材料，以降低對環境的長期影響。除此之外，公司還與上下游供應鏈夥伴密切合作，共同推動減少廢棄物產生的策略，並建立更完善的回收系統。</p>
        </td></tr>
      </tbody>
    </table>
    <table class="${griTableStyles} mt-4">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">306-2</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">廢棄物相關顯著衝擊之管理</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 306-2 範例</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <p>本公司針對產品所產生的廢棄物對環境造成的影響，制定一系列的改善措施，在物料選擇和產品設計上，優先使用壽命長、可修復的材料，並逐步替換有害物料。此外，透過採購再生物料，減少對有限資源的依賴。</p>
            <p>在價值鏈合作方面，公司與具有健全廢棄物管理標準的供應商合作，並推動產業共生計畫，將生產副產品轉化為其他組織的原材料。同時，參與產品生命週期的延長及完善計畫，建立產品回收機制，確保廢棄物可以妥善處理。此外，為有效管理廢棄物，公司建立了產品回收系統，並推動逆向物流，確保廢棄物被有效回收和再利用。針對外包的廢棄物管理，公司通過合約和法律義務，確保第三方遵守環保標準。</p>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
      {
        title: '廢棄物管理',
        fields: [
          { id: 'waste_management_framework', label: '管理框架', type: 'text', placeholder: 'ISO14001 管理程序' },
          { id: 'waste_management_policy', label: '管理政策/減量目標', type: 'textarea', rows: 4, placeholder: 'ABC 公司遵循 ISO 14001 環境管理系統設置專責單位，確保從廢棄物的產生到處置皆妥善處裡...。' },
          { id: 'waste_input_sources', label: '投入來源', type: 'textarea', rows: 3, placeholder: '公司主要使用上游供應商提供的原料及包裝材料（如棧板、紙箱、塑膠），這些材料在物流與生產過程中可能導致廢棄物的產生。' },
          { id: 'waste_activity_sources', label: '活動來源', type: 'textarea', rows: 3, placeholder: '公司自身營運活動，特別是生產汽車電子產品的過程中，可能產生異丙醇等有害廢棄物。' },
          { id: 'waste_output_types', label: '產出類型', type: 'textarea', rows: 3, placeholder: '廢棄物總量包括一般廢棄物與有害廢棄物，對環境可能帶來潛在衝擊。' },
          { id: 'waste_disposal_method', label: '處置方式', type: 'textarea', rows: 4, placeholder: '對於自身營運活動及供應商產生的廢棄物，公司委託合格的第三方處理商進行焚化、再利用或其他合法處置。為確保第三方處理商按照合約與法律義務妥善管理廢棄物，公司在合作前進行嚴格的資格審查...' },
          { id: 'waste_data_management', label: '數據管理', type: 'textarea', rows: 4, placeholder: '公司建立完整的廢棄物數據蒐集與監測流程，從廢棄物產生點開始設置記錄系統，精確追蹤廢棄物的產生量、類型及處理方式。' },
        ]
      }
    ]
  },
  {
    id: 'form-6-05-2',
    title: '6.05.2 廢棄物產生情況',
    description: `揭露有害與非有害廢棄物的產生、處置與回收情況。`,
    griReference: `<table class="${griTableStyles}">
      <thead><tr><th class="${griThStyles}" colspan="2">GRI 揭露項目</th></tr></thead>
      <tbody>
        <tr><td class="${griTdStyles} font-semibold">揭露項目編號</td><td class="${griTdStyles}">306-3, 306-4, 306-5</td></tr>
        <tr><td class="${griTdStyles} font-semibold">揭露項目內容</td><td class="${griTdStyles}">廢棄物的產生, 處置移轉, 直接處置</td></tr>
        <tr><td class="${griTdStyles} font-semibold bg-gray-100" colspan="2">GRI 306-3, 306-4, 306-5 範例 (單位：公噸)</td></tr>
        <tr><td class="${griTdStyles}" colspan="2">
            <table class="w-full text-sm my-2 border-collapse">
              <thead>
                <tr>
                  <th class="${griThStyles}" rowspan="3"></th>
                  <th class="${griThStyles}" rowspan="3"></th>
                  <th class="${griThStyles}" rowspan="3"></th>
                  <th class="${griThStyles}" colspan="3">處置方式</th>
                </tr>
                <tr>
                  <th class="${griThStyles}">2024</th>
                  <th class="${griThStyles}">2023</th>
                  <th class="${griThStyles}">2022</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="${griTdStyles}" rowspan="4" style="writing-mode: vertical-rl; text-orientation: mixed;"><strong>非再利用及回收處理</strong></td>
                  <td class="${griTdStyles}" rowspan="2">一般事業廢棄物</td>
                  <td class="${griTdStyles}">製程廢棄物</td>
                  <td class="${griTdStyles}">23,309</td><td class="${griTdStyles}">25,709</td><td class="${griTdStyles}">25,394</td>
                </tr>
                <tr>
                  <td class="${griTdStyles}">生活廢棄物</td>
                  <td class="${griTdStyles}">411</td><td class="${griTdStyles}">155</td><td class="${griTdStyles}">167</td>
                </tr>
                 <tr>
                  <td class="${griTdStyles}" rowspan="1">有害事業廢棄物</td>
                  <td class="${griTdStyles}">製程廢棄物</td>
                  <td class="${griTdStyles}">557</td><td class="${griTdStyles}">740</td><td class="${griTdStyles}">719</td>
                </tr>
                 <tr>
                  <td class="${griTdStyles} font-semibold" colspan="2">總量</td>
                  <td class="${griTdStyles} font-semibold">174,492</td><td class="${griTdStyles} font-semibold">189,318</td><td class="${griTdStyles} font-semibold">149,527</td>
                </tr>
                 <tr>
                  <td class="${griTdStyles}" rowspan="5" style="writing-mode: vertical-rl; text-orientation: mixed;"><strong>再利用及回收處理</strong></td>
                  <td class="${griTdStyles}" rowspan="3">一般事業廢棄物</td>
                  <td class="${griTdStyles}">製程廢棄物</td>
                  <td class="${griTdStyles}">1,658</td><td class="${griTdStyles}">1,604</td><td class="${griTdStyles}">1,337</td>
                 </tr>
                 <tr>
                  <td class="${griTdStyles}">生活廢棄物</td>
                  <td class="${griTdStyles}">215</td><td class="${griTdStyles}">361</td><td class="${griTdStyles}">373</td>
                 </tr>
                 <tr>
                  <td class="${griTdStyles}">製程廢棄物</td>
                  <td class="${griTdStyles}">1,824</td><td class="${griTdStyles}">1,491</td><td class="${griTdStyles}">1,340</td>
                 </tr>
                 <tr>
                  <td class="${griTdStyles}" rowspan="1">有害事業廢棄物</td>
                  <td class="${griTdStyles}">製程廢棄物</td>
                  <td class="${griTdStyles}">1,007</td><td class="${griTdStyles}">2,085</td><td class="${griTdStyles}">4,939</td>
                 </tr>
                 <tr>
                  <td class="${griTdStyles} font-semibold" colspan="2">總量</td>
                  <td class="${griTdStyles} font-semibold">15,718</td><td class="${griTdStyles} font-semibold">19,270</td><td class="${griTdStyles} font-semibold">23,238</td>
                 </tr>
                 <tr>
                    <td class="${griTdStyles} font-semibold" colspan="3">廢棄物總量</td>
                    <td class="${griTdStyles} font-semibold">190,210</td><td class="${griTdStyles} font-semibold">208,588</td><td class="${griTdStyles} font-semibold">172,765</td>
                 </tr>
              </tbody>
            </table>
        </td></tr>
      </tbody>
    </table>`,
    groups: [
        {
            title: '廢棄物產生情況',
            fields: [
                { id: 'waste_generation_description', label: '廢棄物產生情況說明', type: 'textarea', rows: 8, placeholder: 'ABC 公司在 2024 年廢棄物總量為 190,210 噸，較 2023 年減少 18,378 噸，廢棄物減量幅度為 8.81%，達成年減量 1%的目標，主要廢棄物產生來源如下：\n- 廠區的殘材與金屬屑：ABC 公司秉持循環再生和資源最大化利用的精神，將廠區內產生的殘材和金屬屑全數出售給已簽約的合法營運廢鐵廠商，由其進行回收和重熔處理。\n- 廠區的生活垃圾與一般事業廢棄物：依據廢棄物清理法規定，ABC 公司將生活垃圾和一般事業廢棄物交由符合環保法規且具備專業處理資質的承攬廠商處置。\n- 辦公室的生活垃圾與一般事業廢棄物：台北總部的廢棄物處理委託第三方合法設立的廢棄物處理廠商進行處置。' }
            ]
        }
    ]
  },
  {
    id: 'form-6-06',
    title: '6.06 其他',
    description: '本章節用於補充「環境面」相關的其他資訊。',
    groups: [
      {
        title: '其他資訊',
        fields: [
          { id: 'other_info_6_06', label: '補充說明', type: 'textarea', rows: 10, placeholder: '請在此填寫其他相關資訊。' }
        ]
      }
    ]
  }
];
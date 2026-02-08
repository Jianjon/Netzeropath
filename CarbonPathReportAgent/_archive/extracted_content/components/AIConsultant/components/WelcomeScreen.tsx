import React, { useState, useEffect, useRef } from 'react';
import type { UserProfile } from '../types';
import { SparklesIcon } from './Icons';

interface WelcomeScreenProps {
  onStartSurvey: (userProfile: UserProfile) => void;
  isLoading: boolean;
  hasSavedProgress?: boolean;
  onResume?: () => void;
}

const courseCategories = [
  {
    name: '🔹 碳管理與環境系統',
    topics: [
      'ISO 14064-1: 溫室氣體盤查',
      'ISO 14064-2: 溫室氣體減量專案',
      'ISO 14001: 環境管理系統',
      'ISO 14067: 產品碳足跡',
      'ISO 14068: 碳中和',
      'ISO 50001: 能源管理系統',
      'ISO 20400: 永續採購',
      'ISO 20121: 活動永續性管理',
      'ISO 59004: 循環經濟 — 架構與原則',
      'ISO 59010: 循環經濟 — 商業模式與價值網絡',
      'ISO 59020: 循環經濟 — 衡量與評估',
    ],
  },
  {
    name: '🔹 AI 與資料治理相關',
    topics: [
      'ISO/IEC 42001: AI 管理系統 (AIMS)',
      'ISO/IEC 23894: 人工智慧風險管理',
      'ISO/IEC 23053: AI 系統生命週期流程框架',
      'ISO/IEC 22989: 人工智慧 — 概念與術語',
      'OECD AI Principles / EU AI Act 導入指南',
    ]
  },
  {
    name: '🔹 資訊與隱私相關',
    topics: [
      'ISO/IEC 27001: 資訊安全管理系統',
      'ISO/IEC 27701: 隱私資訊管理',
    ]
  },
  {
    name: '🔹 ESG 深化／前沿領域',
    topics: [
      'TCFD / IFRS S2: 氣候相關財務揭露',
      'TNFD: 自然相關財務揭露',
      'SBTi / Net-Zero Standard: 科學基礎減量目標',
      'GRI Standards (2021): 永續報告標準',
      'ISO IWA-48: ESG 關鍵績效指標',
    ]
  }
];

interface TopicConfig {
  roles: string[];
  experiences: string[];
}

const topicConfigurations: Record<string, TopicConfig> = {
  'ISO 14064-1: 溫室氣體盤查': {
    roles: ['永續/ESG 經理或專員', '廠務/環安衛 (EHS) 人員', '供應鏈管理人員', '財務/會計部門人員', '企業高階主管', '內部稽核人員'],
    experiences: ['剛接觸溫盤，需要建立完整概念', '已參與過部分數據收集，想了解標準化流程', '負責主導盤查專案，尋求最佳實務', '需要對外報告或應對查證'],
  },
  'ISO 14064-2: 溫室氣體減量專案': {
    roles: ['減碳專案開發人員', '碳資產管理經理', '永續發展顧問', '企業永續部門 (尋求抵換專案)', '財務分析師 (評估專案效益)', '查證/確證機構人員'],
    experiences: ['熟悉溫盤 (14064-1)，但對專案層級陌生', '正在開發具體減量專案，需量化效益', '目標是為專案產生可交易的碳權', '需要評估外部減量專案的品質與可信度'],
  },
  'ISO 14001: 環境管理系統': {
    roles: ['廠務/環安衛 (EHS) 人員', '永續/ESG 經理', '品質管理人員', '營運主管', '法規遵循專員', '企業高階主管'],
    experiences: ['初次導入環境管理系統', '現有系統需要更新至新版標準', '尋求整合 ISO 14001 與其他管理系統', '負責內部稽核或管理審查'],
  },
  'ISO 14067: 產品碳足跡': {
    roles: ['產品開發/設計人員', '供應鏈管理人員', '永續/ESG 經理', '行銷/品牌經理', '生命週期評估 (LCA) 專家'],
    experiences: ['剛開始探索產品碳足跡', '需要為特定產品進行計算', '希望將碳足跡整合至產品設計流程', '應對客戶或供應鏈的碳足跡要求'],
  },
  'ISO 14068: 碳中和': {
    roles: ['企業高階主管', '永續/ESG 策略長', '財務長 (CFO)', '減碳專案經理', '對外關係負責人'],
    experiences: ['正在規劃企業的淨零/碳中和路徑', '已完成溫盤，下一步是減量與抵換', '尋求宣告碳中和的公信力', '評估碳權或減量專案的品質'],
  },
  'ISO 50001: 能源管理系統': {
    roles: ['廠務/設施管理人員', '能源經理', '生產線主管', '採購部門人員 (負責能源採購)', '永續/ESG 經理'],
    experiences: ['公司剛開始考慮節能措施', '已有一些節能專案，但缺乏系統化管理', '負責建立或維護能源管理系統', '尋求持續改善能源績效的方法'],
  },
  'ISO 20400: 永續採購': {
    roles: ['採購/供應鏈管理人員', '永續/ESG 經理', '供應商關係經理', '合規/風險管理人員', '產品開發人員'],
    experiences: ['希望將永續性納入採購決策', '需要建立供應商評估準則', '應對來自客戶的供應鏈永續要求', '尋求降低供應鏈的社會與環境風險'],
  },
  'ISO 20121: 活動永續性管理': {
    roles: ['活動/策展公司人員', '企業會議/公關部門', '場館營運經理', '永續/CSR 負責人', '行銷與贊助商關係經理'],
    experiences: ['初次規劃大型永續活動', '希望為現有活動導入永續性管理', '需要對活動的利害關係人進行溝通', '目標是取得 ISO 20121 認證'],
  },
  'ISO IWA-48: ESG 關鍵績效指標': {
    roles: ['永續/ESG 報告編制人員', '投資者關係 (IR) 經理', '企業策略規劃師', '人力資源經理', '風險管理與合規部門'],
    experiences: ['剛開始建立 ESG 數據追蹤系統', '希望提升 ESG 報告的品質與可信度', '需要向董事會或投資人報告 ESG 績效', '尋求將 ESG 指標與營運績效連結'],
  },
  'ISO 59004: 循環經濟 — 架構與原則': {
    roles: ['企業策略與創新部門', '永續發展經理', '產品設計師', '營運主管', '高階管理層'],
    experiences: ['對循環經濟感到好奇，想了解其商業潛力', '負責為公司制定初步的循環經濟策略', '希望向團隊介紹循環經濟的核心概念', '正在評估導入循環模式的可行性'],
  },
  'ISO 59010: 循環經濟 — 商業模式與價值網絡': {
    roles: ['商業開發經理', '產品經理', '供應鏈/物流專家', '策略合作夥伴經理', '財務分析師'],
    experiences: ['已了解循環經濟基礎，尋求具體商業模式', '負責開發「產品即服務」等新模式', '需要與供應鏈夥伴合作建立循環生態系', '評估循環商業模式的財務效益'],
  },
  'ISO 59020: 循環經濟 — 衡量與評估': {
    roles: ['永續/ESG 數據分析師', '營運/生產效率專家', '財務/成本會計人員', '內部稽核與流程改善人員', '供應鏈數據管理師'],
    experiences: ['需要量化公司的循環轉型進度', '正在尋找合適的循環績效指標 (KPI)', '希望將循環數據整合到企業報告中', '負責評估不同循環方案的效益'],
  },
  'ISO/IEC 42001: AI 管理系統 (AIMS)': {
    roles: ['AI 產品經理', '資料科學家/AI 工程師', '法遵/風控人員', 'IT/資安主管', '企業高階主管'],
    experiences: ['公司正準備導入首個 AI 管理系統', '負責評估與管理 AI 專案的風險與倫理', '希望將 AI 倫理與治理納入開發流程', '需要建立一個符合法規的 AI 應用框架'],
  },
  'ISO/IEC 23894: 人工智慧風險管理': {
    roles: ['風險管理人員', 'AI 專案經理', '內部稽核人員', '法遵長 (Chief Compliance Officer)', '數據倫理學家'],
    experiences: ['需要為公司的 AI 應用建立系統性風險框架', '負責對特定 AI 系統進行風險鑑別與評估', '希望將 AI 風險整合至現有的企業風險管理 (ERM) 中', '對 AI 的社會與倫理衝擊感到擔憂'],
  },
  'ISO/IEC 23053: AI 系統生命週期流程框架': {
    roles: ['AI/ML 開發團隊主管', 'DevOps/MLOps 工程師', '軟體架構師', '品質保證 (QA) 人員', '專案經理'],
    experiences: ['希望標準化團隊的 AI/ML 開發流程', '尋求建立一個從概念到退役的完整 AI 系統框架', '需要改善 AI 模型的部署、監控與維護流程', '負責確保 AI 系統開發過程的可追溯性與文件化'],
  },
  'ISO/IEC 22989: 人工智慧 — 概念與術語': {
    roles: ['所有對 AI 有興趣的員工', '跨部門溝通協調者', '人力資源/訓練部門', '行銷/業務人員', '非技術背景的管理層'],
    experiences: ['希望建立全公司對 AI 的共同語言與理解', '需要向非技術背景的同事解釋 AI 概念', '正在規劃內部的 AI 素養提升計畫', '對 AI 的基本術語與生態系感到困惑'],
  },
  'OECD AI Principles / EU AI Act 導入指南': {
    roles: ['法遵/法務人員', '企業策略規劃師', '公共政策/政府關係經理', 'AI 治理委員會成員', '高階主管'],
    experiences: ['公司業務涉及歐盟市場，需要了解 EU AI Act 的影響', '負責制定企業的 AI 倫理與治理政策', '希望將國際公認的 AI 原則轉化為內部實踐', '需要評估公司 AI 系統的風險等級與合規義務'],
  },
  'ISO/IEC 27001: 資訊安全管理系統': {
    roles: ['資訊安全經理/專員', 'IT 主管', '風險管理人員', '內部稽核人員', '資料保護長 (DPO)'],
    experiences: ['初次導入資訊安全管理系統 (ISMS)', '需要應對客戶或法規的資安要求', '希望系統化地管理公司的資訊風險', '負責維護與改善現有的 ISMS'],
  },
  'ISO/IEC 27701: 隱私資訊管理': {
    roles: ['資料保護長 (DPO)', '隱私工程師', '法遵/法務人員', '資訊安全經理', '處理個人資料的產品經理'],
    experiences: ['需要將 GDPR 等隱私法規的要求落實到管理系統中', '希望在 ISO 27001 的基礎上擴充隱私保護能力', '負責執行隱私衝擊評估 (PIA)', '尋求證明公司對個人資料保護的承諾'],
  },
  'TCFD / IFRS S2: 氣候相關財務揭露': {
    roles: ['財務長 (CFO)/財務部門', '投資者關係 (IR) 經理', '永續/ESG 主管', '風險管理長 (CRO)', '企業策略規劃師'],
    experiences: ['需要回應投資人或監管機構對氣候資訊揭露的要求', '希望量化氣候變遷對公司財務的潛在衝擊', '正在建立氣候風險與機會的治理架構', '尋求將氣候情境分析納入策略規劃'],
  },
  'TNFD: 自然相關財務揭露': {
    roles: ['永續/ESG 主管', '供應鏈經理 (特別是農林漁牧相關產業)', '風險管理人員', '環境科學家/生態學家', '企業策略長'],
    experiences: ['公司營運高度依賴自然資本 (如水、土地、生物資源)', '希望了解並管理供應鏈中的自然相關風險', '正在探索生物多樣性與企業營運的連結', '尋求在氣候議題外，拓展公司的永續揭露範疇'],
  },
  'SBTi / Net-Zero Standard: 科學基礎減量目標': {
    roles: ['永續/ESG 策略長', '減碳專案經理', '企業高階主管', '負責溫室氣體盤查的人員', '供應鏈永續經理'],
    experiences: ['已完成溫盤，下一步是設定有公信力的減量目標', '希望公司的減碳路徑符合《巴黎協定》溫控目標', '需要向價值鏈夥伴 (客戶/供應商) 展現減碳承諾', '正在規劃公司的長期淨零轉型策略'],
  },
  'GRI Standards (2021): 永續報告標準': {
    roles: ['永續/ESG 報告編制人員', '企業社會責任 (CSR) 經理', '對外溝通/公關部門', '投資者關係 (IR) 經理', '內部稽核人員'],
    experiences: ['負責編寫公司的第一本永續報告書', '希望提升現有報告書的品質，使其符合國際標準', '需要執行重大性議題分析流程', '尋求更好地與利害關係人溝通公司的永續績效'],
  },
};

// Add "學生" role to all topics
Object.keys(topicConfigurations).forEach(topic => {
  if (!topicConfigurations[topic].roles.includes('學生')) {
    topicConfigurations[topic].roles.unshift('學生');
  }
});

interface GoalConfig {
  roles?: string[];
  experiences?: string[];
  goals: string[];
}

interface TopicGoalConfigSet {
  sets: GoalConfig[];
}

const topicGoalConfigurations: Record<string, TopicGoalConfigSet> = {
  'ISO 14064-1: 溫室氣體盤查': {
    sets: [
      {
        roles: ['學生'],
        goals: [
          '學習溫室氣體盤查的完整流程與核心概念，為考取證照做準備。',
          '生成一份學習筆記與重點整理，鞏固標準知識。',
          '比較不同行業在溫室氣體盤查上的挑戰與差異。',
          '了解第三方查證在溫盤流程中的角色與重要性。',
          '探索溫室氣體盤查數據在企業永續報告中的應用。'
        ]
      },
      {
        roles: ['企業高階主管'],
        goals: [
          '生成一份診斷報告，評估公司實施溫盤的資源需求與策略價值。',
          '規劃一個能對接科學基礎減量目標 (SBTi) 的盤查計畫。',
          '了解溫室氣體盤查結果如何影響企業風險管理與財務績效。',
          '評估建立內部盤查團隊 vs. 委外顧問的優劣。',
          '掌握如何向董事會與投資人溝通溫盤結果與減碳策略。'
        ]
      },
      {
        roles: ['永續/ESG 經理或專員', '廠務/環安衛 (EHS) 人員', '供應鏈管理人員', '財務/會計部門人員', '內部稽核人員'],
        experiences: ['剛接觸溫盤，需要建立完整概念'],
        goals: [
          '為公司建立一套符合 ISO 標準的溫室氣體盤查 SOP 草案。',
          '生成一份診斷報告，了解公司在實施溫室氣體盤查上的準備程度與潛在挑戰。',
          '學習如何界定組織邊界與營運邊界。',
          '掌握範疇一、二、三排放源的區別與鑑別方法。',
          '了解數據收集的基礎流程與工具。'
        ]
      },
      {
        roles: ['永續/ESG 經理或專員', '廠務/環安衛 (EHS) 人員', '供應鏈管理人員', '財務/會計部門人員', '內部稽核人員'],
        experiences: ['已參與過部分數據收集，想了解標準化流程', '負責主導盤查專案，尋求最佳實務', '需要對外報告或應對查證'],
        goals: [
          '優化現有的數據收集與管理流程，提升效率與準確性。',
          '規劃一個能對接科學基礎減量目標 (SBTi) 的盤查計畫。',
          '深入了解範疇三中複雜類別（如：購買的商品和服務）的計算方法。',
          '建立內部查證與品質管制機制，為第三方查證做準備。',
          '學習如何處理盤查數據的不確定性。'
        ]
      },
      {
        goals: [
          '為公司建立一套符合 ISO 標準的溫室氣體盤查 SOP 草案。',
          '學習溫室氣體盤查的完整流程與核心概念。',
          '生成一份診斷報告，了解公司在實施溫室氣體盤查上的準備程度與潛在挑戰。',
          '深入了解數據收集的具體方法與常見陷阱。',
          '規劃一個能對接其他永續發展目標的盤查計畫。'
        ]
      }
    ]
  },
  'ISO 14001: 環境管理系統': {
    sets: [
      {
        roles: ['學生'],
        goals: [
          '學習 ISO 14001 的所有條文要求，為考取稽核員證照做準備。',
          '生成一份完整的學習筆記與 PDCA 循環應用解析。',
          '比較 ISO 14001 與 ISO 14064-1 在管理方法上的異同。',
          '分析一個案例公司，模擬如何為其導入環境管理系統。',
          '了解 EMS 在不同行業（如製造業 vs. 服務業）的應用差異。'
        ]
      },
      {
        roles: ['企業高階主管'],
        goals: [
          '了解導入 ISO 14001 的商業效益與資源需求，生成一份給董事會的提案。',
          '規劃如何將環境管理系統與公司的整體業務策略結合。',
          '生成一份風險評估報告，分析環境風險對公司營運的潛在影響。',
          '學習如何設定與審查公司的環境政策與高階目標。',
          '評估導入 EMS 對提升品牌形象與供應鏈地位的潛在價值。'
        ]
      },
      {
        roles: ['廠務/環安衛 (EHS) 人員', '永續/ESG 經理', '品質管理人員', '營運主管', '法規遵循專員'],
        experiences: ['初次導入環境管理系統'],
        goals: [
          '為公司建立一套符合 ISO 14001 標準的環境管理系統 SOP 草案。',
          '生成一份差距分析報告，了解現有環安衛措施與 ISO 14001 的差距。',
          '學習如何鑑別環境考量面並評估其重大性。',
          '掌握建立環境目標與標的的具體方法。',
          '規劃一個符合法規要求的應急準備與應變程序。'
        ]
      },
      {
        roles: ['廠務/環安衛 (EHS) 人員', '永續/ESG 經理', '品質管理人員', '營運主管', '法規遵循專員'],
        experiences: ['現有系統需要更新至新版標準', '尋求整合 ISO 14001 與其他管理系統', '負責內部稽核或管理審查'],
        goals: [
          '更新現有的 EMS 文件，使其完全符合新版 ISO 14001 標準。',
          '將「生命週期思維」整合到現有的環境考量面鑑別流程中。',
          '生成一份診斷報告，評估如何將 ISO 14001 與現有的品質或安衛系統整合。',
          '優化內部稽核流程，以反映新版標準的要求。',
          '學習如何更有效地向管理階層報告 EMS 績效。'
        ]
      },
      {
        goals: [
          '為公司建立一套符合 ISO 14001 標準的環境管理系統 SOP 草案。',
          '學習環境管理系統的核心要求，為內部稽核做準備。',
          '生成一份診斷報告，評估現有環境管理措施與標準的差距。',
          '掌握「環境考量面鑑別」與「生命週期思維」的應用。',
          '規劃如何將 ISO 14001 與現有的品質 (ISO 9001) 或安衛 (ISO 45001) 系統整合。'
        ]
      }
    ]
  },
  'ISO/IEC 27001: 資訊安全管理系統': {
    sets: [
      {
        roles: ['學生'],
        goals: [
          '學習 ISO 27001 所有條文與 Annex A 控制措施，為考取證照做準備。',
          '生成一份 ISMS 導入的完整學習筆記。',
          '了解資訊安全風險評鑑的方法論與實作。',
          '比較 ISO 27001 與 NIST Cybersecurity Framework 的異同。',
          '分析一個案例公司，模擬如何為其建立適用性聲明 (SoA)。'
        ]
      },
      {
        roles: ['IT 主管', '企業高階主管'],
        goals: [
          '生成一份導入 ISMS 的資源規劃與效益評估報告。',
          '了解如何將資訊安全治理與企業營運風險管理整合。',
          '規劃一個符合公司業務目標的資訊安全政策。',
          '評估導入 ISMS 對於滿足客戶要求與法規遵循的價值。',
          '掌握管理審查的重點，以確保 ISMS 的有效性。'
        ]
      },
      {
        roles: ['資訊安全經理/專員', '風險管理人員', '內部稽核人員', '資料保護長 (DPO)'],
        experiences: ['初次導入資訊安全管理系統 (ISMS)', '需要應對客戶或法規的資安要求'],
        goals: [
          '為公司建立一套符合 ISO 27001 的 ISMS SOP 草案。',
          '生成一份差距分析報告，評估現有資安措施與標準的差距。',
          '學習如何建立資訊資產清冊並執行風險評鑑。',
          '掌握如何製作適用性聲明 (SoA)。',
          '規劃一個提升全公司資安意識的訓練計畫。'
        ]
      },
      {
        roles: ['資訊安全經理/專員', '風險管理人員', '內部稽核人員', '資料保護長 (DPO)'],
        experiences: ['希望系統化地管理公司的資訊風險', '負責維護與改善現有的 ISMS'],
        goals: [
          '優化現有的資訊安全風險評鑑與處理流程。',
          '建立一套有效的資安績效指標 (KPIs) 來監控 ISMS。',
          '深化特定 Annex A 領域的控制措施，例如供應商安全管理。',
          '規劃並執行一次完整的內部稽核演練。',
          '學習如何有效應對資安事件並進行根因分析。'
        ]
      },
      {
        goals: [
          '為公司建立一套符合 ISO 27001 的資訊安全管理系統 (ISMS) SOP 草案。',
          '學習 ISMS 的核心要求，為導入或內部稽核做準備。',
          '生成一份診斷報告，評估公司現有資安措施與標準的差距（差距分析）。',
          '深入了解資訊安全風險評鑑的流程與適用性聲明 (SoA) 的製作。',
          '規劃如何提升員工的資訊安全意識。'
        ]
      }
    ]
  }
};

// Fallback for other topics using a generator
const allTopics = courseCategories.flatMap(c => c.topics);
allTopics.forEach(topic => {
  if (!topicGoalConfigurations[topic]) {
    topicGoalConfigurations[topic] = {
      sets: [{
        goals: [
          `為公司建立一套「${topic}」的管理 SOP 草案。`,
          `學習「${topic}」的核心概念與實施流程。`,
          `生成一份診斷報告，評估導入「${topic}」的準備度。`,
          '深入了解此標準的關鍵成功因素與常見挑戰。',
          '規劃一個符合此標準的內部訓練與溝通計畫。'
        ]
      }]
    };
  }
});

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartSurvey, isLoading, hasSavedProgress, onResume }) => {
  const defaultTopic = courseCategories[0].topics[0];
  const [topic, setTopic] = useState(defaultTopic);
  const [role, setRole] = useState(topicConfigurations[defaultTopic].roles[0]);
  const [experience, setExperience] = useState(topicConfigurations[defaultTopic].experiences[0]);

  const [availableGoals, setAvailableGoals] = useState<string[]>([]);
  const [goal, setGoal] = useState(''); // The currently selected goal text
  const [customGoal, setCustomGoal] = useState(''); // Text for custom goal input
  const [isCustomGoal, setIsCustomGoal] = useState(false); // Flag if custom goal is selected
  const [depth, setDepth] = useState('standard'); // New depth state
  const [showForm, setShowForm] = useState(!hasSavedProgress);

  // Effect to handle topic changes, resetting role and experience
  useEffect(() => {
    const config = topicConfigurations[topic];
    if (config) {
      // Check if current role/experience exists for the new topic
      const currentRoleIsValid = config.roles.includes(role);
      const currentExperienceIsValid = config.experiences.includes(experience);

      // If role is invalid for new topic, reset it
      if (!currentRoleIsValid) {
        setRole(config.roles[0]);
      }

      // If experience is invalid for new topic, reset it
      if (!currentExperienceIsValid) {
        setExperience(config.experiences[0]);
      }
    }
  }, [topic]);

  // Effect to update goal options when topic, role, or experience changes
  useEffect(() => {
    const getGoalsForSelection = (currentTopic: string, currentRole: string, currentExperience: string): string[] => {
      const config = topicGoalConfigurations[currentTopic];
      if (!config || !config.sets) return [];

      // 1. Perfect match: role + experience
      const perfectMatch = config.sets.find(s =>
        s.roles?.includes(currentRole) && s.experiences?.includes(currentExperience)
      );
      if (perfectMatch) return perfectMatch.goals;

      // 2. Role match (experience-agnostic)
      const roleMatch = config.sets.find(s =>
        s.roles?.includes(currentRole) && !s.experiences
      );
      if (roleMatch) return roleMatch.goals;

      // 3. Fallback to default for the topic
      const defaultSet = config.sets.find(s => !s.roles && !s.experiences);
      return defaultSet ? defaultSet.goals : [];
    };

    const newGoals = getGoalsForSelection(topic, role, experience);
    setAvailableGoals(newGoals);

    // If the currently selected goal is not in the new list, reset it to the first option
    if (!newGoals.includes(goal) || goal === '') { // Check against 'goal' state
      setGoal(newGoals[0] || '');
      setIsCustomGoal(false); // Reset custom goal selection
    }
    // If custom goal was selected, keep it selected but clear the text if the topic/role/experience changed
    if (isCustomGoal) {
      setCustomGoal('');
    }

  }, [topic, role, experience]);


  const finalGoal = isCustomGoal ? customGoal.trim() : goal;
  const canSubmit = topic && role && experience && finalGoal && depth && !isLoading;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onStartSurvey({ topic, role, experience, goal: finalGoal, depth });
    }
  };

  const currentConfig = topicConfigurations[topic] || { roles: [], experiences: [] };

  if (hasSavedProgress && !showForm) {
    return (
      <div className="p-6 max-w-4xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 text-center max-w-md w-full">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 text-teal-600 mb-6">
            <i className="fa-solid fa-flag-checkered text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">歡迎回來！</h2>
          <p className="text-gray-600 mb-8">您有一個進行中的學習課程，是否繼續？</p>

          <div className="space-y-4">
            <button
              onClick={onResume}
              className="w-full py-3 px-4 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors shadow-md flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-play"></i>
              繼續學習
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="w-full py-3 px-4 bg-white text-gray-600 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-plus"></i>
              開始新課程
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-teal-600 mb-4">
            <SparklesIcon className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">AI 教學設定</h2>
          <p className="text-gray-600 mt-2">
            請提供您的背景，讓我們為您量身打造學習路徑與行動計畫。
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* ... (form fields) ... */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">
                1. 您想學習的主題？
              </label>
              <select
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                disabled={isLoading}
              >
                {courseCategories.map((category) => (
                  <optgroup key={category.name} label={category.name}>
                    {category.topics.map((topicItem) => (
                      <option key={topicItem} value={topicItem}>{topicItem}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                2. 您目前的角色？
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                disabled={isLoading}
              >
                {currentConfig.roles.map((roleOption) => (
                  <option key={roleOption} value={roleOption}>{roleOption}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                3. 您在相關領域的經驗？
              </label>
              <select
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                disabled={isLoading}
              >
                {currentConfig.experiences.map((expOption) => (
                  <option key={expOption} value={expOption}>{expOption}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Goal Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              4. 您的主要學習目標是？
            </label>
            <div className="grid grid-cols-1 gap-3">
              {availableGoals.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGoal(g);
                    setIsCustomGoal(false);
                  }}
                  className={`text-left px-4 py-3 border rounded-lg transition-all ${goal === g && !isCustomGoal
                    ? 'border-teal-500 bg-teal-50 text-teal-700 ring-1 ring-teal-500'
                    : 'border-gray-300 hover:border-gray-400'
                    }`}
                >
                  {g}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setIsCustomGoal(true);
                  setGoal('');
                }}
                className={`text-left px-4 py-3 border rounded-lg transition-all ${isCustomGoal
                  ? 'border-teal-500 bg-teal-50 text-teal-700 ring-1 ring-teal-500'
                  : 'border-gray-300 hover:border-gray-400'
                  }`}
              >
                其他 (自行輸入)
              </button>
              {isCustomGoal && (
                <input
                  type="text"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder="請簡述您的具體目標..."
                  className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                />
              )}
            </div>
          </div>

          {/* Depth Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              5. 您希望的課程深度？
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'basic', label: '快速入門', desc: '重點摘要，適合初學者' },
                { id: 'standard', label: '標準完整', desc: '完整架構，適合一般學習' },
                { id: 'detailed', label: '深入鑽研', desc: '多層次細節，適合專家' },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDepth(d.id)}
                  className={`text-left px-4 py-3 border rounded-lg transition-all ${depth === d.id
                    ? 'border-teal-500 bg-teal-50 text-teal-700 ring-1 ring-teal-500'
                    : 'border-gray-300 hover:border-gray-400'
                    }`}
                >
                  <div className="font-medium">{d.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{d.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all transform hover:scale-[1.02]"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                  準備中...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                  建立個人化學習路徑
                </>
              )}
            </button>
            {hasSavedProgress && (
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="w-full text-gray-500 hover:text-gray-700 text-sm font-medium"
              >
                返回繼續學習
              </button>
            )}
          </div>
        </form>
      </div >
    </div >
  );
};

export default WelcomeScreen;
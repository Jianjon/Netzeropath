# Carbon Management Data Integration Strategy

## 1. 核心目標 (Core Objective)

本文件定義了 **Scope 1 & 2**、**Scope 3 (ISO)** 與 **Scope 3 (GHG)** 三個模組之間的數據整合策略。目標是實現：
1.  **數據互通 (Interoperability)**: ISO 與 GHG 模組可互相導入資料，僅需填補差異部分。
2.  **自動繼承 (Auto-Inheritance)**: Scope 3 報告自動包含 Scope 1 & 2 的盤查結果。
3.  **單一真相來源 (Single Source of Truth)**: 所有數據最終儲存於統一的 `ProjectMemory` 結構中。

---

## 2. 數據流架構 (Data Flow Architecture)

### 2.1 模組間關係
*   **Scope 1 & 2 Module**: 基礎模組，提供核心排放數據。
*   **Scope 3 (ISO) Module**: 側重「重大性評估」與「排除理由」。
*   **Scope 3 (GHG) Module**: 側重「15 類別完整性」與「支出法估算」。

### 2.2 數據流向圖
```mermaid
graph TD
    S12[Scope 1 & 2 Data] -->|Auto-Import| S3_ISO[Scope 3 (ISO)]
    S12 -->|Auto-Import| S3_GHG[Scope 3 (GHG)]
    
    S3_ISO <-->|Bidirectional Sync| S3_GHG
```

---

## 3. 雙向同步機制 (Bidirectional Sync)

### 3.1 ISO to GHG (從 ISO 轉 GHG)
當用戶先完成 ISO 盤查，欲產出 GHG 報告時：
*   **自動對應 (Mapping)**: 系統將 ISO 類別自動映射至 GHG 15 類別。
    *   ISO Cat 3 (運輸) -> GHG Cat 4 (上游運輸) & Cat 9 (下游運輸)。
    *   ISO Cat 4 (採購產品) -> GHG Cat 1 (商品) & Cat 2 (資本財)。
    *   ISO Cat 5 (使用產品) -> GHG Cat 11 (產品使用)。
*   **差異填補 (Gap Filling)**:
    *   **完整性檢查**: GHG 要求盤查所有相關類別，若 ISO 中因「非重大」而排除的項目，系統會提示用戶需在 GHG 中補齊數據 (或提供更強的排除理由)。
    *   **支出法估算**: 若 ISO 中缺乏數據，系統自動啟動 `SpendBasedCalculator` 進行快速估算。

### 3.2 GHG to ISO (從 GHG 轉 ISO)
當用戶先完成 GHG 盤查，欲產出 ISO 報告時：
*   **自動對應 (Mapping)**: 將 GHG 15 類別歸納回 ISO 類別。
    *   GHG Cat 1, 2 -> ISO Cat 4。
    *   GHG Cat 4, 9 -> ISO Cat 3。
*   **差異填補 (Gap Filling)**:
    *   **重大性評估**: GHG 數據已備齊，但 ISO 需要「重大性評估過程」。系統會引導用戶對已盤查的項目進行「事後評分」，以產出 ISO 要求的評估矩陣。
    *   **排除理由生成**: 針對 GHG 中標記為 "Not Relevant" 的項目，自動生成 ISO 的排除說明。

---

## 4. Scope 1 & 2 自動整合 (Auto-Integration)

### 4.1 數據繼承
無論用戶在 Scope 3 選擇哪個模組，系統都會從 `ProjectMemory` 中讀取 Scope 1 & 2 的最新盤查結果：
*   Scope 1 總量 (tCO2e)
*   Scope 2 Location-based 總量 (tCO2e)
*   Scope 2 Market-based 總量 (tCO2e)

### 4.2 報告呈現
在 Scope 3 的報告書中，將自動插入「總排放摘要」章節，呈現 S1 + S2 + S3 的完整碳帳。

---

## 5. 數據結構設計 (Data Structure)

為支援上述整合，`ProjectMemory` 中的 `carbonData` 將採用統一結構：

```typescript
interface CarbonData {
  scope1: { ... };
  scope2: { ... };
  scope3: {
    // 統一儲存池，不分 ISO/GHG
    categories: {
      [ghgCategoryId: string]: { // 使用 GHG Cat ID 作為唯一鍵值 (粒度較細)
        name: string;
        isoCategory: string; // 對應的 ISO 類別
        emissions: number;
        methodology: 'spend-based' | 'average-data' | 'hybrid';
        significanceScore?: number; // ISO 專用
        isSignificant?: boolean; // ISO 專用
        exclusionJustification?: string;
        dataQuality?: string;
      }
    }
  }
}
```

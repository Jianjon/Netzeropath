# Corporate Value Chain (Scope 3) Inventory Report
**Standard**: GHG Protocol Corporate Value Chain (Scope 3) Standard
**Reporting Period**: {{period_start}} to {{period_end}}

---

## 1. Executive Summary: Whole Corporate Inventory

The following table summarizes the company's total GHG inventory across all scopes, consistent with the standard requirement to report Scope 1 and Scope 2 alongside Scope 3.

| Scope | Emissions (tCO2e) | % of Total |
| :--- | :--- | :--- |
| **Scope 1 (Direct)** | **{{scope1_total}}** | {{scope1_percent}}% |
| **Scope 2 (Energy Indirect)** | **{{scope2_total}}** | {{scope2_percent}}% |
| **Scope 3 (Other Indirect)** | **{{scope3_total}}** | {{scope3_percent}}% |
| **TOTAL** | **{{total_emissions}}** | **100%** |

**Scope 3 Hotspots:**
1.  **{{hotspot_1_name}}** (Cat {{hotspot_1_cat}}): {{hotspot_1_value}} tCO2e
2.  **{{hotspot_2_name}}** (Cat {{hotspot_2_cat}}): {{hotspot_2_value}} tCO2e
3.  **{{hotspot_3_name}}** (Cat {{hotspot_3_cat}}): {{hotspot_3_value}} tCO2e

---

## 2. Inventory Boundaries

### 2.1 Organizational Boundary
This inventory follows the **{{organizational_boundary_method}}** approach.
*   **Base Year**: {{base_year}}
*   **Included Entities**: {{included_subsidiaries}}
*   **Excluded Entities**: {{excluded_subsidiaries}}

---

## 3. Methodology & Screening

### 3.1 Category Relevance Assessment
The following table summarizes the relevance determination for all 15 categories:

| Category | Relevant? | Justification / Exclusion Reason |
| :--- | :--- | :--- |
| **1. Purchased Goods & Services** | {{cat1_relevant}} | {{cat1_justification}} |
| **2. Capital Goods** | {{cat2_relevant}} | {{cat2_justification}} |
| **3. Fuel- and Energy-Related Activities** | {{cat3_relevant}} | {{cat3_justification}} |
| ... (Categories 4-15) | ... | ... |

### 3.2 Calculation Methodology
*   **Priority Categories**: Calculated using **Activity Data** (Quantity-based) combined with Hybrid or Average-data emission factors.
*   **Non-Priority Categories**: Estimated using **Spend-based** method (EEIO factors).

---

## 4. Detailed Inventory Analysis

### 4.1 Upstream Emissions (Cat 1-8)

#### Category 1: Purchased Goods and Services
**Total Emissions**: {{cat1_emissions}} tCO2e

**Breakdown of Major Items:**
| Item Name | Quantity | Unit | Emission Factor Source | Emissions (tCO2e) | Data Quality |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{item1_name}} | {{item1_qty}} | {{item1_unit}} | {{item1_source}} | {{item1_emission}} | {{item1_dqr}} |
| {{item2_name}} | {{item2_qty}} | {{item2_unit}} | {{item2_source}} | {{item2_emission}} | {{item2_dqr}} |
| ... | ... | ... | ... | ... | ... |

*(Repeat for other relevant upstream categories)*

### 4.2 Downstream Emissions (Cat 9-15)

#### Category 11: Use of Sold Products
**Total Emissions**: {{cat11_emissions}} tCO2e
**Method**: Based on sold units, expected lifetime, and energy consumption profile.

*(Repeat for other relevant downstream categories)*

---
    
## 5. Detailed Audit Trail (Calculation Manual)
    
This section provides a transparent audit trail for every calculation, including formula used, factor source, and data quality flags.
    
### 5.1 Calculation Details
| Item Name | Methodology | Formula | Emission Factor Source | AI Notes |
| :--- | :--- | :--- | :--- | :--- |
| {{audit_item1_name}} | {{audit_item1_method}} | {{audit_item1_formula}} | {{audit_item1_source}} | {{audit_item1_notes}} |
| {{audit_item2_name}} | {{audit_item2_method}} | {{audit_item2_formula}} | {{audit_item2_source}} | {{audit_item2_notes}} |
| ... | ... | ... | ... | ... |
    
*(Items marked with "AI Imputation" in Notes should be verified by primary data if possible)*

---

## 5. Data Quality & Uncertainty

### 5.1 Completeness Check
*   **Relevant Categories Covered**: {{relevant_cats_covered_count}} / {{total_relevant_cats}}
*   **Completeness Statement**: {{completeness_statement}}

### 5.2 Source of Data
*   **Primary Data (Supplier Specific)**: {{primary_data_percent}}%
*   **Activity Data (Average Factor)**: {{activity_data_percent}}%
*   **Spend-based Data**: {{spend_data_percent}}%

---

## 6. Reduction Targets (SBTi Alignment)

Current Scope 3 emissions represent **{{scope3_total_percent}}%** of total corporate emissions (S1+S2+S3).
*   **Recommendation**: {{sbti_recommendation}} (e.g., "Must set a Scope 3 target")
*   **Proposed Target**: {{proposed_target_text}}

---

## Appendices
*   Appendix A: Detailed Emission Factor List
*   Appendix B: References

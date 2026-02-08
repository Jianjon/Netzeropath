# GHG Inventory Report (ISO 14064-1:2018)

**Reporting Organization**: {{company_name}}
**Reporting Period**: {{period_start}} to {{period_end}}

---

## 1. Inventory Summary: Whole Corporate Inventory

The following table presents the complete GHG inventory, including direct (Scope 1), energy indirect (Scope 2), and significant other indirect (Scope 3) emissions, as required by ISO 14064-1.

| Category | Description | Emissions (tCO2e) | % Total |
| :--- | :--- | :--- | :--- |
| **Category 1** | **Direct Emissions (Scope 1)** | **{{scope1_total}}** | {{scope1_percent}}% |
| **Category 2** | **Indirect Emissions from Imported Energy (Scope 2)** | **{{scope2_total}}** | {{scope2_percent}}% |
| **Category 3-6** | **Significant Indirect Emissions (Scope 3)** | **{{scope3_significant_total}}** | {{scope3_percent}}% |
| **TOTAL** | **Total GHG Emissions** | **{{total_emissions}}** | **100%** |

---

## 2. Boundaries

### 2.1 Organizational Boundary
Consolidation Approach: **{{consolidation_method}}** (Inherited from Corporate Inventory).
*   **Base Year**: {{base_year}}
*   **Calculated Facilities**: {{included_facilities}}

### 2.2 Reporting Boundary (Indirect Emissions)
This report includes indirect emissions identified as **Significant** based on the methodology described in Section 3.
*   **GHG Protocol Data Import**: {{ghg_import_status}} (e.g., "Imported and filtered for significance")

---

## 3. Significance of Indirect Emissions

### 3.1 Criteria Used
The following criteria were used to evaluate significance:
1.  **Magnitude**: Estimated contribution to total indirect emissions.
2.  **Influence**: Ability to monitor and reduce emissions.
3.  **Risk**: Exposure to regulatory or supply chain risks.

### 3.2 Evaluation Matrix Results

| Category | Magnitude | Influence | Risk | **Significance** | Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cat 3: Transportation** | High | High | Med | **Significant** | Quantified |
| **Cat 4: Products Used** | High | Low | Low | **Significant** | Quantified |
| **Cat 5: Product Use** | Low | Low | Low | Non-Significant | Excluded |
| **Cat 6: Other** | Low | Low | Low | Non-Significant | Excluded |

### 3.3 Exclusions & Justifications
*   **Cat 5 (Product Use)**: Excluded because our products are passive components with negligible energy consumption during use phase.

---

## 4. Quantified Inventory (Significant Sources)

### Category 3: Transportation
**Total**: {{cat3_total}} tCO2e

| Source / Activity | Quantity | Unit | Factor | Emissions | Uncertainty |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Domestic Logistics | {{logistics_qty}} | t-km | {{logistics_factor}} | {{logistics_emissions}} | Low |
| Employee Commuting | {{commuting_qty}} | km | {{commuting_factor}} | {{commuting_emissions}} | Med |

### Category 4: Products Used by Organization
**Total**: {{cat4_total}} tCO2e

| Source / Activity | Quantity | Unit | Factor | Emissions | Uncertainty |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Raw Material X | {{mat_x_qty}} | kg | {{mat_x_factory}} | {{mat_x_emissions}} | Low |
| Purchased Services | {{service_spend}} | TWD | {{service_factor}} | {{service_emissions}} | **High** |

*(Note: High uncertainty items are flagged for methodology improvement in future cycles)*

---

## 5. Detailed Audit Trail (Scope 3 Calculation Manual)
    
For third-party verification, detailed calculation logic for **Significant Indirect Emissions** is provided below.
    
| Significant Source | Activity Data | Formula | Factor Source | AI Quality Flag |
| :--- | :--- | :--- | :--- | :--- |
| {{audit_src1_name}} | {{audit_src1_data}} | {{audit_src1_formula}} | {{audit_src1_factor}} | {{audit_src1_flag}} |
| {{audit_src2_name}} | {{audit_src2_data}} | {{audit_src2_formula}} | {{audit_src2_factor}} | {{audit_src2_flag}} |
    
---

## 5. Uncertainty Assessment

The overall uncertainty of this inventory is estimated at **+/- {{overall_uncertainty}}%**.
Key drivers of uncertainty:
1.  Use of spend-based data for Purchased Services.
2.  Assumptions in Employee Commuting distance.

---

## 6. Verification Statement
This report has been prepared in accordance with **ISO 14064-1:2018**.
The data sources and calculation methodologies are documented and available for verification.
*   **Materiality Threshold**: Identified significant emissions account for >{{significance_coverage_percent}}% of estimated total indirect emissions.

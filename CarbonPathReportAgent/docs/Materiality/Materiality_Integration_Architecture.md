> [!IMPORTANT]
> This document is partially outdated. Please refer to [Materiality_Module_Technical_Reference.md](./Materiality_Module_Technical_Reference.md) for the latest architecture and implementation details (v1.0).

# Materiality Module Integration Architecture

## 1. System Overview
The Materiality Assessment Module is designed as a **Multi-Agent System** orchestrated by a central controller, integrated into the NetZeroPath platform via the `BaseModuleWrapper`.

### Architecture Diagram
```mermaid
graph TD
    User[User / Frontend] -->|API Request| Wrapper[BaseModuleWrapper]
    Wrapper -->|Route| Controller[MaterialityController]
    Controller -->|Orchestrate| Orchestrator[MaterialityOrchestrator]
    
    subgraph "Agent Layer"
        Orchestrator -->|Stage 1| IndustryAnalyst[IndustryAnalystAgent]
        Orchestrator -->|Stage 0/2| Stakeholder[StakeholderAgent]
        Orchestrator -->|Stage 2| ImpactAnalyzer[ImpactAnalyzerAgent]
        Orchestrator -->|Stage 3| DoubleMateriality[DoubleMaterialityAgent]
        Orchestrator -->|Stage 4A| Governance[GovernanceAgent]
        Orchestrator -->|Stage 4B| ReportRefiner[ReportRefinerAgent]
    end
    
    subgraph "Data Layer"
        IndustryAnalyst -->|Read| MasterList[Master List (JSON)]
        IndustryAnalyst -->|RAG| VectorDB[Vector Database (SASB/GRI)]
        AllAgents -->|Read/Write| Firestore[Firestore (Project Data)]
    end
```

## 2. Integration Points

### 2.1 BaseModuleWrapper Integration
*   **Module ID**: `materiality_assessment`
*   **Entry Point**: `MaterialityWizard.tsx` (Frontend)
*   **Context Injection**: The Wrapper injects `projectContext` (Industry, Region) into the module props.
*   **Activity Logging**: All major user actions (e.g., "Confirm Long List", "Lock Matrix") are logged via `useActivityLog`.

### 2.2 Database Schema (Firestore)
Data is stored under `projects/{projectId}/modules/materiality_assessment`.

*   `settings`: Configuration (e.g., Weights, Thresholds).
*   `stage0_stakeholders`: Output of Stakeholder Analysis.
*   `stage1_long_list`: Selected Candidate Topics.
*   `stage2_impact_scores`: Survey results and calculated scores.
*   `stage3_financial_scores`: Management financial assessment.
*   `stage3_matrix`: Final Double Materiality Matrix.
*   `stage4_report`: Generated report content.

### 2.3 RAG Integration
*   **Knowledge Base**: `RAG_Knowledge_Base/2_ESG_Reporting/Regulations`
*   **Usage**:
    *   `IndustryAnalystAgent`: Retrieves specific SASB metrics if needed.
    *   `DoubleMaterialityAgent`: Retrieves GRI 3-3 disclosure requirements for DMA generation.
*   **Vector Store**: We use the existing `VectorStoreService` to query relevant documents.

## 3. API Design
*   `POST /api/materiality/analyze-industry`: Triggers `IndustryAnalystAgent`.
*   `POST /api/materiality/identify-stakeholders`: Triggers `StakeholderAgent` (Stage 0).
*   `POST /api/materiality/generate-survey`: Triggers `StakeholderAgent` (Stage 2A).
*   `POST /api/materiality/calculate-impact`: Triggers `ImpactAnalyzerAgent`.
*   `POST /api/materiality/generate-matrix`: Triggers `DoubleMaterialityAgent` (Stage 3B).
*   `POST /api/materiality/governance-check`: Triggers `GovernanceAgent` (Stage 4A).
*   `POST /api/materiality/generate-report`: Triggers `ReportRefinerAgent` (Stage 4B).

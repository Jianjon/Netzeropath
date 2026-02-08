# Materiality Module Technical Reference

## 1. System Overview
The Materiality Assessment Module is a comprehensive, AI-driven system designed to help companies identify, assess, and report on material ESG issues. It leverages a Multi-Agent System (MAS) architecture, RAG (Retrieval-Augmented Generation), and a React-based Wizard UI.

## 2. Architecture

### 2.1 Frontend
- **Entry Point**: `MaterialityModule.tsx` (wraps `MaterialityWizard` with `MaterialityProvider`).
- **State Management**: `MaterialityContext.tsx` handles the application state, including project context, agent outputs, and user inputs.
- **Service Layer**: `MaterialityService.ts` manages API communication with the backend.
- **UI Components**: Located in `frontend/components/materiality/`.
    - `IndustrySelection.tsx`: Step 1 (Industry & Region).
    - `StakeholderEngagement.tsx`: Step 2 (Stakeholder Identification & Survey).
    - `ImpactAssessment.tsx`: Step 3 (Scoring).
    - `DoubleMaterialityMatrix.tsx`: Step 4 (Matrix Visualization).
    - `GovernanceReport.tsx`: Step 5 (Reporting).

### 2.2 Backend
- **Controller**: `MaterialityController.ts` handles all API requests (`/api/materiality/*`).
- **Agents**: Located in `backend/src/adk/agents/Materiality/`.
    - `IndustryAnalystAgent`: Identifies potential issues using RAG and rule-based logic.
    - `StakeholderAgent`: Generates stakeholder groups and survey questions.
    - `ImpactAnalyzerAgent`: Analyzes survey results and calculates scores.
    - `DoubleMaterialityAgent`: Integrates financial impact and generates the matrix.
    - `GovernanceAgent`: Reviews board oversight and locks material topics.
    - `ReportRefinerAgent`: Generates the final report content.
- **Services**:
    - `RAGService.ts`: Connects to the Vector Database for regulation search.
    - `ProjectService.ts`: Manages project data persistence.

### 2.3 Database (Firestore)
- **Projects**: `projects/{projectId}`
    - Stores company profile, business model, and sustainability goals.
- **Materiality State**: `materiality_states/{projectId}`
    - Stores the entire state of the materiality assessment, including agent outputs and user modifications.

## 3. API Endpoints

### 3.1 Materiality API (`/api/materiality`)
- **POST** `/agent/trigger`: Triggers a specific agent to perform a task.
    - Body: `{ agentName, task, projectId, payload }`
- **POST** `/state/save`: Saves the current state of the module.
    - Body: `{ projectId, state }`
- **GET** `/state/load/:projectId`: Loads the saved state for a project.

### 3.2 Project API (`/api/projects`)
- **GET** `/:projectId`: Retrieves project details.
- **POST** `/`: Creates a new project.
- **PUT** `/:projectId`: Updates an existing project.

## 4. Key Features

### 4.1 Hybrid Industry Analysis
The `IndustryAnalystAgent` combines:
1.  **Rule-based Mapping**: Checks `Materiality_Mapping_Rules.md` for mandatory issues (e.g., FSC, SASB).
2.  **RAG Search**: Queries the Knowledge Base for relevant regulations based on industry and region.
3.  **LLM Generation**: Synthesizes findings into a "Long List" of potential issues.

### 4.2 Dynamic Stakeholder Engagement
The `StakeholderAgent` generates:
1.  **Stakeholder Groups**: Tailored to the industry.
2.  **Survey Questions**: Customized for each stakeholder group and material issue.

### 4.3 Double Materiality Matrix
The `DoubleMaterialityAgent` calculates:
1.  **Impact Materiality**: Based on survey results (Positive/Negative Impact, Likelihood).
2.  **Financial Materiality**: Based on financial risk/opportunity scores.
3.  **Matrix**: Visualizes issues on a 2D plot (Impact vs. Financial).

## 5. Verification
An end-to-end verification script (`verify_materiality_e2e.ts`) is available to test the full flow:
1.  Creates a test project.
2.  Triggers the `IndustryAnalystAgent`.
3.  Saves the state.
4.  Loads the state and verifies data integrity.

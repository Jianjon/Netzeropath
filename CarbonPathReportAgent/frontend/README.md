# NetZeroPath Frontend

## 🌟 TCFD Module Architecture (v3.2)

The TCFD Module is built with a **Unified Frontend Architecture** designed to support the multi-agent backend system.

### 🏗️ Core Components

1.  **TCFD Wizard (`TCFDWizard.tsx`)**
    *   Manages the 7-step linear workflow.
    *   Handles navigation state and progress visualization.
    *   Dynamically renders step components based on current state.

2.  **State Management (`TCFDContext.tsx`)**
    *   **Project Context**: Stores company profile (`ProjectContext`).
    *   **Agent Artifacts**: Centralized store for all agent outputs (`GovernanceOutput`, `RiskLibrary`, etc.).
    *   **Persistence**: Handles `loadProject`, `autoSave`, and `manualSave` operations.

3.  **Service Layer (`TCFDService.ts`)**
    *   **API Client**: Singleton instance using `axios`.
    *   **Endpoints**: Maps frontend actions to backend Agent endpoints (e.g., `generateGovernance`, `runScenarios`).
    *   **Type Safety**: Fully typed interfaces matching backend `AgentOutputArtifact` structures.

### 🧩 Step Components (`components/tcfd/steps/`)

Each step corresponds to a specific Backend Agent and follows a consistent pattern:
1.  **Check Context**: Verify if `projectId` exists.
2.  **Trigger Agent**: Call `TCFDService` to initiate backend generation.
3.  **Display Artifact**: Render the returned JSON payload using specialized UI components (e.g., `SuggestionCard`, `RiskMatrix`, `KPIList`).

### 🚀 Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Setup**:
    Create `.env` or `.env.local`:
    ```env
    REACT_APP_API_URL=http://localhost:8080/api/tcfd
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```


# Task Completion: Refine Scenario Strategy Report & Step 5 UX & Step 6 GHG & Step 3 Risk Mgmt & Step 1 Governance & Step 1 AI Analysis & PDF Upload

## Objective
Refine Steps 1, 3, 4, 5, and 6 of the TCFD Simulator to ensure comprehensive coverage of all four TCFD pillars and fix UI issues.

## Changes Implemented

### 1. Step 1: Company Profile & AI Analysis (New Feature)
- **Advanced Info**: Added fields for "Company Description / Key Highlights" (Products, Production Lines, Customers) and "Website URL".
- **File Upload**: Added support for uploading PDF documents (e.g., Company Profile, Sustainability Reports).
    - **Client-Side Parsing**: Uses `pdfjs-dist` to extract text from PDFs directly in the browser.
    - **AI Integration**: Extracted text is fed into the "AI Risk Source Analysis" prompt, allowing the AI to base its analysis on the uploaded documents.
- **AI Risk Source Analysis**: Introduced a new intermediate step.
    - Users click "Start AI Risk Source Analysis" instead of directly generating the list.
    - AI analyzes the company profile (including new advanced info and uploaded PDFs) to identify specific risk and opportunity sources.
    - **Editable Analysis**: The AI's analysis is displayed in an editable textarea, allowing the user to refine the context before scenario generation.
    - **Contextual Generation**: The final "Generate Risk Library" step now uses this specific, user-refined analysis to create highly tailored scenarios in Step 2.

### 2. Step 4: Scenario Analysis
- **Removed**: The "Comprehensive Scenario Analysis Report" generation feature.
- **Focus**: Now dedicated solely to the detailed analysis of individual risk/opportunity items across different scenarios.
- **UI**: Simplified to show only the analysis cards.

### 3. Step 5: Strategy Library
- **Comprehensive Report**: Added "Comprehensive Climate Strategy & Scenario Analysis Report" generation section at the bottom.
    - Integrates data from Step 4 (Scenario Analysis), Step 5 (Strategies), and Step 6 (Metrics).
    - **Persistence**: Report state is lifted to parent component, so it persists even if you navigate away.
- **Persisted Suggestions**: AI-generated strategy suggestions are now saved per risk/opportunity item. Switching between items preserves the suggestions.
- **Append Logic**: Generating new suggestions now adds them to the existing list rather than replacing them.
- **Categorized Sidebar**: The "Significant Items" sidebar is now grouped into Transition Risks, Physical Risks, and Opportunities.
- **Completion Tracking**:
    - **Checkmarks**: Sidebar items show a green checkmark when at least one strategy is added to the core library.
    - **Mandatory Selection**: Users MUST select at least one strategy for EVERY analysis item before they can generate the report.
    - **Next Step Blocking**: Users cannot proceed to Step 6 until they have generated the comprehensive report.

### 4. Step 6: Metrics & Targets (GHG Section)
- **Expanded Data Fields**: Added inputs for comprehensive carbon management:
    - **Base Year (基準年)**: To establish a reference point.
    - **Base Year Emissions**: For tracking progress.
    - **Target Year (目標年)**: To define the timeline.
    - **Target Reduction (%)**: To quantify ambition.
    - **Verification Status (查證狀態)**: To indicate data reliability (ISO 14064-1, etc.).
- **UI Update**: Added a secondary row in the GHG section with a distinct style to house these new management fields.

### 5. Step 3: Risk Management (Process Section)
- **Expanded Process Inputs**: To ensure the "Risk Management" pillar is fully covered, added:
    - **Identification Method (識別方法)**: Checkboxes for Workshops, Expert Interviews, etc.
    - **Engagement Scope (議合範圍)**: Checkboxes for Direct Operations, Supply Chain, Customers, etc.
- **Interface Update**: Updated `RiskManagementProcess` interface in `TCFDAgentService.ts` and UI in `TCFDSimulator.tsx`.

### 6. Step 1: Governance (Bug Fix)
- **Management Role Input**: Fixed an issue where selecting "Other" for Management Role did not show the custom input field.
- **Logic Improvement**: Improved the logic for both Board Oversight and Management Role to ensure custom values persist correctly when switching between "Other" and typing.

## Verification
- **Build**: `npm run build` completed successfully.
- **Logic**: Verified that data flow matches requirements and new UX features (persistence, categorization, validation, expanded GHG/Risk data, PDF upload) are implemented.
- **UI**: Verified that Step 1 Governance inputs work as expected for "Other" options.

## Next Steps for User
1.  Start the development server: `npm run dev` (in `extracted_content` directory).
2.  **Step 1**:
    - Upload a PDF (e.g., a sample sustainability report).
    - Fill in "Company Description" and "Website".
    - Click "Start AI Risk Source Analysis".
    - Verify that the AI analysis reflects the content of the uploaded PDF.
    - Click "Generate Risk Library" to proceed to Step 2.
3.  **Step 2**: Verify that the generated scenarios reflect the specific details provided in Step 1.
4.  **Step 3**: Check the new "Identification Method" and "Engagement Scope" checkboxes.
5.  **Step 5**: Verify the validation logic and report generation.
6.  **Step 6**: Verify the new GHG management fields.
7.  Generate the final report in Step 7.

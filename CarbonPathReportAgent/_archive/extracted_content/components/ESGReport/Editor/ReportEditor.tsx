import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { ReportNavigator } from './ReportNavigator';
import { EditorPane } from './EditorPane';
import { AssistantPane } from './AssistantPane';
import { ConsolidatedReportView } from './ConsolidatedReportView';
import { reportStructure } from '../../../constants/ESGReport/editor/reportStructure';
import { dataForms } from '../../../constants/ESGReport/editor/dataForms';
import type { ReportSection, FormData, FormListItem, ReportContents, ContentHealth } from '../../../constants/ESGReport/types';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Helper function to flatten the report structure and add parent references
const flattenStructure = (sections: ReportSection[], parent: ReportSection | null = null): Map<string, ReportSection & { parent: ReportSection | null }> => {
  const map = new Map<string, ReportSection & { parent: ReportSection | null }>();
  sections.forEach(section => {
    const sectionWithParent = { ...section, parent };
    map.set(section.id, sectionWithParent);
    if (section.children) {
      const childrenMap = flattenStructure(section.children, section);
      childrenMap.forEach((value, key) => map.set(key, value));
    }
  });
  return map;
};

export const ReportEditor: React.FC = () => {
  const [isNavigatorCollapsed, setIsNavigatorCollapsed] = useState(false);
  const [isAssistantCollapsed, setIsAssistantCollapsed] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('1.01');
  const [isPreviewing, setIsPreviewing] = useState<boolean>(false);
  const [exportedVersions, setExportedVersions] = useState<Record<string, number>>({});
  const [chartToInsert, setChartToInsert] = useState<string | null>(null);

  const [reportContents, setReportContents] = useState<ReportContents>(() => {
    const initialContents: ReportContents = {};
    const traverse = (sections: ReportSection[]) => {
      sections.forEach(section => {
        initialContents[section.id] = {
          versions: [section.content],
          activeVersion: 0,
        };
        if (section.children) {
          traverse(section.children);
        }
      });
    };
    traverse(reportStructure);
    return initialContents;
  });

  const [formData, setFormData] = useState<FormData>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ContentHealth | null>(null);

  const sectionsMap = useMemo(() => flattenStructure(reportStructure), []);
  const activeSection = useMemo(() => sectionsMap.get(activeSectionId), [activeSectionId, sectionsMap]);
  const activeContentState = useMemo(() => reportContents[activeSectionId], [reportContents, activeSectionId]);

  const activeForm = useMemo(() => {
    if (activeSection?.formId) {
      return dataForms.find(form => form.id === activeSection.formId) || null;
    }
    let current = activeSection?.parent;
    while (current) {
      if (current.formId) {
        return dataForms.find(form => form.id === current.formId) || null;
      }
      const parentFromMap = sectionsMap.get(current.id)?.parent;
      current = parentFromMap || null;
    }
    return null;
  }, [activeSection, sectionsMap]);

  const handleSectionSelect = useCallback((id: string) => {
    setActiveSectionId(id);
    setAnalysisResult(null);
  }, []);

  const toggleNavigator = useCallback(() => {
    setIsNavigatorCollapsed(prev => !prev);
  }, []);

  const toggleAssistant = useCallback(() => {
    setIsAssistantCollapsed(prev => !prev);
  }, []);

  const handleContentChange = useCallback((id: string, newContent: string) => {
    setReportContents(prev => {
      const currentSectionState = prev[id];
      if (!currentSectionState) return prev;
      const newVersions = [...currentSectionState.versions];
      newVersions[currentSectionState.activeVersion] = newContent;
      return { ...prev, [id]: { ...currentSectionState, versions: newVersions } };
    });
  }, []);

  const handleFormChange = useCallback((fieldId: string, value: string | number | FormListItem[]) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  }, []);

  const handleSwitchVersion = useCallback((index: number) => {
    setReportContents(prev => ({
      ...prev,
      [activeSectionId]: { ...prev[activeSectionId], activeVersion: index },
    }));
    setAnalysisResult(null);
  }, [activeSectionId]);

  const handleNewVersion = useCallback(() => {
    setReportContents(prev => {
      const currentSectionState = prev[activeSectionId];
      const currentContent = currentSectionState.versions[currentSectionState.activeVersion];
      const newVersions = [...currentSectionState.versions, currentContent];
      return {
        ...prev,
        [activeSectionId]: {
          versions: newVersions,
          activeVersion: newVersions.length - 1,
        },
      };
    });
    setAnalysisResult(null);
  }, [activeSectionId]);

  const handleGenerateDraft = useCallback(async (settings: { file: { data: string; mimeType: string; name: string } | null }) => {
    if (!activeSection) return;
    const referenceExample = activeSection.content;
    const { file } = settings;

    setIsLoading(true);
    setError(null);
    try {
      const genAI = new GoogleGenerativeAI(process.env.API_KEY as string);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

      let prompt = `你是一位專業的永續報告書撰寫顧問。你的任務是完全依照【參考範本】的結構、風格和專業水準，為「${activeSection.title}」章節撰寫一份草稿。
**1. 核心指令：**
請將【參考範本】中的示範性數據，替換為下方提供的【使用者數據】。如果【使用者數據】不足，請在對應位置保留或填寫 [請填寫...] 的標示。
---
【參考範本】
${referenceExample}
---
**2. 使用者數據：**
請務必使用以下提供的數據來撰寫內容。如果某些數據未提供，請在草稿中以 [請填寫...] 的的方式標示出來。
---
`;

      if (file) prompt += `\n**使用者上傳檔案：**\n請務必優先參考我上傳的檔案「${file.name}」中的內容來豐富草稿。\n`;

      if (activeForm && Object.keys(formData).length > 0) {
        prompt += "\n**數據細項：**\n";
        activeForm.groups.forEach(group => {
          group.fields.forEach(field => {
            const value = formData[field.id];
            if (value !== undefined && value !== '' && (!Array.isArray(value) || value.length > 0)) {
              if (field.type === 'list' && Array.isArray(value)) {
                prompt += `\n--- ${field.label} ---\n`;
                value.forEach((item, index) => {
                  prompt += `  項目 ${index + 1}:\n`;
                  field.itemFields.forEach(itemField => {
                    if (item[itemField.id]) prompt += `    - ${itemField.label}: ${item[itemField.id]}\n`;
                  });
                });
              } else if (typeof value === 'string' || typeof value === 'number') {
                prompt += `- ${field.label}: ${value}\n`;
              }
            }
          });
        });
      } else {
        prompt += "\n使用者尚未提供具體數據，請先根據【參考範本】的結構，撰寫一個通用性的內容框架。\n";
      }

      prompt += `---
**3. 輸出要求：**
- **格式:** 你的輸出必須是乾淨、可直接使用的 HTML 格式。其標籤、表格、列表結構都應與【參考範本】完全一致。不要包含任何額外的解釋或 markdown 語法。
- **整合:** 請將【使用者數據】自然地融入內容中，確保文句流暢且專業。`;

      const contentParts = file ? [{ text: prompt }, { inlineData: { data: file.data, mimeType: file.mimeType } }] : [{ text: prompt }];

      const result = await model.generateContent(contentParts);
      const response = result.response;
      const newContent = response.text().replace(/^```html\s*/, '').replace(/```$/, '').trim();

      setReportContents(prev => {
        const currentSectionState = prev[activeSectionId];
        const newVersions = [...currentSectionState.versions, newContent];
        return {
          ...prev,
          [activeSectionId]: {
            versions: newVersions,
            activeVersion: newVersions.length - 1,
          },
        };
      });
    } catch (e) {
      console.error(e);
      setError('生成內容時發生錯誤，請稍後再試。');
    } finally {
      setIsLoading(false);
    }
  }, [activeSection, activeForm, formData, activeSectionId]);

  const handleRefineContent = useCallback(async (action: 'shorten' | 'lengthen') => {
    if (!activeSection) return;
    const currentContent = activeContentState.versions[activeContentState.activeVersion];

    let actionText = "";
    if (action === 'shorten') actionText = "請將以下文字縮短，使其更簡潔有力，同時保留核心訊息。";
    if (action === 'lengthen') actionText = "請將以下文字加長，擴充更多細節和說明，使其更豐富詳實。";

    const prompt = `${actionText}\n\n---原始文字---\n${currentContent}\n\n---輸出要求---\n直接輸出修改後的 HTML 內容，不要包含任何額外的解釋或 markdown 語法。`;

    setIsLoading(true);
    setError(null);
    try {
      const genAI = new GoogleGenerativeAI(process.env.API_KEY as string);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
      const result = await model.generateContent(prompt);
      const response = result.response;
      const refinedContent = response.text().trim();

      setReportContents(prev => {
        const currentSectionState = prev[activeSectionId];
        const newVersions = [...currentSectionState.versions, refinedContent];
        return {
          ...prev,
          [activeSectionId]: {
            versions: newVersions,
            activeVersion: newVersions.length - 1,
          },
        };
      });
    } catch (e) {
      console.error(e);
      setError('潤飾內容時發生錯誤。');
    } finally {
      setIsLoading(false);
    }
  }, [activeSection, activeContentState, activeSectionId]);

  const handleAnalyzeContent = useCallback(async () => {
    if (!activeSection) return;
    const currentContent = activeContentState.versions[activeContentState.activeVersion];
    const referenceExample = activeSection.content;

    const prompt = `你是一位頂尖的 ESG 報告書稽核員。請分析以下針對「${activeSection.title}」章節撰寫的文字。
**1. 評分標準：**
請基於以下【參考範本】的完整度與專業度，為【待分析文字】的健康度進行評分。
- 0-40: 內容嚴重不足或偏離主題。
- 41-70: 內容基本完整，但缺乏細節、數據支持或未來展望。
- 71-90: 內容完整且專業，包含具體數據與管理方針。
- 91-100: 內容卓越，不僅完整，更有前瞻性的策略思考與洞見。
**2. 改善建議：**
請提供 3-4 點具體、可操作的改善建議。建議應聚焦於：
- **新增資料：** 建議補充哪些具體的數據或量化指標。
- **補充計畫：** 建議增加過去的績效回顧或未來的改善計畫，以展現管理的連續性。
- **強化完整度：** 點出內容中可能遺漏的關鍵面向。
---
【參考範本】
${referenceExample}
---
【待分析文字】
${currentContent}
---
**輸出格式要求：**
請嚴格以 JSON 物件格式輸出，不要包含任何 markdown 語法。JSON 物件需包含兩個 key：
1. "score": 一個 0 到 100 的數字。
2. "suggestions": 一個包含字串的陣列，每個字串是一條改善建議。`;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const genAI = new GoogleGenerativeAI(process.env.API_KEY as string);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      });
      const response = result.response;

      const jsonString = response.text().replace(/^```json\s*/, '').replace(/```$/, '').trim();
      const analysisData = JSON.parse(jsonString);
      setAnalysisResult(analysisData);

    } catch (e) {
      console.error(e);
      setError('分析內容時發生錯誤。');
    } finally {
      setIsLoading(false);
    }
  }, [activeSection, activeContentState]);

  const handleGenerateChart = useCallback(async (chartConfig: { data: FormListItem[], labelKey: string, valueKey: string, type: string, topic: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      const genAI = new GoogleGenerativeAI(process.env.API_KEY as string);
      const { data, labelKey, valueKey, type, topic } = chartConfig;
      const chartData = data.map(item => ({ label: String(item[labelKey]), value: Number(item[valueKey]) }));

      const prompt = `You are a data visualization expert. Generate a clean, professional, and accessible SVG for a ${type} chart based on the following data about "${topic}".

            Data: ${JSON.stringify(chartData)}

            Instructions:
            - The SVG must be responsive (using viewBox and no fixed width/height attributes on the <svg> tag).
            - Use a professional and accessible color palette with shades of green, gray, and blue. For example: #2E7D32, #66BB6A, #AED581, #455A64, #78909C.
            - Include clear labels for axes (X and Y) and data points where appropriate. Use <text> elements for all labels.
            - Ensure high contrast for all text and graphical elements for accessibility.
            - Add a <title> element inside the SVG for screen readers, describing the chart's content.
            - The output must be ONLY the raw <svg> tag and its contents. Do not include XML declaration, comments, markdown backticks, or any other text.`;

      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
      const result = await model.generateContent(prompt);
      const response = result.response;
      const svgContent = response.text().trim();
      setChartToInsert(svgContent);

    } catch (e) {
      console.error(e);
      setError('生成圖表時發生錯誤。');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handlePreview = useCallback(async () => {
    setIsPreviewing(true);
  }, []);

  const handleBackToEditor = useCallback(() => {
    setIsPreviewing(false);
  }, []);

  const handleExportVersion = useCallback((sectionId: string, versionIndex: number) => {
    setExportedVersions(prev => ({
      ...prev,
      [sectionId]: versionIndex,
    }));
  }, []);

  const handleCancelExport = useCallback((sectionId: string) => {
    setExportedVersions(prev => {
      const newVersions = { ...prev };
      delete newVersions[sectionId];
      return newVersions;
    });
  }, []);

  const handleUpdateConsolidatedContent = useCallback((updates: Record<string, string>) => {
    setReportContents(prev => {
      const newContents = { ...prev };
      let changed = false;

      for (const sectionId in updates) {
        if (Object.prototype.hasOwnProperty.call(updates, sectionId) && newContents[sectionId] && exportedVersions[sectionId] !== undefined) {
          const versionToUpdate = exportedVersions[sectionId];
          const currentSectionState = newContents[sectionId];
          const newContent = updates[sectionId];

          if (currentSectionState.versions[versionToUpdate] !== newContent) {
            const newVersions = [...currentSectionState.versions];
            newVersions[versionToUpdate] = newContent;

            newContents[sectionId] = {
              ...currentSectionState,
              versions: newVersions,
            };
            changed = true;
          }
        }
      }

      if (changed) {
        return newContents;
      }
      return prev;
    });
  }, [exportedVersions]);


  if (!activeSection || !activeContentState) {
    return <div>Error: Section not found.</div>;
  }

  if (isPreviewing) {
    return (
      <ConsolidatedReportView
        reportStructure={reportStructure}
        reportContents={reportContents}
        onBackToEditor={handleBackToEditor}
        exportedVersions={exportedVersions}
        onUpdateConsolidatedContent={handleUpdateConsolidatedContent}
      />
    );
  }

  return (
    <div className="flex flex-row gap-6 flex-grow min-h-0">
      <div className={`flex flex-col min-h-0 flex-shrink-0 transition-all duration-300 ease-in-out ${isNavigatorCollapsed ? 'w-16' : 'basis-1/4'}`}>
        <ReportNavigator
          structure={reportStructure}
          activeSectionId={activeSectionId}
          onSelect={handleSectionSelect}
          exportedSections={new Set(Object.keys(exportedVersions))}
          isCollapsed={isNavigatorCollapsed}
          onToggleCollapse={toggleNavigator}
        />
      </div>
      <div className="min-w-0 flex flex-col min-h-0 flex-grow">
        <EditorPane
          key={activeSection.id}
          section={activeSection}
          contentState={activeContentState}
          onContentChange={handleContentChange}
          onSwitchVersion={handleSwitchVersion}
          onNewVersion={handleNewVersion}
          onAnalyze={handleAnalyzeContent}
          onRefine={handleRefineContent}
          onPreviewReport={handlePreview}
          onExportVersion={handleExportVersion}
          onCancelExport={handleCancelExport}
          exportedVersionIndex={exportedVersions[activeSectionId]}
          analysisResult={analysisResult}
          isLoading={isLoading}
          chartToInsert={chartToInsert}
          onChartInserted={() => setChartToInsert(null)}
        />
      </div>
      <div className={`flex flex-col min-h-0 flex-shrink-0 transition-all duration-300 ease-in-out ${isAssistantCollapsed ? 'w-16' : 'basis-1/4'}`}>
        <AssistantPane
          form={activeForm}
          formData={formData}
          onFormChange={handleFormChange}
          onGenerate={handleGenerateDraft}
          onGenerateChart={handleGenerateChart}
          isLoading={isLoading}
          error={error}
          isCollapsed={isAssistantCollapsed}
          onToggleCollapse={toggleAssistant}
        />
      </div>
    </div>
  );
};
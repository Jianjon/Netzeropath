// components/TrainingView.tsx
import React, { useEffect, useRef, useMemo } from 'react';
import Sidebar from './Sidebar';
import ContentView from './ContentView';
import { Loader } from './Loader';
import type { Course, CourseNode, CurrentPosition } from '../types';

interface TrainingViewProps {
  course: Course;
  currentPosition: CurrentPosition;
  onSelectNode: (nodeId: string) => void;
  onCompleteUnit: (answers: any[]) => void;
  isLoading: boolean;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  onOpenGlobalAgent?: () => void;
}

// Helper to find a node by ID in the tree
const findNodeById = (nodes: CourseNode[], id: string): CourseNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

const TrainingView: React.FC<TrainingViewProps> = ({
  course,
  currentPosition,
  onSelectNode,
  onCompleteUnit,
  isLoading,
  isSidebarOpen,
  setIsSidebarOpen,
  onOpenGlobalAgent
}) => {
  const mainContentRef = useRef<HTMLDivElement>(null);

  const activeNode = useMemo(() =>
    findNodeById(course, currentPosition.activeNodeId),
    [course, currentPosition.activeNodeId]
  );

  useEffect(() => {
    // When the unit changes, scroll the content area to the top.
    if (mainContentRef.current) {
      mainContentRef.current.scrollTop = 0;
    }
  }, [currentPosition.activeNodeId]);

  if (!activeNode) {
    return <div className="flex items-center justify-center h-full"><Loader text="找不到課程單元..." /></div>;
  }

  // If it's a leaf node (unit) but has no content yet, it's loading or needs generation
  const isContentLoading = isLoading || (activeNode.type === 'unit' && !activeNode.interactionBlocks);

  return (
    <div className="flex h-full bg-white relative">
      {/* Overlay for mobile, appears when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        course={course}
        currentPosition={currentPosition}
        onSelectNode={onSelectNode}
        isSidebarOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <div ref={mainContentRef} className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10">
          {activeNode.type === 'unit' ? (
            <ContentView
              key={activeNode.id}
              unit={activeNode as any} // Cast to any to adapt to ContentView props if needed, or update ContentView types
              isLoading={isContentLoading}
              loadingText="正在為您生成專屬內容..."
              onCompleteUnit={onCompleteUnit}
              onOpenGlobalAgent={onOpenGlobalAgent}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">{activeNode.title}</h2>
              <p className="text-slate-600 max-w-lg">{activeNode.description || '請從左側選單選擇一個單元開始學習。'}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TrainingView;
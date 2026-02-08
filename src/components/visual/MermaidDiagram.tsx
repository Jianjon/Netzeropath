import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw } from 'lucide-react';

interface MermaidDiagramProps {
    code: string;
    title?: string;
    className?: string;
}

mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    securityLevel: 'loose',
    themeVariables: {
        primaryColor: '#dbeafe', // blue-100
        primaryTextColor: '#1e3a8a', // blue-900
        primaryBorderColor: '#3b82f6', // blue-500
        lineColor: '#64748b', // slate-500
        secondaryColor: '#f0fdf4', // green-50
        tertiaryColor: '#fff',
    },
    flowchart: {
        curve: 'basis'
    }
});

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ code, title, className = '' }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [svgContent, setSvgContent] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [zoom, setZoom] = useState(1);

    useEffect(() => {
        const renderDiagram = async () => {
            if (!code) return;

            try {
                const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
                const { svg } = await mermaid.render(id, code);
                setSvgContent(svg);
                setError(null);
            } catch (err) {
                console.error('Mermaid render error:', err);
                setError('Failed to render diagram. Syntax might be invalid.');
            }
        };

        renderDiagram();
    }, [code]);

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
    const handleReset = () => setZoom(1);

    return (
        <div className={`border rounded-xl bg-white shadow-sm overflow-hidden ${className}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b bg-slate-50">
                <span className="font-medium text-slate-700 text-sm">
                    {title || 'Workflow Diagram'}
                </span>
                <div className="flex items-center gap-1">
                    <button onClick={handleZoomOut} className="p-1 hover:bg-slate-200 rounded text-slate-500">
                        <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-slate-400 w-8 text-center">{Math.round(zoom * 100)}%</span>
                    <button onClick={handleZoomIn} className="p-1 hover:bg-slate-200 rounded text-slate-500">
                        <ZoomIn className="w-4 h-4" />
                    </button>
                    <button onClick={handleReset} className="p-1 hover:bg-slate-200 rounded text-slate-500 ml-1">
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Canvas */}
            <div className="p-4 overflow-auto flex items-center justify-center min-h-[300px] bg-slate-50/50 relative">
                {error ? (
                    <div className="text-red-500 text-sm p-4 bg-red-50 rounded-lg border border-red-100">
                        {error}
                        <pre className="mt-2 text-xs text-slate-600 bg-white p-2 rounded border overflow-x-auto">
                            {code}
                        </pre>
                    </div>
                ) : (
                    <div
                        ref={containerRef}
                        className="transition-transform duration-200 origin-center"
                        style={{ transform: `scale(${zoom})` }}
                        dangerouslySetInnerHTML={{ __html: svgContent }}
                    />
                )}
            </div>
        </div>
    );
};

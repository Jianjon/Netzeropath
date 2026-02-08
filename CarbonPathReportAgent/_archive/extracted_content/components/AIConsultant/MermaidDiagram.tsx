
import React, { useEffect, useRef, useState } from 'react';

interface MermaidDiagramProps {
    code: string;
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ code }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Dynamically load mermaid from CDN if not already present
        if (!(window as any).mermaid) {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js';
            script.onload = () => {
                (window as any).mermaid.initialize({ startOnLoad: false, theme: 'default' });
                setIsLoaded(true);
            };
            script.onerror = () => setError('Failed to load Mermaid.js');
            document.head.appendChild(script);
        } else {
            setIsLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (isLoaded && containerRef.current && (window as any).mermaid) {
            try {
                (window as any).mermaid.render(`mermaid-${Date.now()}`, code).then((result: any) => {
                    if (containerRef.current) {
                        containerRef.current.innerHTML = result.svg;
                    }
                });
            } catch (e) {
                console.error("Mermaid render error:", e);
                setError('Failed to render diagram');
            }
        }
    }, [isLoaded, code]);

    if (error) return <div className="text-red-500 text-sm p-2 border border-red-200 rounded bg-red-50">{error}</div>;

    return (
        <div className="my-6 p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex justify-center overflow-x-auto">
            <div ref={containerRef} className="mermaid-container" />
        </div>
    );
};

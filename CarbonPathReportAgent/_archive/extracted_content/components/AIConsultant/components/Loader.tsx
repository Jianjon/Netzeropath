import React from 'react';
import { SparklesIcon } from './Icons';
import { knowledgeSnippets } from '../services/loadingMessages';

interface LoaderProps {
  text: string;
}

export const Loader: React.FC<LoaderProps> = ({ text }) => {
  const [snippet, setSnippet] = React.useState(
    knowledgeSnippets[Math.floor(Math.random() * knowledgeSnippets.length)]
  );

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setSnippet(knowledgeSnippets[Math.floor(Math.random() * knowledgeSnippets.length)]);
    }, 10000); // Changed to 10 seconds per user request

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/50 rounded-lg max-w-lg text-center">
      <SparklesIcon className="w-16 h-16 text-sky-500 animate-pulse" />
      <h3 className="mt-4 text-xl font-semibold text-slate-700">{text}</h3>
      
      <div className="mt-8 p-4 bg-slate-100/80 rounded-lg w-full border border-slate-200/80">
          <p className="text-sm font-semibold text-sky-700 mb-2">你知道嗎？</p>
          <div className="h-12 flex items-center justify-center">
             <p 
                key={snippet} 
                className="text-sm text-slate-600 animate-fade-in"
             >
                {snippet}
             </p>
          </div>
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(5px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in {
              animation: fade-in 0.7s ease-in-out;
            }
          `}</style>
      </div>
    </div>
  );
};

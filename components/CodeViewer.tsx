
import React, { useState, useEffect } from 'react';
import { File } from '../types';

interface CodeViewerProps {
  file: File | null;
}

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
    </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M20 6 9 17l-5-5"></path>
    </svg>
);


const CodeViewer: React.FC<CodeViewerProps> = ({ file }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    setIsCopied(false);
  }, [file]);

  const handleCopy = () => {
    if (file) {
      navigator.clipboard.writeText(file.content).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }
  };

  if (!file) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-900 text-gray-500">
        <p>Select a file to view its content</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-900/80 overflow-hidden">
      <header className="flex items-center justify-between p-3 border-b border-gray-700/50 bg-gray-800/60">
        <h2 className="font-mono text-sm text-cyan-400">{file.name}</h2>
        <button
          onClick={handleCopy}
          className="flex items-center px-3 py-1.5 text-sm rounded-md bg-gray-700 hover:bg-gray-600 text-gray-300 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          {isCopied ? <CheckIcon className="w-4 h-4 mr-2 text-green-400" /> : <CopyIcon className="w-4 h-4 mr-2" />}
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </header>
      <div className="flex-1 overflow-auto p-4">
        <pre className="text-sm leading-relaxed">
          <code className={`language-${file.language}`}>{file.content}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeViewer;

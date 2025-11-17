import React, { useState } from 'react';
import { File } from './types';
import { fileSystemData } from './constants';
import FileTree from './components/FileTree';
import CodeViewer from './components/CodeViewer';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <div className="flex h-screen bg-gray-900 text-gray-300">
      <aside className="w-1/4 max-w-xs min-w-[250px] bg-gray-800/50 border-r border-gray-700/50 p-4 overflow-y-auto">
        <header className="mb-4">
          <h1 className="text-xl font-bold text-cyan-400">Syntropic Kernel</h1>
          <p className="text-sm text-gray-400">v1.2 - Block 5</p>
        </header>
        <FileTree 
          nodes={fileSystemData} 
          onFileSelect={setSelectedFile} 
          selectedFile={selectedFile}
        />
      </aside>
      <main className="flex-1 flex flex-col">
        <CodeViewer file={selectedFile} />
      </main>
    </div>
  );
};

export default App;
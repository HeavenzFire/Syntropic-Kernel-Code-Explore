import React, { useState } from 'react';
import { FileSystemNode, File } from '../types';
import FolderIcon from './icons/FolderIcon';
import PythonIcon from './icons/PythonIcon';
import MarkdownIcon from './icons/MarkdownIcon';
import TextIcon from './icons/TextIcon';
import ShellIcon from './icons/ShellIcon';

interface FileTreeProps {
  nodes: FileSystemNode[];
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  level?: number;
}

const FileTree: React.FC<FileTreeProps> = ({ nodes, onFileSelect, selectedFile, level = 0 }) => {
  return (
    <ul>
      {nodes.map((node) => (
        <Node
          key={node.name}
          node={node}
          onFileSelect={onFileSelect}
          selectedFile={selectedFile}
          level={level}
        />
      ))}
    </ul>
  );
};

interface NodeProps {
  node: FileSystemNode;
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  level: number;
}

const Node: React.FC<NodeProps> = ({ node, onFileSelect, selectedFile, level }) => {
  const [isOpen, setIsOpen] = useState(true);

  const getIcon = (node: FileSystemNode) => {
    if (node.type === 'directory') {
      return <FolderIcon isOpen={isOpen} />;
    }
    switch (node.language) {
      case 'python':
        return <PythonIcon />;
      case 'markdown':
        return <MarkdownIcon />;
      case 'text':
        return <TextIcon />;
      case 'shell':
        return <ShellIcon />;
      default:
        return null;
    }
  };

  const paddingLeft = `${level * 1.25}rem`;

  if (node.type === 'directory') {
    return (
      <li>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center w-full text-left py-1.5 px-2 rounded-md hover:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors duration-150"
          style={{ paddingLeft }}
        >
          {getIcon(node)}
          <span className="ml-2 font-medium text-gray-300">{node.name}</span>
        </button>
        {isOpen && (
          <FileTree
            nodes={node.children}
            onFileSelect={onFileSelect}
            selectedFile={selectedFile}
            level={level + 1}
          />
        )}
      </li>
    );
  }

  const isSelected = selectedFile?.name === node.name && selectedFile?.content === node.content;

  return (
    <li>
      <button
        onClick={() => onFileSelect(node)}
        className={`flex items-center w-full text-left py-1.5 px-2 rounded-md transition-colors duration-150 ${
          isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'hover:bg-cyan-500/10'
        }`}
        style={{ paddingLeft }}
      >
        {getIcon(node)}
        <span className="ml-2 text-gray-400">{node.name}</span>
      </button>
    </li>
  );
};

export default FileTree;
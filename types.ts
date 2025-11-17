
export type Language = 'markdown' | 'python' | 'text' | 'shell';

export interface File {
  name: string;
  type: 'file';
  language: Language;
  content: string;
}

export interface Directory {
  name: string;
  type: 'directory';
  children: FileSystemNode[];
}

export type FileSystemNode = File | Directory;
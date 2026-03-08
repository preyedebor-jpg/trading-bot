import React, { useState, useEffect } from 'react';
import { FileCode, Download, Copy, Check } from 'lucide-react';

const files = [
  'main.py',
  'config.py',
  'strategy.py',
  'risk.py',
  'mt5_connector.py',
  'session.py',
  'news_filter.py',
  'indicators.py',
  'README.md'
];

export default function CodeViewer() {
  const [selectedFile, setSelectedFile] = useState('main.py');
  const [content, setContent] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/bot/${selectedFile}`)
      .then(res => res.text())
      .then(text => setContent(text))
      .catch(err => setContent('Error loading file content.'));
  }, [selectedFile]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = selectedFile;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
      {/* File List */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
          <h3 className="font-medium text-white text-sm uppercase tracking-wider">Project Files</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {files.map(file => (
            <button
              key={file}
              onClick={() => setSelectedFile(file)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                selectedFile === file 
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
              }`}
            >
              <FileCode className="w-4 h-4" />
              {file}
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor */}
      <div className="md:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
        <div className="p-3 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 text-sm font-mono">{selectedFile}</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleCopy}
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
            <button 
              onClick={handleDownload}
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
              title="Download file"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-[#0d0d0d] p-4 font-mono text-sm">
          <pre className="text-zinc-300 whitespace-pre-wrap">
            {content}
          </pre>
        </div>
      </div>
    </div>
  );
}

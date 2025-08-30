import React, { useState, useCallback } from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import type { Theme } from '../types';

declare const pdfjsLib: any;

interface DocumentInputProps {
  title: string;
  value: string;
  onTextChange: (text: string) => void;
  isReadOnly: boolean;
  isLoading: boolean;
  theme: Theme;
}

export const DocumentInput: React.FC<DocumentInputProps> = ({
  title,
  value,
  onTextChange,
  isReadOnly,
  isLoading,
  theme
}) => {
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const processFile = useCallback(async (file: File) => {
    setParseError(null);
    setIsParsing(true);
    try {
      if (file.type === 'text/plain') {
        const text = await file.text();
        onTextChange(text);
      } else if (file.type === 'application/pdf') {
        if (typeof pdfjsLib === 'undefined') {
          throw new Error('PDF processing library is not loaded.');
        }
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          fullText += textContent.items.map((item: any) => item.str).join(' ') + '\n';
        }
        onTextChange(fullText);
      } else {
        throw new Error('Unsupported file type. Please upload a .txt or .pdf file.');
      }
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Failed to parse the file.');
    } finally {
      setIsParsing(false);
    }
  }, [onTextChange]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
    event.target.value = ''; // Reset input to allow re-uploading the same file
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isReadOnly) setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (isReadOnly) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const uniqueId = `file-upload-${title.replace(/\s+/g, '-')}`;

  return (
    <div>
      <label htmlFor={uniqueId} className={`block text-lg font-semibold ${theme.main.textSecondary} mb-2`}>
        {title}
      </label>
      {isReadOnly ? (
        <div className={`w-full h-80 p-4 border rounded-lg shadow-sm overflow-y-auto leading-relaxed whitespace-pre-wrap ${theme.input.bg} ${theme.input.border} ${theme.main.textSecondary}`}>
          {value}
        </div>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-lg p-2 transition-colors duration-200 ${isDragging ? 'border-teal-500 bg-gray-700' : theme.input.border}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {(isParsing || isLoading) && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-10 rounded-lg">
              <LoadingSpinner theme={theme} />
              <p className={`font-semibold ${theme.main.textSecondary}`}>{isLoading ? 'Analyzing...' : 'Parsing file...'}</p>
            </div>
          )}
          <textarea
            id={uniqueId}
            value={value}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Paste text, or drag & drop a file here."
            className={`w-full h-64 p-4 border-none rounded-lg shadow-sm focus:ring-2 transition-all duration-200 resize-y relative z-0 ${theme.input.bg} ${theme.input.ring} ${theme.input.border} ${theme.main.text} ${theme.input.placeholder}`}
            disabled={isLoading || isParsing || isReadOnly}
          />
          <div className={`text-center mt-2 text-sm ${theme.main.textTertiary}`}>
            Drag & drop a .txt or .pdf file, or{' '}
            <label htmlFor={uniqueId} className={`font-semibold hover:underline cursor-pointer ${theme.main.accent}`}>
              upload a file
            </label>
            <input id={uniqueId} type="file" className="hidden" onChange={handleFileChange} accept=".txt,.pdf" disabled={isLoading || isParsing} />
          </div>
          {parseError && <p className="text-center text-sm text-red-400 mt-2">{parseError}</p>}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { LoadingSpinner } from './LoadingSpinner'; 
import { ErrorDisplay } from './ErrorDisplay';
import type { Theme } from '../types';

interface AnswerModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: string | null;
  answer: string | null;
  isLoading: boolean;
  error: string | null;
  theme: Theme;
}

export const AnswerModal: React.FC<AnswerModalProps> = ({
  isOpen,
  onClose,
  question,
  answer,
  isLoading,
  error,
  theme,
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className={`border shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale rounded-xl ${theme.card.bg} ${theme.card.border} ${theme.font}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={`flex justify-between items-center p-5 border-b ${theme.main.border}`}>
          <h2 className={`text-xl font-bold ${theme.main.text}`}>AI Assistant</h2>
          <button
            onClick={onClose}
            className={`${theme.main.textSecondary} hover:${theme.main.text} transition-colors`}
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        
        <div className="p-6 overflow-y-auto space-y-4">
          {question && (
            <div className={`p-4 rounded-lg border ${theme.input.bg} ${theme.input.border}`}>
              <p className={`font-semibold ${theme.main.textSecondary}`}>Your Question:</p>
              <p className={`${theme.main.text} mt-1 italic`}>"{question}"</p>
            </div>
          )}

          <div className="min-h-[100px]">
            {isLoading && (
              <div className={`flex flex-col items-center justify-center py-6 ${theme.main.textSecondary}`}>
                <LoadingSpinner theme={theme} />
                <span>Getting answer from AI...</span>
              </div>
            )}
            {error && <ErrorDisplay message={error} theme={theme}/>}
            {answer && (
              <div className='bg-violet-900/30 p-4 rounded-lg border border-violet-700/50'>
                 <p className="font-semibold text-violet-300">Answer:</p>
                 <p className="text-gray-300 mt-2 whitespace-pre-wrap leading-relaxed">{answer}</p>
              </div>
            )}
          </div>
        </div>

        <footer className={`p-4 border-t text-right rounded-b-xl ${theme.input.bg} ${theme.main.border}`}>
            <button
                onClick={onClose}
                className={`font-bold py-2 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${theme.button.secondary} focus:ring-offset-gray-800`}
            >
                Close
            </button>
        </footer>
        <style>{`
            @keyframes fade-in-scale {
                0% { transform: scale(0.95); opacity: 0; }
                100% { transform: scale(1); opacity: 1; }
            }
            .animate-fade-in-scale {
                animation: fade-in-scale 0.2s ease-out forwards;
            }
        `}</style>
      </div>
    </div>
  );
};
import React from 'react';
import type { Theme } from '../types';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
}

const HelpSection: React.FC<{ title: string; children: React.ReactNode; theme: Theme }> = ({ title, children, theme }) => (
  <div className="mb-6">
    <h3 className={`text-lg font-bold ${theme.main.text} mb-2`}>{title}</h3>
    <div className={`space-y-2 ${theme.main.textSecondary} leading-relaxed text-sm`}>
      {children}
    </div>
  </div>
);

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, theme }) => {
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
        className={`border shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale rounded-xl ${theme.card.bg} ${theme.card.border} ${theme.font}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={`flex justify-between items-center p-5 border-b ${theme.main.border}`}>
          <h2 className={`text-xl font-bold ${theme.main.text}`}>How to Use Contract Clarity Pro</h2>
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

        <div className="p-6 overflow-y-auto">
          <HelpSection title="Getting Started: API Key" theme={theme}>
            <p>This app requires a Google Gemini API key to function. You will be prompted to enter one on the first screen. You can get a free key from Google AI Studio.</p>
          </HelpSection>

          <HelpSection title="1. Choose Your Mode" theme={theme}>
            <p>Use the toggle at the top of the main screen to switch between two powerful modes:</p>
            <ul className="list-disc list-inside pl-2 space-y-1">
              <li><strong>Analyze Document:</strong> For summarizing and understanding a single contract.</li>
              <li><strong>Compare Documents:</strong> For finding the differences between two versions of a document.</li>
            </ul>
          </HelpSection>

          <HelpSection title="2. Provide Your Document(s) & Choose a Tone" theme={theme}>
            <p>Paste text directly, or drag-and-drop a <code className={`p-1 rounded ${theme.input.bg}`}>.txt</code> or <code className={`p-1 rounded ${theme.input.bg}`}>.pdf</code> file into the input area. Before analyzing, select an AI persona from the <strong>"Analysis Tone"</strong> dropdown to change how the summary is written.</p>
            <p className="mt-2">After your first analysis, you can change the tone and click <strong>"Re-analyze"</strong> to get a new perspective, or click <strong>"Start Over"</strong> to clear everything.</p>
          </HelpSection>

          <HelpSection title="3. Understanding Analysis Results" theme={theme}>
            <p>In <strong>Analyze</strong> mode, you'll get a series of interactive cards for key clauses. Look for these features:</p>
            <ul className="list-disc list-inside pl-2 space-y-2">
              <li><strong>Risk Level Badge:</strong> Quickly see if a clause is rated <span className="font-semibold" style={{ color: theme.name.includes('Light') ? '#0d9488' : '#2dd4bf' }}>Low</span>, <span className="font-semibold" style={{ color: theme.name.includes('Light') ? '#ca8a04' : '#facc15' }}>Standard</span>, or <span className="font-semibold" style={{ color: theme.name.includes('Light') ? '#b91c1c' : '#f87171' }}>High Concern</span>.</li>
              <li><strong>Actionable Insight 🚩:</strong> For "High Concern" clauses, the AI provides a direct suggestion on what to do next.</li>
              <li><strong>Interactive Q&A:</strong> Click on a "Suggested Question" to have the AI provide an answer based on the document's context.</li>
              <li><strong>Show Original Text:</strong> Click this button on any card to see the exact text from the document that the summary is based on.</li>
            </ul>
          </HelpSection>
          
          <HelpSection title="4. Understanding Comparison Results" theme={theme}>
             <p>In <strong>Compare</strong> mode, you'll get cards highlighting every change between the two documents, along with a summary and risk assessment. Changes are color-coded:</p>
             <ul className="list-disc list-inside pl-2 space-y-1">
                 <li><span className="font-semibold" style={{ color: theme.diff.added.includes('green') ? '#4ade80' : '#22c55e' }}>Green for Additions:</span> New text in the revised document.</li>
                 <li><span className="font-semibold" style={{ color: theme.diff.removed.includes('red') ? '#f87171' : '#ef4444' }}>Red for Removals:</span> Text that was in the original but not the revised.</li>
                 <li><span className="font-semibold" style={{ color: theme.diff.modified.includes('yellow') ? '#facc15' : '#eab308' }}>Yellow for Modifications:</span> Text that was altered.</li>
             </ul>
          </HelpSection>

          <HelpSection title="5. Saving & Personalizing" theme={theme}>
            <p>At the top of any summary, you can copy the results or save them as a .txt file or a styled PDF. Use the palette icon in the top-right header to switch between visual themes. Your choice is saved automatically!</p>
          </HelpSection>
        </div>

        <footer className={`p-4 border-t text-right rounded-b-xl ${theme.input.bg} ${theme.main.border}`}>
          <button
            onClick={onClose}
            className={`font-bold py-2 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${theme.button.secondary} focus:ring-offset-gray-800`}
          >
            Got it, thanks!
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

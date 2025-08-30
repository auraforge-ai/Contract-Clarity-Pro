import React from 'react';
import type { AnalysisClause, Theme } from '../types';

interface AnalysisCardProps {
  clause: AnalysisClause;
  index: number;
  isActive: boolean;
  isQuoteVisible: boolean;
  onCardClick: (index: number) => void;
  onViewSourceClick: (index: number) => void;
  onQuestionClick: (question: string, clause: AnalysisClause) => void;
  theme: Theme;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ clause, index, isActive, isQuoteVisible, onCardClick, onViewSourceClick, onQuestionClick, theme }) => {
  const riskStyles = {
    'Low': theme.risk.low,
    'Standard': theme.risk.standard,
    'High Concern': theme.risk.high,
  };

  return (
    <div 
        className={`p-6 rounded-xl border transition-all duration-300 transform focus:outline-none ${theme.card.bg} ${theme.card.border} ${theme.card.hover} ${isActive ? `${theme.card.ring} ${theme.card.shadow} -translate-y-1` : ''}`}
        onClick={() => onCardClick(index)}
    >
      <div 
        className="cursor-pointer"
      >
        <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
          <h3 className={`text-xl font-semibold flex-1 min-w-[50%] ${theme.main.text}`}>
            {clause.clauseTitle}
          </h3>
           <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent card's onClick from firing
                onViewSourceClick(index);
              }}
              className={`text-sm font-semibold rounded-full px-3 py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${theme.button.tertiary}`}
              aria-label={isQuoteVisible ? "Hide original text" : "Show original text from the document"}
            >
              {isQuoteVisible ? 'Hide Original Text' : 'Show Original Text'}
            </button>
            <div className={`px-3 py-1 text-sm font-semibold rounded-full border ${riskStyles[clause.riskLevel]}`}>
              {clause.riskLevel}
            </div>
          </div>
        </div>
        <p className={`${theme.main.textSecondary} leading-relaxed`}>
          {clause.summary}
        </p>

        {clause.riskLevel === 'High Concern' && clause.actionableInsight && (
          <div className={`mt-4 p-3 rounded-lg flex items-start space-x-3 ${theme.risk.high}`}>
            <span className="text-lg mt-0.5" aria-hidden="true">🚩</span>
            <div>
              <h4 className="font-semibold">Actionable Insight</h4>
              <p className="text-sm opacity-90">{clause.actionableInsight}</p>
            </div>
          </div>
        )}

        {isQuoteVisible && clause.originalText && (
          <blockquote className={`mt-4 border-l-4 p-4 text-sm italic rounded-r-lg transition-all duration-300 ${theme.quote.bg} ${theme.quote.border} ${theme.quote.text}`}>
              "{clause.originalText}"
          </blockquote>
        )}
      </div>

      {clause.suggestedQuestions && clause.suggestedQuestions.length > 0 && (
        <div className={`mt-5 pt-4 border-t ${theme.main.border}`}>
            <h4 className={`text-sm font-semibold ${theme.main.textSecondary} mb-3`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 inline-block mr-1.5 -mt-0.5 ${theme.main.accent}`} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                Ask a clarifying question:
            </h4>
            <div className="flex flex-col items-start space-y-2">
                {clause.suggestedQuestions.map((q, i) => (
                    <button 
                      key={i} 
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuestionClick(q, clause);
                      }}
                      className={`w-full text-left text-sm p-2.5 rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 text-violet-300 bg-violet-900/30 hover:bg-violet-800/50`}
                    >
                      {q}
                    </button>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};
import React from 'react';
import type { ComparisonChange, Theme } from '../types';

interface ComparisonCardProps {
  change: ComparisonChange;
  theme: Theme;
}

const ChangeTextBlock: React.FC<{
  title: string;
  text: string | undefined;
  className: string;
  theme: Theme;
}> = ({ title, text, className, theme }) => {
  if (!text) return null;
  return (
    <div className={`p-4 rounded-lg border ${className}`}>
      <h4 className={`font-semibold text-sm mb-2 ${theme.main.textSecondary}`}>{title}</h4>
      <p className={`text-sm whitespace-pre-wrap ${theme.main.textSecondary}`}>{text}</p>
    </div>
  );
};

export const ComparisonCard: React.FC<ComparisonCardProps> = ({ change, theme }) => {
  const changeStyles = {
    'Added': {
      title: 'Clause Added',
      style: theme.diff.added,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
        </svg>
      ),
    },
    'Removed': {
      title: 'Clause Removed',
      style: theme.diff.removed,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
        </svg>
      ),
    },
    'Modified': {
      title: 'Clause Modified',
      style: theme.diff.modified,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
        </svg>
      ),
    },
  };

  const currentChange = changeStyles[change.changeType];

  return (
    <div className={`p-6 rounded-xl border ${theme.card.bg} ${theme.card.border}`}>
      <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
        <h3 className={`text-xl font-semibold flex items-center gap-2 ${theme.main.text}`}>
          {currentChange.icon}
          {currentChange.title}
        </h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className={`text-sm font-semibold ${theme.main.textSecondary} mb-1`}>Summary of Change</h4>
          <p className={`${theme.main.textSecondary} leading-relaxed`}>{change.summary}</p>
        </div>
        <div>
          <h4 className={`text-sm font-semibold ${theme.main.textSecondary} mb-1`}>Risk Assessment</h4>
          <p className={`${theme.main.textSecondary} leading-relaxed`}>{change.riskAssessment}</p>
        </div>
        
        {change.changeType === 'Modified' ? (
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <ChangeTextBlock title="Original Text" text={change.originalText} className={theme.diff.removed} theme={theme}/>
            <ChangeTextBlock title="Revised Text" text={change.revisedText} className={theme.diff.added} theme={theme}/>
          </div>
        ) : (
          <div className="pt-2">
             <ChangeTextBlock 
                title={change.changeType === 'Added' ? 'Added Text' : 'Removed Text'}
                text={change.changeType === 'Added' ? change.revisedText : change.originalText}
                className={change.changeType === 'Added' ? theme.diff.added : theme.diff.removed}
                theme={theme}
             />
          </div>
        )}
      </div>
    </div>
  );
};

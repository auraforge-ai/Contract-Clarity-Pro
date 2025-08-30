import React from 'react';
import type { Theme } from '../types';

interface FooterProps {
  theme: Theme;
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  return (
    <div className={`text-center text-xs ${theme.main.textTertiary}`}>
      <p>&copy; {new Date().getFullYear()} <a href="https://www.auraforge.dev" target="_blank" rel="noopener noreferrer" className={`font-semibold hover:underline ${theme.main.textSecondary}`}>{`AuraForge`}</a>. All Rights Reserved.</p>
      <p className="mt-1">
        Use of this application is permitted, but modification or redistribution of the source code is prohibited.
      </p>
    </div>
  );
};
import React from 'react';
import type { ThemeName, Theme } from '../types';

interface ThemeSwitcherProps {
  currentTheme: ThemeName;
  onThemeChange: (themeName: ThemeName) => void;
  themeClasses: Theme;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange, themeClasses }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${themeClasses.main.textSecondary} hover:text-white hover:bg-white/10 focus-visible:ring-teal-500 focus-visible:ring-offset-black`}
        aria-label="Change theme"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-1 ${themeClasses.card.bg} ${themeClasses.card.border} ring-1 ring-black ring-opacity-5 z-20`}
        >
          {(['Genesis', 'Paper Light', 'Retro Terminal'] as ThemeName[]).map(themeName => (
            <button
              key={themeName}
              onClick={() => {
                onThemeChange(themeName);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${themeClasses.main.text} hover:bg-white/10`}
            >
              {currentTheme === themeName && <span className="mr-2">✓</span>}
              {themeName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

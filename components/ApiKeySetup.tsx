import React, { useState } from 'react';
import { Logo } from './Logo';
import { HelpModal } from './HelpModal';
import type { Theme } from '../types';

interface ApiKeySetupProps {
  onApiKeySubmit: (apiKey: string) => void;
  theme: Theme;
}

export const ApiKeySetup: React.FC<ApiKeySetupProps> = ({ onApiKeySubmit, theme }) => {
  const [apiKey, setApiKey] = useState('');
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onApiKeySubmit(apiKey.trim());
    }
  };

  return (
    <>
      <div className={`min-h-screen flex flex-col justify-center items-center p-4 relative ${theme.main.bg} ${theme.font}`}>
        <button
          onClick={() => setIsHelpModalOpen(true)}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 ${theme.main.textSecondary} hover:text-white hover:bg-white/10 focus-visible:ring-teal-500`}
          aria-label="Open help guide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.546-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <main className={`max-w-xl w-full mx-auto p-8 rounded-xl shadow-lg border ${theme.card.bg} ${theme.card.border}`}>
          <header className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Logo variant="full" />
            </div>
             <h1 className={`text-4xl font-bold tracking-tight ${theme.main.text}`}>
                Contract Clarity Pro
              </h1>
            <p className={`text-lg mt-2 ${theme.main.textSecondary}`}>
              Welcome! To get started, please provide your Google Gemini API key.
            </p>
          </header>

          <div className="space-y-6">
            <div>
              <h2 className={`text-lg font-semibold ${theme.main.text}`}>Why is an API Key needed?</h2>
              <p className={`${theme.main.textSecondary} mt-1`}>
                Contract Clarity Pro uses Google's powerful Gemini AI to analyze your documents. Your API key securely connects this application to the AI service.
              </p>
            </div>
            <div>
              <h2 className={`text-lg font-semibold ${theme.main.text}`}>How to get your key:</h2>
              <p className={`${theme.main.textSecondary} mt-1`}>
                You can get a free API key from Google AI Studio. Click the link below to create one.
              </p>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-semibold mt-2 inline-block ${theme.main.accent} ${theme.main.accentHover} hover:underline`}
              >
                Get a Google Gemini API Key &rarr;
              </a>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="api-key-input" className={`block text-lg font-semibold ${theme.main.text} mb-2`}>
                Enter your API Key
              </label>
              <input
                id="api-key-input"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your API key here"
                className={`w-full p-3 border rounded-lg shadow-sm focus:ring-2 transition-all duration-200 ${theme.input.bg} ${theme.input.border} ${theme.input.ring} ${theme.main.text} ${theme.input.placeholder}`}
              />
              <button
                type="submit"
                disabled={!apiKey.trim()}
                className={`w-full mt-6 flex items-center justify-center font-bold py-3 px-8 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-lg ${theme.button.primary} focus:ring-offset-gray-800`}
              >
                Save Key & Start Analyzing
              </button>
            </form>

            <div className={`text-xs p-3 rounded-lg mt-6 ${theme.input.bg} ${theme.main.textSecondary}`}>
              <p className={`font-semibold ${theme.main.text}`}>Security Notice:</p>
              <p>
                Your API key is stored only in your browser's <code className={`font-mono bg-gray-700 rounded px-1 py-0.5 ${theme.main.accent}`}>sessionStorage</code> and is deleted when you close this tab. It is never sent to our servers.
              </p>
            </div>
          </div>
        </main>
      </div>
      <HelpModal isOpen={isHelpModalOpen} onClose={() => setIsHelpModalOpen(false)} theme={theme} />
    </>
  );
};
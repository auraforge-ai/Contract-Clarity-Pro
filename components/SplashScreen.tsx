import React from 'react';
import { Logo } from './Logo';
import { Footer } from './Footer';
import { genesis } from '../themes';

interface SplashScreenProps {
  onGetStarted: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen w-full flex flex-col justify-between items-center bg-gray-900 bg-gradient-to-br from-gray-900 via-violet-900/40 to-gray-900 text-white p-8">
      <header className="w-full max-w-5xl text-left">
         <a 
          href="https://www.auraforge.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl font-bold tracking-wider text-gray-400 hover:text-white transition-opacity"
        >
          {/* Kept for navigation, but logo is now the main brand element */}
        </a>
      </header>

      <main className="flex flex-col items-center text-center animate-fade-in-up">
        <div className="mb-8">
          <Logo variant="full" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-violet-400">
          Welcome to Contract Clarity Pro
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 opacity-90 mb-10">
          Unlock the meaning behind complex legal documents. Our AI-powered assistant provides clear summaries, identifies risks, and helps you ask the right questions.
        </p>
        <button
          onClick={onGetStarted}
          className="bg-teal-500 text-white font-bold py-4 px-10 rounded-full shadow-2xl shadow-teal-500/20 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-teal-400 focus:ring-opacity-50"
        >
          Get Started
        </button>
      </main>
      
      <div className="text-gray-500">
        <Footer theme={genesis} />
      </div>


      <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
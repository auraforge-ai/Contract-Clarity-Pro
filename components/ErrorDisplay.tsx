import React from 'react';
import type { Theme } from '../types';

interface ErrorDisplayProps {
  message: string;
  theme: Theme;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, theme }) => {
  return (
    <div className={`border-l-4 p-4 rounded-r-lg mb-6 ${theme.risk.high}`} role="alert">
      <p className="font-bold">Error</p>
      <p>{message}</p>
    </div>
  );
};
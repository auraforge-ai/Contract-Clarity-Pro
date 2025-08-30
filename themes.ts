import type { Theme } from './types';

export const genesis: Theme = {
  name: 'Genesis',
  main: {
    bg: 'bg-gray-900',
    text: 'text-gray-100',
    textSecondary: 'text-gray-300',
    textTertiary: 'text-gray-500',
    border: 'border-gray-700',
    accent: 'text-teal-400',
    accentHover: 'hover:text-teal-300',
  },
  card: {
    bg: 'bg-gray-800',
    border: 'border-gray-700',
    ring: 'ring-teal-500',
    shadow: 'shadow-xl shadow-teal-500/10',
    hover: 'hover:-translate-y-1 hover:shadow-violet-500/10'
  },
  button: {
    primary: 'bg-teal-600 text-white hover:bg-teal-500 focus:ring-teal-400',
    secondary: 'bg-gray-600 text-white hover:bg-gray-500 focus:ring-gray-400',
    tertiary: 'bg-gray-700 text-gray-200 hover:bg-gray-600 focus:ring-gray-500'
  },
  input: {
    bg: 'bg-gray-900',
    border: 'border-gray-600',
    ring: 'focus:ring-teal-500',
    placeholder: 'placeholder-gray-500'
  },
  risk: {
    low: 'bg-teal-900/50 text-teal-300 border-teal-700',
    standard: 'bg-yellow-900/50 text-yellow-300 border-yellow-700',
    high: 'bg-red-900/50 text-red-300 border-red-700',
  },
  quote: {
    bg: 'bg-yellow-900/20',
    border: 'border-yellow-500',
    text: 'text-gray-300'
  },
  diff: {
    added: 'bg-green-900/40 border-green-700/60',
    removed: 'bg-red-900/40 border-red-700/60',
    modified: 'bg-yellow-900/40 border-yellow-700/60',
  },
  font: "font-sans"
};

export const paperLight: Theme = {
  name: 'Paper Light',
  main: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    textTertiary: 'text-gray-500',
    border: 'border-gray-300',
    accent: 'text-violet-600',
    accentHover: 'hover:text-violet-500',
  },
  card: {
    bg: 'bg-white',
    border: 'border-gray-200',
    ring: 'ring-violet-500',
    shadow: 'shadow-lg shadow-violet-500/10',
    hover: 'hover:-translate-y-1 hover:shadow-teal-500/10'
  },
  button: {
    primary: 'bg-violet-600 text-white hover:bg-violet-500 focus:ring-violet-400',
    secondary: 'bg-gray-600 text-white hover:bg-gray-500 focus:ring-gray-400',
    tertiary: 'bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-400'
  },
  input: {
    bg: 'bg-white',
    border: 'border-gray-300',
    ring: 'focus:ring-violet-500',
    placeholder: 'placeholder-gray-400'
  },
  risk: {
    low: 'bg-teal-100 text-teal-800 border-teal-300',
    standard: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300',
  },
  quote: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-400',
    text: 'text-gray-700'
  },
  diff: {
    added: 'bg-green-100 border-green-300',
    removed: 'bg-red-100 border-red-300',
    modified: 'bg-yellow-100 border-yellow-300',
  },
  font: "font-sans"
};

export const retroTerminal: Theme = {
  name: 'Retro Terminal',
  main: {
    bg: 'bg-black',
    text: 'text-green-400',
    textSecondary: 'text-green-400/80',
    textTertiary: 'text-green-400/60',
    border: 'border-green-400/50',
    accent: 'text-green-300',
    accentHover: 'hover:text-white',
  },
  card: {
    bg: 'bg-black',
    border: 'border-green-400/50',
    ring: 'ring-green-300',
    shadow: 'shadow-none',
    hover: 'hover:bg-green-900/20'
  },
  button: {
    primary: 'bg-black border border-green-400 text-green-300 hover:bg-green-400 hover:text-black focus:ring-green-300',
    secondary: 'bg-black border border-green-400/70 text-green-400/80 hover:bg-green-400/80 hover:text-black focus:ring-green-400',
    tertiary: 'bg-black border border-green-400/50 text-green-400/70 hover:bg-green-400/70 hover:text-black focus:ring-green-500'
  },
  input: {
    bg: 'bg-black',
    border: 'border-green-400/50',
    ring: 'focus:ring-green-300',
    placeholder: 'placeholder-green-400/50'
  },
  risk: {
    low: 'bg-black text-green-300 border-green-400',
    standard: 'bg-black text-yellow-300 border-yellow-400',
    high: 'bg-black text-red-400 border-red-400',
  },
  quote: {
    bg: 'bg-green-900/20',
    border: 'border-green-400',
    text: 'text-green-300'
  },
  diff: {
    added: 'bg-black border-green-400',
    removed: 'bg-black border-red-400',
    modified: 'bg-black border-yellow-400',
  },
  font: "font-mono"
};

export const themes = {
  genesis,
  paperlight: paperLight,
  retroterminal: retroTerminal,
};
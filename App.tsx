import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { analyzeContract, answerQuestion, compareContracts } from './services/geminiService';
import type { AnalysisClause, AnalysisPersona, Theme, ThemeName, AppMode, ComparisonChange } from './types';
import { themes } from './themes';
import { AnalysisCard } from './components/AnalysisCard';
import { ComparisonCard } from './components/ComparisonCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { Logo } from './components/Logo';
import { ApiKeySetup } from './components/ApiKeySetup';
import { AnswerModal } from './components/AnswerModal';
import { SplashScreen } from './components/SplashScreen';
import { Footer } from './components/Footer';
import { HelpModal } from './components/HelpModal';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { DocumentInput } from './components/DocumentInput';

declare const html2canvas: any;
declare const jspdf: any;

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(themes.genesis);
  const [mode, setMode] = useState<AppMode>('Analyze');

  // State for Analyze mode
  const [contractText, setContractText] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisClause[] | null>(null);
  
  // State for Compare mode
  const [originalContractText, setOriginalContractText] = useState<string>('');
  const [revisedContractText, setRevisedContractText] = useState<string>('');
  const [comparisonResult, setComparisonResult] = useState<ComparisonChange[] | null>(null);

  // Common state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [quoteVisibleIndex, setQuoteVisibleIndex] = useState<number | null>(null);
  const [analysisPersona, setAnalysisPersona] = useState<AnalysisPersona>('Formal Paralegal');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);
  const [isAnswering, setIsAnswering] = useState<boolean>(false);
  const [answerError, setAnswerError] = useState<string | null>(null);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);


  useEffect(() => {
    const storedKey = sessionStorage.getItem('gemini-api-key');
    if (storedKey) setApiKey(storedKey);
    const storedTheme = localStorage.getItem('contract-clarity-theme') as ThemeName | null;
    if (storedTheme && themes[storedTheme.replace(/\s/g, '').toLowerCase() as keyof typeof themes]) {
        handleThemeChange(storedTheme);
    } else {
        handleThemeChange('Genesis');
    }
  }, []);

  const handleThemeChange = (themeName: ThemeName) => {
    const newTheme = themes[themeName.replace(/\s/g, '').toLowerCase() as keyof typeof themes];
    setTheme(newTheme);
    localStorage.setItem('contract-clarity-theme', themeName);
    document.body.style.fontFamily = newTheme.font === 'font-mono' ? "'Roboto Mono', monospace" : "'Inter', sans-serif";
  };

  const handleApiKeySubmit = (key: string) => {
    sessionStorage.setItem('gemini-api-key', key);
    setApiKey(key);
  };

  const handleResetApiKey = () => {
    sessionStorage.removeItem('gemini-api-key');
    setApiKey(null);
    handleStartOver();
  };

  const resetCommonState = () => {
    setError(null);
    setAnalysisResult(null);
    setComparisonResult(null);
    setActiveIndex(null);
    setQuoteVisibleIndex(null);
    setCopySuccess(false);
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!apiKey) {
      setError('API Key is not set.');
      return;
    }
    if (!contractText.trim()) {
      setError('Please provide a document to analyze.');
      return;
    }
    
    setIsLoading(true);
    resetCommonState();

    try {
      const result = await analyzeContract(contractText, apiKey, analysisPersona);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  }, [contractText, apiKey, analysisPersona]);
  
  const handleCompareClick = useCallback(async () => {
    if (!apiKey) {
      setError('API Key is not set.');
      return;
    }
    if (!originalContractText.trim() || !revisedContractText.trim()) {
      setError('Please provide both an original and a revised document to compare.');
      return;
    }

    setIsLoading(true);
    resetCommonState();

    try {
      const result = await compareContracts(originalContractText, revisedContractText, apiKey, analysisPersona);
      setComparisonResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during comparison.');
    } finally {
      setIsLoading(false);
    }
  }, [originalContractText, revisedContractText, apiKey, analysisPersona]);


  const getAnalysisSummaryText = useCallback(() => {
    if (!analysisResult) return '';
    return "Contract Clarity Pro - Analysis Summary\n====================================\n\n" + analysisResult.map(clause => {
      const questions = (clause.suggestedQuestions?.length > 0) ? `Suggested Questions:\n- ${clause.suggestedQuestions.join('\n- ')}\n\n` : '';
      const insight = (clause.riskLevel === 'High Concern' && clause.actionableInsight) ? `Actionable Insight: ${clause.actionableInsight}\n\n` : '';
      return `Clause: ${clause.clauseTitle} (Risk Level: ${clause.riskLevel})\n--------------------------------------------------\nSummary:\n${clause.summary}\n\n${insight}${questions}Original Text:\n"${clause.originalText}"\n`;
    }).join('\n====================================\n\n');
  }, [analysisResult]);

  const getComparisonSummaryText = useCallback(() => {
    if (!comparisonResult) return '';
    return "Contract Clarity Pro - Comparison Summary\n====================================\n\n" + comparisonResult.map(change => {
      let text = `Change Type: ${change.changeType}\n--------------------------------------------------\nSummary:\n${change.summary}\n\nRisk Assessment:\n${change.riskAssessment}\n\n`;
      if (change.originalText) text += `Original Text:\n"${change.originalText}"\n\n`;
      if (change.revisedText) text += `Revised Text:\n"${change.revisedText}"\n\n`;
      return text;
    }).join('\n====================================\n\n');
  }, [comparisonResult]);

  const getSummaryText = useCallback(() => {
    return mode === 'Analyze' ? getAnalysisSummaryText() : getComparisonSummaryText();
  }, [mode, getAnalysisSummaryText, getComparisonSummaryText]);

  const handleSaveSummary = useCallback(() => {
    const fullText = getSummaryText();
    if (!fullText) return;
    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `contract-clarity-pro-${mode.toLowerCase()}-summary.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [getSummaryText, mode]);
  
  const handleCopySummary = useCallback(async () => {
    const fullText = getSummaryText();
    if (!fullText || copySuccess) return;
    try {
        await navigator.clipboard.writeText(fullText);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2500);
    } catch (err) {
        setError("Could not copy the summary to clipboard.");
    }
  }, [getSummaryText, copySuccess]);

  const handleSaveAsPdf = useCallback(async () => {
    const summaryElement = document.getElementById('summary-content-export');
    if (!summaryElement) {
        setError("Could not find the summary content to export.");
        return;
    }
    try {
        const { jsPDF } = jspdf;
        const canvas = await html2canvas(summaryElement, {
            backgroundColor: theme.name === 'Paper Light' ? '#f3f4f6' : '#111827',
            scale: 2,
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;
        let heightLeft = imgHeight, position = 0;
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdf.internal.pageSize.getHeight();
        while (heightLeft > 0) {
            position = -heightLeft;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdf.internal.pageSize.getHeight();
        }
        pdf.save(`contract-clarity-pro-${mode.toLowerCase()}-summary.pdf`);
    } catch (err) {
        setError("An unexpected error occurred while generating the PDF.");
    }
  }, [theme, mode]);

  const handleStartOver = useCallback(() => {
    setContractText('');
    setOriginalContractText('');
    setRevisedContractText('');
    resetCommonState();
    setAnalysisPersona('Formal Paralegal');
  }, []);

  const handleCardClick = (index: number) => setActiveIndex(index);
  const handleToggleQuoteVisibility = (index: number) => setQuoteVisibleIndex(prev => (prev === index ? null : index));
  
  const handleQuestionClick = useCallback(async (question: string, clause: AnalysisClause) => {
    if (!apiKey) return;
    setCurrentQuestion(question);
    setIsAnswering(true);
    setIsModalOpen(true);
    setAnswerError(null);
    setCurrentAnswer(null);
    try {
      const result = await answerQuestion(question, contractText, clause.originalText, apiKey);
      setCurrentAnswer(result);
    } catch (err) {
      setAnswerError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsAnswering(false);
    }
  }, [apiKey, contractText]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
        setCurrentQuestion(null);
        setCurrentAnswer(null);
        setAnswerError(null);
    }, 300);
  };

  const hasResults = analysisResult || comparisonResult;
  const canSubmit = mode === 'Analyze' ? !!contractText.trim() : (!!originalContractText.trim() && !!revisedContractText.trim());

  if (showSplash) return <SplashScreen onGetStarted={() => setShowSplash(false)} />;
  if (!apiKey) return <ApiKeySetup onApiKeySubmit={handleApiKeySubmit} theme={theme} />;

  return (
    <>
      <div className={`min-h-screen p-4 sm:p-6 md:p-8 flex flex-col ${theme.main.bg} ${theme.main.text} ${theme.font}`}>
        <main className="max-w-7xl mx-auto w-full flex-grow">
          <header className="text-center mb-8 relative">
            <div className="absolute top-0 right-0 flex items-center gap-2">
              <ThemeSwitcher currentTheme={theme.name} onThemeChange={handleThemeChange} themeClasses={theme} />
              <button onClick={() => setIsHelpModalOpen(true)} className={`p-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 ${theme.main.textSecondary} hover:text-white hover:bg-white/10`} aria-label="Open help guide">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.546-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </button>
            </div>
            <div className="flex justify-center items-center gap-4 mb-2">
              <Logo variant="icon" className="w-12 h-12" />
              <h1 className={`text-4xl sm:text-5xl font-bold tracking-tight ${theme.main.text}`}>Contract Clarity Pro</h1>
            </div>
            <div className='flex items-center justify-center gap-4'>
              <p className={`text-lg ${theme.main.textSecondary}`}>Your AI-powered legal assistant.</p>
              <button onClick={handleResetApiKey} className={`text-sm hover:underline focus:outline-none ${theme.main.accent} ${theme.main.accentHover}`}>Reset API Key</button>
            </div>
          </header>

          <div className="flex justify-center mb-6">
            <div className={`flex p-1 rounded-lg ${theme.input.bg} border ${theme.input.border}`}>
              {(['Analyze', 'Compare'] as AppMode[]).map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-6 py-2 text-sm font-semibold rounded-md transition-colors ${mode === m ? `${theme.button.primary}` : `${theme.main.textSecondary} hover:bg-white/5`}`}
                >
                  {m === 'Analyze' ? 'Analyze Document' : 'Compare Documents'}
                </button>
              ))}
            </div>
          </div>
          
          <div className={`${theme.card.bg} p-6 rounded-xl shadow-lg border ${theme.card.border}`}>
            {mode === 'Analyze' ? (
                <DocumentInput
                    title={hasResults ? 'Original Document' : 'Your Document'}
                    value={contractText}
                    onTextChange={setContractText}
                    isReadOnly={!!hasResults}
                    isLoading={isLoading}
                    theme={theme}
                />
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                 <DocumentInput
                    title="Original Document"
                    value={originalContractText}
                    onTextChange={setOriginalContractText}
                    isReadOnly={!!hasResults}
                    isLoading={isLoading}
                    theme={theme}
                />
                 <DocumentInput
                    title="Revised Document"
                    value={revisedContractText}
                    onTextChange={setRevisedContractText}
                    isReadOnly={!!hasResults}
                    isLoading={isLoading}
                    theme={theme}
                />
              </div>
            )}
            
            <div className="mt-6 flex justify-between items-end flex-wrap gap-4">
              <div>
                <label htmlFor="persona-select" className={`block text-sm font-medium ${theme.main.textSecondary} mb-1`}>Analysis Tone</label>
                <select id="persona-select" value={analysisPersona} onChange={(e) => setAnalysisPersona(e.target.value as AnalysisPersona)} disabled={isLoading} className={`border rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-3 shadow-sm transition-colors disabled:opacity-50 ${theme.input.bg} ${theme.input.border} ${theme.main.text}`}>
                  <option>Formal Paralegal</option><option>Casual Friend</option><option>Sassy & Skeptical</option>
                </select>
              </div>
              <div className="flex items-center gap-4">
                {hasResults ? (
                  <>
                    <button onClick={handleStartOver} className={`font-bold py-3 px-6 rounded-lg transition-colors ${theme.button.secondary}`}>Start Over</button>
                    <button onClick={mode === 'Analyze' ? handleAnalyzeClick : handleCompareClick} disabled={isLoading} className={`flex items-center justify-center font-bold py-3 px-6 rounded-lg transition-colors disabled:cursor-not-allowed ${theme.button.primary}`}>
                      {isLoading ? <><LoadingSpinner theme={theme}/>Re-analyzing...</> : 'Re-analyze'}
                    </button>
                  </>
                ) : (
                  <button onClick={mode === 'Analyze' ? handleAnalyzeClick : handleCompareClick} disabled={isLoading || !canSubmit} className={`flex items-center justify-center font-bold py-3 px-8 rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${theme.button.primary}`}>
                    {isLoading ? <><LoadingSpinner theme={theme}/>{mode === 'Analyze' ? 'Analyzing...' : 'Comparing...'}</> : (mode === 'Analyze' ? 'Analyze Document' : 'Compare Documents')}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10">
            {error && <ErrorDisplay message={error} theme={theme} />}
            <div id="summary-content-export" className="space-y-6">
              {analysisResult && mode === 'Analyze' && (
                <>
                  <div className="flex justify-between items-center flex-wrap gap-4">
                      <h2 className={`text-3xl font-bold ${theme.main.text}`}>Analysis Summary</h2>
                      <div className="flex items-center gap-3 flex-wrap">
                          <button onClick={handleCopySummary} className={`flex items-center font-bold py-2 px-5 rounded-lg transition-all ${copySuccess ? 'bg-green-600' : theme.button.tertiary}`} disabled={copySuccess}>{copySuccess ? 'Copied!' : 'Copy Summary'}</button>
                          <button onClick={handleSaveSummary} className={`font-bold py-2 px-6 rounded-lg transition-colors ${theme.button.secondary}`}>Save as .txt</button>
                          <button onClick={handleSaveAsPdf} className="bg-violet-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-violet-500">Save as PDF</button>
                      </div>
                  </div>
                  {analysisResult.map((clause, index) => <AnalysisCard key={index} clause={clause} index={index} isActive={activeIndex === index} isQuoteVisible={quoteVisibleIndex === index} onCardClick={handleCardClick} onViewSourceClick={handleToggleQuoteVisibility} onQuestionClick={handleQuestionClick} theme={theme}/>)}
                </>
              )}
              {comparisonResult && mode === 'Compare' && (
                 <>
                  <div className="flex justify-between items-center flex-wrap gap-4">
                      <h2 className={`text-3xl font-bold ${theme.main.text}`}>Comparison Summary</h2>
                      <div className="flex items-center gap-3 flex-wrap">
                          <button onClick={handleCopySummary} className={`flex items-center font-bold py-2 px-5 rounded-lg transition-all ${copySuccess ? 'bg-green-600' : theme.button.tertiary}`} disabled={copySuccess}>{copySuccess ? 'Copied!' : 'Copy Summary'}</button>
                          <button onClick={handleSaveSummary} className={`font-bold py-2 px-6 rounded-lg transition-colors ${theme.button.secondary}`}>Save as .txt</button>
                          <button onClick={handleSaveAsPdf} className="bg-violet-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-violet-500">Save as PDF</button>
                      </div>
                  </div>
                  {comparisonResult.map((change, index) => <ComparisonCard key={index} change={change} theme={theme}/>)}
                </>
              )}
            </div>
            {!isLoading && !hasResults && !error && (
              <div className={`text-center p-10 rounded-xl border-2 border-dashed ${theme.main.textTertiary} ${theme.card.bg} ${theme.card.border}`}>
                <p className="text-xl">{mode === 'Analyze' ? 'Analysis will appear here.' : 'Comparison will appear here.'}</p>
                <p>{mode === 'Analyze' ? 'Click "Analyze Document" to get started.' : 'Provide two documents and click "Compare Documents".'}</p>
              </div>
            )}
          </div>
        </main>
        <footer className={`max-w-7xl mx-auto w-full mt-10 pt-6 border-t ${theme.main.border}`}>
            <Footer theme={theme} />
        </footer>
      </div>
      <AnswerModal isOpen={isModalOpen} onClose={handleCloseModal} question={currentQuestion} answer={currentAnswer} isLoading={isAnswering} error={answerError} theme={theme}/>
      <HelpModal isOpen={isHelpModalOpen} onClose={() => setIsHelpModalOpen(false)} theme={theme}/>
    </>
  );
};

export default App;
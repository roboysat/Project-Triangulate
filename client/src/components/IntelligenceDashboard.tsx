import { useState } from "react";
import DashboardHeader from './DashboardHeader';
import SearchInterface from './SearchInterface';
import AnalysisProgress from './AnalysisProgress';
import ResultsDashboard from './ResultsDashboard';
import NetworkVisualization from './NetworkVisualization';

type DashboardState = 'search' | 'analyzing' | 'results';

export default function IntelligenceDashboard() {
  const [currentState, setCurrentState] = useState<DashboardState>('search');
  const [showNetworkModal, setShowNetworkModal] = useState(false);

  const handleAnalyze = () => {
    console.log('Starting intelligence analysis...');
    setCurrentState('analyzing');
  };

  const handleAnalysisComplete = () => {
    console.log('Analysis completed, showing results');
    setCurrentState('results');
  };

  const handleShowNetwork = () => {
    console.log('Opening network visualization');
    setShowNetworkModal(true);
  };

  const handleCloseNetwork = () => {
    console.log('Closing network visualization');
    setShowNetworkModal(false);
  };

  const renderMainContent = () => {
    switch (currentState) {
      case 'search':
        return (
          <SearchInterface 
            onAnalyze={handleAnalyze} 
            isAnalyzing={false}
          />
        );
      case 'analyzing':
        return <AnalysisProgress onComplete={handleAnalysisComplete} />;
      case 'results':
        return <ResultsDashboard onShowNetwork={handleShowNetwork} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="transition-all duration-500 ease-in-out">
        {renderMainContent()}
      </main>
      
      <NetworkVisualization 
        isOpen={showNetworkModal} 
        onClose={handleCloseNetwork} 
      />
      
      {/* Debug Panel - Remove in production */}
      <div className="fixed bottom-4 right-4 bg-card border border-card-border rounded-lg p-4 text-sm space-y-2">
        <p className="font-medium text-foreground">Debug Panel</p>
        <p className="text-muted-foreground">Current State: <span className="text-primary font-mono">{currentState}</span></p>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentState('search')} 
            className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded hover-elevate"
            data-testid="debug-search"
          >
            Search
          </button>
          <button 
            onClick={() => setCurrentState('analyzing')} 
            className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded hover-elevate"
            data-testid="debug-analyzing"
          >
            Analysis
          </button>
          <button 
            onClick={() => setCurrentState('results')} 
            className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded hover-elevate"
            data-testid="debug-results"
          >
            Results
          </button>
        </div>
      </div>
    </div>
  );
}
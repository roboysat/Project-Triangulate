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
      
    </div>
  );
}
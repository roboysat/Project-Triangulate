import AnalysisProgress from '../AnalysisProgress';

export default function AnalysisProgressExample() {
  const handleComplete = () => {
    console.log('Analysis completed');
  };
  
  return (
    <div className="min-h-screen bg-background">
      <AnalysisProgress onComplete={handleComplete} />
    </div>
  );
}
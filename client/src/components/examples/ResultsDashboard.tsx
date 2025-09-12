import ResultsDashboard from '../ResultsDashboard';

export default function ResultsDashboardExample() {
  const handleShowNetwork = () => {
    console.log('Show network visualization');
  };
  
  return (
    <div className="bg-background min-h-screen">
      <ResultsDashboard onShowNetwork={handleShowNetwork} />
    </div>
  );
}
import IntelligencePanel from '../IntelligencePanel';

export default function IntelligencePanelExample() {
  const handleShowNetwork = () => {
    console.log('Show network visualization');
  };
  
  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="max-w-sm">
        <IntelligencePanel onShowNetwork={handleShowNetwork} />
      </div>
    </div>
  );
}
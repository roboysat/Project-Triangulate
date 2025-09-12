import ChannelProfile from './ChannelProfile';
import PostAnalysis from './PostAnalysis';
import IntelligencePanel from './IntelligencePanel';

interface ResultsDashboardProps {
  onShowNetwork: () => void;
}

export default function ResultsDashboard({ onShowNetwork }: ResultsDashboardProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Intelligence Analysis Complete</h2>
        <p className="text-muted-foreground">Comprehensive threat assessment and entity extraction results</p>
      </div>
      
      <div className="grid grid-cols-12 gap-6 min-h-[700px]">
        {/* Left Column - Channel Profile */}
        <div className="col-span-12 lg:col-span-3">
          <ChannelProfile />
        </div>
        
        {/* Center Column - Post Analysis */}
        <div className="col-span-12 lg:col-span-6">
          <PostAnalysis />
        </div>
        
        {/* Right Column - Intelligence Panel */}
        <div className="col-span-12 lg:col-span-3">
          <IntelligencePanel onShowNetwork={onShowNetwork} />
        </div>
      </div>
    </div>
  );
}
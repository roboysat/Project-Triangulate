import { useState } from "react";
import { Button } from "@/components/ui/button";
import NetworkVisualization from '../NetworkVisualization';

export default function NetworkVisualizationExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="p-4 bg-background min-h-screen">
      <Button onClick={() => setIsOpen(true)}>
        Show Network Visualization
      </Button>
      <NetworkVisualization isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
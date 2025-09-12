import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Activity, Database, Shield, Zap } from "lucide-react";

interface AnalysisProgressProps {
  onComplete: () => void;
}

const stages = [
  { icon: Activity, label: "Initializing connection...", duration: 500 },
  { icon: Database, label: "Scanning channel metadata...", duration: 800 },
  { icon: Shield, label: "Analyzing message patterns...", duration: 1000 },
  { icon: Zap, label: "Cross-referencing NIDAAN database...", duration: 700 }
];

export default function AnalysisProgress({ onComplete }: AnalysisProgressProps) {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    let stageIndex = 0;
    
    const interval = setInterval(() => {
      if (stageIndex < stages.length) {
        currentProgress += (100 / stages.length) / (stages[stageIndex].duration / 100);
        setProgress(Math.min(currentProgress, (stageIndex + 1) * (100 / stages.length)));
        
        if (currentProgress >= (stageIndex + 1) * (100 / stages.length)) {
          stageIndex++;
          setCurrentStage(stageIndex);
        }
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 300);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  const CurrentIcon = currentStage < stages.length ? stages[currentStage].icon : Activity;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <CurrentIcon className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <h3 className="text-xl font-semibold text-foreground mb-2">Intelligence Analysis in Progress</h3>
          <p className="text-muted-foreground">
            {currentStage < stages.length ? stages[currentStage].label : "Finalizing analysis..."}
          </p>
        </div>
        
        <div className="space-y-2">
          <Progress value={progress} className="h-2" data-testid="progress-analysis" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
        
        <div className="text-center text-xs text-muted-foreground">
          <p>Processing secure channels • Stage {Math.min(currentStage + 1, stages.length)} of {stages.length}</p>
        </div>
      </div>
    </div>
  );
}
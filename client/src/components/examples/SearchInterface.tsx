import { useState } from "react";
import SearchInterface from '../SearchInterface';

export default function SearchInterfaceExample() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 3000);
  };
  
  return (
    <div className="min-h-screen bg-background">
      <SearchInterface onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
    </div>
  );
}
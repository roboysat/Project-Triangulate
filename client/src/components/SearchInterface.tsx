import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Globe } from "lucide-react";

interface SearchInterfaceProps {
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export default function SearchInterface({ onAnalyze, isAnalyzing }: SearchInterfaceProps) {
  const [searchValue, setSearchValue] = useState("https://t.me/demo_drug_channel_xyz");

  const handleAnalyze = () => {
    console.log('Analysis triggered for:', searchValue);
    onAnalyze();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-8">
      <div className="text-center mb-8">
        <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="text-3xl font-semibold text-foreground mb-2">Intelligence Analysis</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Enter a communication channel or platform URL to begin deep intelligence analysis and threat assessment
        </p>
      </div>
      
      <div className="w-full max-w-2xl space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="url"
            placeholder="Enter Telegram channel, Discord server, or social media URL..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-12 h-14 text-lg bg-card border-card-border"
            data-testid="input-search-url"
          />
        </div>
        
        <Button 
          onClick={handleAnalyze}
          disabled={isAnalyzing || !searchValue.trim()}
          className="w-full h-14 text-lg font-medium"
          data-testid="button-analyze"
        >
          {isAnalyzing ? "Analyzing..." : "Begin Analysis"}
        </Button>
        
        <div className="text-center text-sm text-muted-foreground">
          <p>Classification: <span className="text-critical font-medium">RESTRICTED</span> • All analysis logged and monitored</p>
        </div>
      </div>
    </div>
  );
}
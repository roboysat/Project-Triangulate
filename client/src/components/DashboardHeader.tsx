import { Shield, Users, Activity } from "lucide-react";
import ncbLogo from "@assets/generated_images/NCB_official_logo_5bd3ecfd.png";

export default function DashboardHeader() {
  return (
    <header className="bg-card border-b border-card-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img 
            src={ncbLogo} 
            alt="NCB Logo" 
            className="w-12 h-12 rounded-md"
            data-testid="img-ncb-logo"
          />
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Project Triangulate</h1>
            <p className="text-sm text-muted-foreground">Narcotics Control Bureau - Intelligence Analysis Platform</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-sm">
            <Shield className="w-4 h-4 text-success" />
            <span className="text-muted-foreground">SECURE</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">47 Analysts Online</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Activity className="w-4 h-4 text-success" />
            <span className="text-success">OPERATIONAL</span>
          </div>
        </div>
      </div>
    </header>
  );
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Phone, Wallet, User, Network } from "lucide-react";

interface IntelligencePanelProps {
  onShowNetwork: () => void;
}

const extractedEntities = [
  {
    type: "phone",
    icon: Phone,
    label: "Phone Number",
    value: "+91 98XXXXXX01",
    status: "verified"
  },
  {
    type: "wallet",
    icon: Wallet,
    label: "Crypto Wallet (BTC)",
    value: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    status: "monitored"
  }
];

const nidaanAlert = {
  entity: "+91 98XXXXXX01",
  name: "Rakesh Sharma",
  alias: "Raka",
  priorOffenses: 3,
  offenseTypes: ["Possession", "Trafficking"],
  status: "High-Priority Target"
};

export default function IntelligencePanel({ onShowNetwork }: IntelligencePanelProps) {
  return (
    <div className="space-y-6">
      {/* Extracted Entities */}
      <Card className="border-card-border">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" />
            Extracted Entities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {extractedEntities.map((entity, index) => {
            const IconComponent = entity.icon;
            return (
              <div key={index} className="p-3 rounded-lg bg-muted/50 border border-card-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm text-foreground">{entity.label}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {entity.status}
                  </Badge>
                </div>
                <p className="text-xs font-mono text-foreground bg-background p-2 rounded border" data-testid={`entity-${entity.type}`}>
                  {entity.value}
                </p>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* NIDAAN Database Alert */}
      <Card className="border-critical bg-critical/5">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-critical">
            <AlertTriangle className="w-5 h-5" />
            NIDAAN Database Alert
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-4">
            <AlertTriangle className="w-12 h-12 text-critical mx-auto mb-3" />
            <h3 className="text-lg font-bold text-critical mb-1" data-testid="text-critical-match">
              CRITICAL MATCH FOUND
            </h3>
          </div>
          
          <div className="space-y-3 bg-background p-4 rounded-lg border border-critical/20">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Entity:</span>
                <p className="font-mono font-medium text-foreground" data-testid="text-entity-match">
                  {nidaanAlert.entity}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Subject Name:</span>
                <p className="font-medium text-foreground" data-testid="text-subject-name">
                  {nidaanAlert.name}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Alias:</span>
                <p className="font-medium text-foreground">'{nidaanAlert.alias}'</p>
              </div>
              <div>
                <span className="text-muted-foreground">Prior Offenses:</span>
                <p className="font-medium text-critical" data-testid="text-prior-offenses">
                  {nidaanAlert.priorOffenses}
                </p>
              </div>
            </div>
            
            <div>
              <span className="text-muted-foreground text-sm">Offense Types:</span>
              <div className="flex gap-2 mt-1">
                {nidaanAlert.offenseTypes.map((offense, index) => (
                  <Badge key={index} variant="destructive" className="text-xs">
                    {offense}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="pt-2 border-t border-card-border">
              <span className="text-muted-foreground text-sm">Status:</span>
              <p className="font-semibold text-critical" data-testid="text-priority-status">
                {nidaanAlert.status}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Network Visualization Button */}
      <Button 
        onClick={onShowNetwork}
        className="w-full h-12 text-base font-medium"
        data-testid="button-visualize-network"
      >
        <Network className="w-5 h-5 mr-2" />
        Visualize Network
      </Button>
    </div>
  );
}
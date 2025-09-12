import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Activity, MessageSquare, Zap } from "lucide-react";

const demoMessages = [
  {
    id: 1,
    timestamp: "14:23",
    user: "@synth_king",
    message: "Fresh stock of MDMA available. DM for price. Quality guaranteed 🔥",
    highlights: ["MDMA"],
    risk: "high"
  },
  {
    id: 2,
    timestamp: "14:45",
    user: "@buyer_92",
    message: "Payment via BTC wallet: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa - confirm receipt",
    highlights: ["1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa"],
    risk: "medium"
  },
  {
    id: 3,
    timestamp: "15:12",
    user: "@mira_road_connect",
    message: "Delivery available in Andheri, Bandra, Juhu areas. Contact +91 98XXXXXX01",
    highlights: ["+91 98XXXXXX01"],
    risk: "high"
  },
  {
    id: 4,
    timestamp: "15:34",
    user: "@user_hidden",
    message: "Anyone tried the new batch? Looking for reviews before ordering.",
    highlights: [],
    risk: "low"
  },
  {
    id: 5,
    timestamp: "16:02",
    user: "@synth_king",
    message: "Meeting spot changed to Phoenix Mall parking level 2. Same time.",
    highlights: ["Phoenix Mall"],
    risk: "medium"
  }
];

function highlightText(text: string, highlights: string[]) {
  if (highlights.length === 0) return text;
  
  let highlightedText = text;
  highlights.forEach(highlight => {
    // Escape special regex characters
    const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedHighlight})`, 'gi');
    highlightedText = highlightedText.replace(regex, '<mark class="bg-warning/30 text-warning font-medium px-1 rounded">$1</mark>');
  });
  
  return highlightedText;
}

export default function PostAnalysis() {
  return (
    <Card className="h-full border-card-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          Real-Time Post Monitoring
          <Badge variant="outline" className="ml-auto">
            <Zap className="w-3 h-3 mr-1" />
            LIVE
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px] px-6">
          <div className="space-y-4">
            {demoMessages.map((msg) => (
              <div 
                key={msg.id} 
                className={`p-4 rounded-lg border-l-4 ${
                  msg.risk === 'high' ? 'border-l-critical bg-critical/5' :
                  msg.risk === 'medium' ? 'border-l-warning bg-warning/5' :
                  'border-l-muted bg-muted/30'
                }`}
                data-testid={`message-${msg.id}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-sm text-foreground">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                  </div>
                  <Badge 
                    variant={msg.risk === 'high' ? 'destructive' : msg.risk === 'medium' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {msg.risk.toUpperCase()} RISK
                  </Badge>
                </div>
                <p 
                  className="text-sm text-foreground"
                  dangerouslySetInnerHTML={{ __html: highlightText(msg.message, msg.highlights) }}
                />
                {msg.highlights.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {msg.highlights.map((highlight, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
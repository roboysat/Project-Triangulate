import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Users, Shield, AlertTriangle } from "lucide-react";
import adminAvatar1 from "@assets/generated_images/Admin_avatar_placeholder_d8d8aae3.png";
import adminAvatar2 from "@assets/generated_images/Second_admin_avatar_05576e57.png";

const channelData = {
  name: "Mumbai MDMA Express",
  platform: "Telegram",
  subscribers: 1482,
  dateCreated: "2024-07-11",
  admins: [
    { username: "@synth_king", avatar: adminAvatar1, status: "Active", lastSeen: "2 hours ago" },
    { username: "@mira_road_connect", avatar: adminAvatar2, status: "Active", lastSeen: "15 minutes ago" },
  ]
};

export default function ChannelProfile() {
  return (
    <Card className="h-full border-card-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Channel Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Channel Name</span>
            <span className="font-medium text-foreground" data-testid="text-channel-name">
              {channelData.name}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Platform</span>
            <Badge variant="secondary" data-testid="badge-platform">{channelData.platform}</Badge>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Users className="w-4 h-4" />
              Subscribers
            </span>
            <span className="font-medium text-foreground" data-testid="text-subscribers">
              {channelData.subscribers.toLocaleString()}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Created
            </span>
            <span className="font-medium text-foreground" data-testid="text-date-created">
              {channelData.dateCreated}
            </span>
          </div>
        </div>
        
        <div className="border-t border-card-border pt-4">
          <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Channel Administrators
          </h4>
          <div className="space-y-3">
            {channelData.admins.map((admin, index) => (
              <div key={admin.username} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={admin.avatar} alt={admin.username} />
                    <AvatarFallback>{admin.username.slice(1, 3).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground text-sm" data-testid={`text-admin-username-${index}`}>
                      {admin.username}
                    </p>
                    <p className="text-xs text-muted-foreground">Last seen: {admin.lastSeen}</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {admin.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
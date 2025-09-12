import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Maximize2, Minimize2 } from "lucide-react";

interface NetworkVisualizationProps {
  isOpen: boolean;
  onClose: () => void;
}

const nodes = [
  { id: 'channel', x: 400, y: 300, label: 'Mumbai MDMA Express', type: 'channel', color: '#3b82f6' },
  { id: 'admin1', x: 200, y: 150, label: '@synth_king', type: 'admin', color: '#6366f1' },
  { id: 'admin2', x: 600, y: 150, label: '@mira_road_connect', type: 'admin', color: '#6366f1' },
  { id: 'phone', x: 600, y: 450, label: '+91 98XXXXXX01', type: 'phone', color: '#f59e0b' },
  { id: 'suspect', x: 800, y: 450, label: 'Rakesh Sharma', type: 'suspect', color: '#ef4444' },
];

const connections = [
  { from: 'admin1', to: 'channel', strength: 'strong', color: '#3b82f6' },
  { from: 'admin2', to: 'channel', strength: 'strong', color: '#3b82f6' },
  { from: 'phone', to: 'admin2', strength: 'medium', color: '#f59e0b' },
  { from: 'phone', to: 'suspect', strength: 'critical', color: '#ef4444' },
];

export default function NetworkVisualization({ isOpen, onClose }: NetworkVisualizationProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timer = setInterval(() => {
        setAnimationStep(prev => (prev < connections.length ? prev + 1 : prev));
      }, 800);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className={`bg-card border border-card-border rounded-lg shadow-2xl ${
        isFullscreen ? 'w-full h-full' : 'w-11/12 h-5/6 max-w-6xl'
      } flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-card-border">
          <h2 className="text-xl font-semibold text-foreground">Network Analysis - Project Triangulate</h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsFullscreen(!isFullscreen)}
              data-testid="button-fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={onClose}
              data-testid="button-close-network"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Network Visualization */}
        <div className="flex-1 relative overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 1000 600">
            {/* Background Grid */}
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Connections */}
            {connections.map((conn, index) => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode || index >= animationStep) return null;

              const isCritical = conn.strength === 'critical';
              return (
                <g key={index}>
                  <line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={conn.color}
                    strokeWidth={isCritical ? 4 : 2}
                    strokeDasharray={isCritical ? "none" : "5,5"}
                    className={isCritical ? "animate-pulse" : ""}
                    opacity={0.8}
                  />
                  {isCritical && (
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="#ef4444"
                      strokeWidth="2"
                      className="animate-pulse"
                      opacity="0.6"
                    />
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {nodes.map((node, index) => (
              <g key={node.id} className="hover-elevate">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.type === 'channel' ? 30 : node.type === 'suspect' ? 25 : 20}
                  fill={node.color}
                  stroke="hsl(var(--background))"
                  strokeWidth="3"
                  className="cursor-pointer transition-all duration-200"
                  data-testid={`node-${node.id}`}
                />
                <text
                  x={node.x}
                  y={node.y + 50}
                  textAnchor="middle"
                  className="fill-foreground text-sm font-medium"
                  style={{ fontSize: '14px' }}
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 70}
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs"
                  style={{ fontSize: '12px' }}
                >
                  {node.type.toUpperCase()}
                </text>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur border border-card-border rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-3">Legend</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-muted-foreground">Communication Channel</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
                <span className="text-muted-foreground">Channel Admin</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
                <span className="text-muted-foreground">Contact Information</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-muted-foreground">Known Suspect</span>
              </div>
            </div>
          </div>

          {/* Analysis Status */}
          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur border border-card-border rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">Analysis Status</h4>
            <div className="space-y-1 text-sm">
              <p className="text-success">✓ Network topology mapped</p>
              <p className="text-success">✓ Critical connections identified</p>
              <p className="text-warning">⚠ High-priority target detected</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
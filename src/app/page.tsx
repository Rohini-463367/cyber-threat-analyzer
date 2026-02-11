"use client";

import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  TrendingUp, 
  Activity,
  Globe,
  Cpu,
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const stats = [
    { label: "Blogs Analyzed", value: "3,412", icon: ShieldCheck, color: "text-secondary", bg: "bg-secondary/10" },
    { label: "Threats Detected", value: "891", icon: Zap, color: "text-purple-400", bg: "bg-purple-400/10" },
    { label: "High Severity", value: "42", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
    { label: "Global Nodes", value: "14", icon: Activity, color: "text-blue-400", bg: "bg-blue-400/10" },
  ];

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Command Center</h1>
          <p className="text-muted-foreground">Real-time surveillance and 3D architectural intelligence mapping.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="glass-card tilt-card animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1 text-white">{stat.value}</p>
                  </div>
                  <div className={cn("p-3 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("h-6 w-6", stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass-card tilt-card overflow-hidden group">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="h-5 w-5 text-secondary" />
                Global 3D Attack Vector
              </CardTitle>
              <div className="flex gap-2">
                <div className="px-2 py-1 rounded bg-secondary/10 text-secondary text-[10px] font-bold border border-secondary/20">LIVE DATA</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-[350px] w-full bg-white/5 rounded-lg flex items-center justify-center border border-white/5 group-hover:bg-white/10 transition-colors">
                <div className="absolute inset-0 hologram-layer opacity-40" />
                
                {/* 3D Stylized Graphic */}
                <div className="relative z-10 animate-float flex flex-col items-center">
                  <div className="w-48 h-48 rounded-full border-4 border-dashed border-secondary/30 animate-[spin_20s_linear_infinite] flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-2 border-primary/40 animate-[spin_10s_linear_infinite_reverse] flex items-center justify-center">
                      <Cpu className="h-12 w-12 text-secondary neon-text" />
                    </div>
                  </div>
                  <div className="mt-8 grid grid-cols-3 gap-8">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-1 h-8 bg-gradient-to-t from-secondary to-transparent" />
                      <span className="text-[10px] font-mono text-secondary">ASIA-PAC</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-1 h-12 bg-gradient-to-t from-primary to-transparent" />
                      <span className="text-[10px] font-mono text-primary">EU-NORTH</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-1 h-6 bg-gradient-to-t from-destructive to-transparent" />
                      <span className="text-[10px] font-mono text-destructive">US-EAST</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card tilt-card border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Layers className="h-5 w-5 text-secondary" />
                Active Node Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { name: "NEURAL-01", status: "PROCESSING", icon: Cpu },
                  { name: "EDGE-SYNC", status: "SYNCING", icon: Activity },
                  { name: "VAULT-SEC", status: "ENCRYPTED", icon: ShieldCheck },
                  { name: "FIRE-WALL", status: "BLOCKING", icon: Zap },
                  { name: "LOG-AUDIT", status: "WRITING", icon: TrendingUp },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-secondary/20 transition-all">
                    <div className="p-2 bg-primary/10 rounded-lg text-secondary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-white">{item.name}</p>
                        <span className="text-[9px] text-secondary font-mono animate-pulse">{item.status}</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full mt-2">
                        <div className="bg-secondary h-full rounded-full w-2/3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
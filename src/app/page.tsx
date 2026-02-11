"use client";

import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  TrendingUp, 
  Activity 
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Blogs Analyzed", value: "1,284", icon: ShieldCheck, color: "text-secondary", bg: "bg-secondary/10" },
    { label: "Threats Detected", value: "432", icon: Zap, color: "text-purple-400", bg: "bg-purple-400/10" },
    { label: "High Severity", value: "28", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
    { label: "Active Nodes", value: "8", icon: Activity, color: "text-blue-400", bg: "bg-blue-400/10" },
  ];

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Command Center</h1>
          <p className="text-muted-foreground">Real-time surveillance and cybersecurity intelligence aggregation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="glass-card animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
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
          <Card className="lg:col-span-2 glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-secondary" />
                Regional Intelligence Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full bg-white/5 rounded-lg flex items-center justify-center border border-white/5">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-pulse" />
                  <p className="text-muted-foreground text-sm">Telemetry streaming initiated...</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-secondary" />
                Live Node Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-start gap-3 border-l-2 border-primary/30 pl-4 py-1">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">Analysis Node {item} active</p>
                      <p className="text-xs text-muted-foreground">Synthesizing feed data from RSS Endpoint...</p>
                      <p className="text-[10px] text-secondary/60 mt-1 uppercase font-mono">2 mins ago</p>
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

import { cn } from "@/lib/utils";

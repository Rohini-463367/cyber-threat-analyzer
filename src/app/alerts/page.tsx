"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, ShieldAlert, Trash2, Plus, Zap } from "lucide-react";
import { setAlertsForKeywords } from "@/ai/flows/set-alerts-for-keywords";
import { useToast } from "@/hooks/use-toast";

export default function AlertsPage() {
  const { toast } = useToast();
  const [keyword, setKeyword] = useState("");
  const [frequency, setFrequency] = useState<any>("realtime");
  const [alerts, setAlerts] = useState<string[]>(["ransomware", "cve-2024", "apt28"]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddKeyword = () => {
    if (keyword && !alerts.includes(keyword)) {
      setAlerts([...alerts, keyword.toLowerCase()]);
      setKeyword("");
    }
  };

  const handleSaveAlerts = async () => {
    setIsSubmitting(true);
    try {
      const res = await setAlertsForKeywords({
        keywords: alerts,
        userEmail: "analyst@cyber-defense.node",
        alertFrequency: frequency
      });
      if (res.success) {
        toast({ title: "Monitors Active", description: res.message });
      }
    } catch (error) {
      toast({ title: "Configuration Error", description: "Failed to sync alert parameters.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Intelligent Monitors</h1>
          <p className="text-muted-foreground">Configure high-priority alerts and real-time surveillance triggers.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-5 w-5 text-secondary" />
                Configure Watchlist
              </CardTitle>
              <CardDescription>System will trigger a critical alert when these keywords are detected in the feed.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-2">
                <Input 
                  placeholder="Enter keyword or entity..." 
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddKeyword()}
                  className="bg-white/5 border-white/10"
                />
                <Button variant="secondary" onClick={handleAddKeyword}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 py-4 border-y border-white/5 min-h-[100px]">
                {alerts.map((item) => (
                  <Badge 
                    key={item} 
                    variant="secondary" 
                    className="pl-3 pr-1 py-1 flex items-center gap-2 bg-primary/20 text-secondary border-primary/20 group"
                  >
                    {item}
                    <button 
                      onClick={() => setAlerts(alerts.filter(a => a !== item))}
                      className="p-1 rounded-full hover:bg-white/10 opacity-50 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Frequency Threshold</label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-white/10">
                    <SelectItem value="realtime">Real-time (Instant)</SelectItem>
                    <SelectItem value="daily">Daily Summary</SelectItem>
                    <SelectItem value="weekly">Weekly Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold"
                onClick={handleSaveAlerts}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Syncing Logic..." : "Activate Monitors"}
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-white">
                <ShieldAlert className="h-5 w-5 text-destructive" />
                Recent Security Triggers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { tag: "APT28", time: "14 mins ago", msg: "Match detected in CyberScoop Feed" },
                  { tag: "LockBit", time: "1 hour ago", msg: "High severity ransomware keyword detected" },
                  { tag: "CVE-2024-3400", time: "3 hours ago", msg: "Multiple feed mentions detected" },
                ].map((alert, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="mt-1 p-2 rounded-lg bg-destructive/10 text-destructive">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">Trigger: {alert.tag}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{alert.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{alert.msg}</p>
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

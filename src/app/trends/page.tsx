"use client";

import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  Database,
  PlusCircle,
  Loader2,
  ShieldAlert,
  Zap,
  Terminal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, serverTimestamp, orderBy, limit } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { format, subDays } from "date-fns";

const COLORS = ['#7DF9FF', '#6A43A8', '#FF4D4D', '#FFBB28', '#00C49F'];

export default function TrendsPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const threatsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "threats"), orderBy("timestamp", "desc"), limit(100));
  }, [firestore]);

  const { data: threatData, isLoading } = useCollection(threatsQuery);

  const simulateIntelligenceCycle = async () => {
    if (!firestore || !user) {
      toast({ title: "Auth Required", description: "Initialize user session to seed personal logs.", variant: "destructive" });
      return;
    }
    
    const categories = ['Ransomware', 'Phishing', 'Malware', 'DDoS', 'Data Breach'];
    const levels = ['Low', 'Medium', 'High'];
    const sources = ['CyberScoop', 'DarkReading', 'KrebsOnSecurity', 'ThreatPost'];
    
    // 1. Inject Threat Trend Data
    for(let i=0; i<3; i++) {
      const cat = categories[Math.floor(Math.random() * categories.length)];
      const lvl = levels[Math.floor(Math.random() * levels.length)];
      addDocumentNonBlocking(collection(firestore, "threats"), {
        category: cat,
        riskLevel: lvl,
        timestamp: serverTimestamp(),
        keyword: `Zero-Day ${Math.floor(Math.random() * 9999)}`
      });
    }

    // 2. Inject Activity Log for current user
    addDocumentNonBlocking(collection(firestore, "users", user.uid, "activityLogs"), {
      userId: user.uid,
      userEmail: user.email || "analyst_beta",
      action: "Bulk Telemetry Injection Sync Initiated",
      role: "Admin",
      timestamp: serverTimestamp(),
      status: "SUCCESS"
    });

    // 3. Inject Article Simulation
    addDocumentNonBlocking(collection(firestore, "articles"), {
      title: `Critical Alert: ${categories[Math.floor(Math.random() * 5)]} Campaign Detected`,
      content: "Intelligence suggests a coordinated effort by state-sponsored actors targeting regional infrastructure.",
      source: sources[Math.floor(Math.random() * sources.length)],
      publishedDate: new Date().toISOString(),
      url: "https://example.cyber.node",
      severity: "High"
    });
    
    toast({ title: "Intelligence Cycle Seeded", description: "Threats, Logs, and Articles have been synchronized." });
  };

  // Aggregation logic
  const categoryStats = (threatData || []).reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const riskStats = (threatData || []).reduce((acc, curr) => {
    acc[curr.riskLevel] = (acc[curr.riskLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const timeSeriesData = (threatData || []).reduce((acc, curr) => {
    if (!curr.timestamp) return acc;
    const date = format(curr.timestamp.toDate(), "MMM dd");
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(categoryStats).map(([name, value]) => ({ name, value }));
  const pieData = Object.entries(riskStats).map(([name, value]) => ({ name, value }));
  const lineData = Object.entries(timeSeriesData).reverse().map(([name, count]) => ({ name, count }));

  const highRiskCount = (threatData || []).filter(t => t.riskLevel === 'High').length;
  const trendingCategory = barData.length > 0 ? barData.sort((a, b) => b.value - a.value)[0].name : "N/A";

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Threat Analytics</h1>
            <p className="text-muted-foreground">3D interactive visualization of telemetry clusters and risk distributions.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 neon-border" onClick={simulateIntelligenceCycle}>
              <PlusCircle className="h-4 w-4 mr-2 text-secondary" /> Seed All Telemetry
            </Button>
            <Button variant="secondary" size="sm">
              <Zap className="h-4 w-4 mr-2" /> Live Stream
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <Loader2 className="h-12 w-12 text-secondary animate-spin" />
            <p className="text-sm font-mono text-muted-foreground animate-pulse">SYNCHRONIZING REPOSITORY...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard title="Observations" value={threatData?.length.toString() || "0"} subtitle="Global system volume" icon={Activity} />
              <StatCard title="High Risk" value={highRiskCount.toString()} subtitle="Requires immediate audit" icon={ShieldAlert} className="border-destructive/30" />
              <StatCard title="Main Vector" value={trendingCategory} subtitle="Most prevalent type" icon={TrendingUp} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="glass-card tilt-card">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-secondary">
                    <Terminal className="h-4 w-4" />
                    Detection Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  {lineData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1A232E', border: '1px solid #333', borderRadius: '12px', fontSize: '12px' }}
                          itemStyle={{ color: '#7DF9FF' }}
                        />
                        <Line type="monotone" dataKey="count" stroke="#7DF9FF" strokeWidth={3} dot={{ fill: '#7DF9FF', r: 4 }} activeDot={{ r: 6, stroke: '#1A232E', strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : <EmptyState />}
                </CardContent>
              </Card>

              <Card className="glass-card tilt-card">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-secondary">
                    <Database className="h-4 w-4" />
                    Vector Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  {barData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip 
                          cursor={{ fill: '#ffffff05' }}
                          contentStyle={{ backgroundColor: '#1A232E', border: '1px solid #333', borderRadius: '12px', fontSize: '12px' }}
                        />
                        <Bar dataKey="value" fill="#6A43A8" radius={[4, 4, 0, 0]} barSize={40}>
                          {barData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : <EmptyState />}
                </CardContent>
              </Card>

              <Card className="glass-card tilt-card lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-secondary">
                    <ShieldAlert className="h-4 w-4" />
                    Risk Level Cluster
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center">
                  {pieData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={100}
                          paddingAngle={10}
                          dataKey="value"
                          stroke="none"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1A232E', border: '1px solid #333', borderRadius: '12px', fontSize: '12px' }}
                        />
                        <Legend verticalAlign="middle" align="right" layout="vertical" />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : <EmptyState />}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
      <AlertTriangle className="h-8 w-8 mb-2 opacity-20" />
      <p className="text-sm font-medium">No Live Data Clusters Detected</p>
      <p className="text-[10px] uppercase font-bold mt-1">Initialize seeding to populate visualization</p>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, className }: any) {
  return (
    <Card className={`glass-card tilt-card ${className}`}>
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/20 text-secondary border border-primary/20 animate-pulse-neon">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
            <p className="text-2xl font-bold text-white mt-0.5">{value}</p>
            <p className="text-[10px] text-secondary/60 font-mono mt-1">{subtitle}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
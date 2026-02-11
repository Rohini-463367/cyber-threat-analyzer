"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";
import { 
  Activity, 
  AlertTriangle, 
  TrendingUp, 
  Filter, 
  Calendar,
  Database,
  PlusCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFirebase } from "@/components/firebase-provider";
import { collection, query, onSnapshot, addDoc, serverTimestamp, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

const COLORS = ['#7DF9FF', '#6A43A8', '#FF4D4D', '#FFBB28', '#00C49F'];

export default function TrendsPage() {
  const { user } = useFirebase();
  const { toast } = useToast();
  const [threatData, setThreatData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "threats"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setThreatData(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const simulateThreat = async () => {
    const categories = ['Ransomware', 'Phishing', 'Malware', 'DDoS', 'Data Breach'];
    const levels = ['Low', 'Medium', 'High'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomLevel = levels[Math.floor(Math.random() * levels.length)];

    try {
      await addDoc(collection(db, "threats"), {
        category: randomCategory,
        riskLevel: randomLevel,
        timestamp: serverTimestamp(),
        keyword: `Simulated ${randomCategory}`
      });
      toast({ title: "Telemetry Injected", description: "New threat data added to live telemetry." });
    } catch (error) {
      console.error(error);
    }
  };

  // Grouping for charts
  const categoryStats = threatData.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryStats).map(([name, value]) => ({ name, value }));

  const timeData = [
    { name: 'Mon', count: 4 },
    { name: 'Tue', count: 7 },
    { name: 'Wed', count: 12 },
    { name: 'Thu', count: 9 },
    { name: 'Fri', count: 15 },
    { name: 'Sat', count: 6 },
    { name: 'Sun', count: 8 },
  ];

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Threat Analytics</h1>
            <p className="text-muted-foreground">Dynamic visualization of security intelligence telemetry.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="border-white/10" onClick={simulateThreat}>
              <PlusCircle className="h-4 w-4 mr-2" /> Simulate Threat
            </Button>
            <Button variant="secondary" size="sm">
              <Calendar className="h-4 w-4 mr-2" /> Past 30 Days
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Peak Threat Day" value="Friday" subtitle="+24% from average" icon={Activity} />
          <StatCard title="High Risk Alerts" value="42" subtitle="Active in system" icon={AlertTriangle} />
          <StatCard title="Primary Vector" value="Ransomware" subtitle="32% of total volume" icon={TrendingUp} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Database className="h-5 w-5 text-secondary" />
                Detection Frequency
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A232E', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#7DF9FF' }}
                  />
                  <Line type="monotone" dataKey="count" stroke="#7DF9FF" strokeWidth={3} dot={{ fill: '#7DF9FF', strokeWidth: 2 }} activeDot={{ r: 8, stroke: '#1A232E', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-secondary" />
                Category Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData.length ? pieData : [{name: 'Empty', value: 1}]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A232E', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#7DF9FF' }}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon }: any) {
  return (
    <Card className="glass-card">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/20 text-secondary border border-primary/20">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-[10px] text-secondary/60 font-mono mt-1">{subtitle}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

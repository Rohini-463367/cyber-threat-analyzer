"use client";

import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Database, 
  Cpu, 
  Eye, 
  Bell, 
  ArrowRight, 
  Zap, 
  LineChart 
} from "lucide-react";

export default function OverviewPage() {
  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white neon-text">System Architecture</h1>
          <p className="text-muted-foreground">Technical blueprint and data processing lifecycles.</p>
        </div>

        <div className="grid gap-12">
          {/* Architecture High Level */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="h-5 w-5 text-secondary" />
              Intelligence Pipeline
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-10 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
              
              <PipelineStep icon={Database} label="Aggregation" desc="RSS & API Feeds" />
              <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
              <PipelineStep icon={Cpu} label="Processing" desc="GenAI Contextual Analysis" />
              <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
              <PipelineStep icon={LineChart} label="Analytics" desc="BigQuery Telemetry" />
              <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
              <PipelineStep icon={Eye} label="Visualization" desc="React Command Center" />
              <ArrowRight className="h-6 w-6 text-muted-foreground hidden md:block" />
              <PipelineStep icon={Bell} label="Alerting" desc="Real-time Notification" />
            </div>
          </section>

          {/* Detailed Flowcharts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="glass-card border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="text-lg">Data Processing Flow</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <FlowItem active text="1. User Input / News Sync" />
                  <FlowItem text="2. Keyword Extraction (GenAI)" />
                  <FlowItem text="3. NLP Contextual Sentiment Analysis" />
                  <FlowItem text="4. Threat Classification (Firestore Tagging)" />
                  <FlowItem text="5. Dashboard Component Hydration" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="text-lg">Alert Trigger System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <FlowItem active text="1. Incoming Blog Ingestion" />
                  <FlowItem text="2. Keyword Match Detection" />
                  <FlowItem text="3. Risk Score Threshold Check" />
                  <FlowItem text="4. Cloud Function Notification Dispatch" />
                  <FlowItem text="5. Admin Activity Log Persistent Storage" />
                </div>
              </CardContent>
            </Card>
          </div>

          <section className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <h2 className="text-xl font-bold mb-6">Technology Stack</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <TechBadge label="Frontend" value="Next.js 15 / React 19" />
              <TechBadge label="Styling" value="Tailwind CSS / Shadcn UI" />
              <TechBadge label="Database" value="Firestore / BigQuery" />
              <TechBadge label="Intelligence" value="GenAI / Genkit" />
              <TechBadge label="Auth" value="Firebase Authentication" />
              <TechBadge label="Compute" value="Cloud Functions" />
              <TechBadge label="Hosting" value="Firebase Hosting" />
              <TechBadge label="Visuals" value="Recharts / Lucide" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function PipelineStep({ icon: Icon, label, desc }: any) {
  return (
    <div className="flex flex-col items-center text-center space-y-3 z-10">
      <div className="p-4 bg-primary/20 rounded-2xl border border-primary/40 text-secondary">
        <Icon className="h-8 w-8" />
      </div>
      <div>
        <h4 className="font-bold text-white">{label}</h4>
        <p className="text-xs text-muted-foreground max-w-[120px]">{desc}</p>
      </div>
    </div>
  );
}

function FlowItem({ text, active }: { text: string; active?: boolean }) {
  return (
    <div className={cn(
      "p-3 rounded-lg border text-sm font-medium transition-all",
      active ? "bg-secondary/10 border-secondary/30 text-secondary" : "bg-white/5 border-white/10 text-muted-foreground"
    )}>
      {text}
    </div>
  );
}

function TechBadge({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-4 rounded-xl border border-white/5 bg-white/5">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">{label}</p>
      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

import { cn } from "@/lib/utils";

"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Filter, ShieldAlert, ExternalLink, RefreshCw } from "lucide-react";
import { analyzeArticleContent } from "@/ai/flows/analyze-article-content";

const MOCK_ARTICLES = [
  {
    id: "1",
    title: "New LockBit Ransomware Variant Targets Critical Infrastructure",
    content: "Security researchers have identified a sophisticated new strain of LockBit ransomware that bypasses traditional endpoint detection systems. The attack vector involves compromised VPN credentials and exploitation of CVE-2023-4966.",
    source: "Krebs on Security",
    date: "2024-05-20",
    severity: "High",
    category: "Ransomware"
  },
  {
    id: "2",
    title: "Data Breach Exposed Millions of Records in Healthcare Sector",
    content: "A major US healthcare provider confirmed a massive data breach affecting nearly 4 million patients. The breach occurred through an unpatched vulnerability in a third-party billing software.",
    source: "The Hacker News",
    date: "2024-05-19",
    severity: "Critical",
    category: "Data Breach"
  },
  {
    id: "3",
    title: "State-Sponsored Phishing Campaign Targeting Defense Contractors",
    content: "Intelligence agencies are warning of a coordinated phishing campaign using highly personalized lures to steal sensitive intellectual property from aerospace and defense companies.",
    source: "CyberScoop",
    date: "2024-05-18",
    severity: "Medium",
    category: "Phishing"
  }
];

export default function FeedPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [extractedKeywords, setExtractedKeywords] = useState<Record<string, string[]>>({});

  const filteredArticles = MOCK_ARTICLES.filter(article => 
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAnalyze = async (article: typeof MOCK_ARTICLES[0]) => {
    setAnalyzingId(article.id);
    try {
      const result = await analyzeArticleContent({ articleContent: article.content });
      setExtractedKeywords(prev => ({ ...prev, [article.id]: result.keywords }));
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setAnalyzingId(null);
    }
  };

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Intelligence Feed</h1>
            <p className="text-muted-foreground">Aggregate telemetry from worldwide cybersecurity sources.</p>
          </div>
          <Button variant="outline" className="border-white/10 hover:bg-white/5">
            <RefreshCw className="h-4 w-4 mr-2" /> Sync Data
          </Button>
        </div>

        <div className="flex gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by keywords, CVEs, or entities..." 
              className="pl-10 bg-white/5 border-white/10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="secondary" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-6">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="glass-card overflow-hidden group">
              <div className="p-1 h-1 w-full bg-gradient-to-r from-primary to-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={article.severity === 'Critical' ? 'destructive' : 'secondary'} className="text-[10px] font-mono uppercase tracking-tighter">
                        {article.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-mono">{article.date}</span>
                    </div>
                    <CardTitle className="text-xl font-bold group-hover:text-secondary transition-colors cursor-pointer">
                      {article.title}
                    </CardTitle>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {article.content}
                </p>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="text-xs">
                      <span className="text-muted-foreground">Source:</span>
                      <span className="ml-2 font-semibold text-white">{article.source}</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="ml-2 px-2 py-0.5 rounded bg-primary/20 text-secondary border border-primary/20">{article.category}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {extractedKeywords[article.id] && (
                      <div className="flex gap-1 mr-4">
                        {extractedKeywords[article.id].slice(0, 3).map((kw, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] border-secondary/20 text-secondary">
                            {kw}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      className="h-8 text-[11px] font-bold uppercase tracking-wider"
                      onClick={() => handleAnalyze(article)}
                      disabled={analyzingId === article.id}
                    >
                      {analyzingId === article.id ? (
                        <RefreshCw className="h-3 w-3 mr-2 animate-spin" />
                      ) : (
                        <ShieldAlert className="h-3 w-3 mr-2" />
                      )}
                      {analyzingId === article.id ? "Analyzing..." : "Analyze AI"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredArticles.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-xl border border-dashed border-white/10">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground">No matches found for your query.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

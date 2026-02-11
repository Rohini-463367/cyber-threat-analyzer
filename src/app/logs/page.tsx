"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  Terminal, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  AlertCircle,
  Database,
  Cpu
} from "lucide-react";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { useFirestore, useUser, useCollection, useMemoFirebase } from "@/firebase";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 10;

export default function LogsPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const [filterRole, setFilterRole] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);

  const logsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, "users", user.uid, "activityLogs"), 
      orderBy("timestamp", "desc"), 
      limit(100)
    );
  }, [firestore, user]);

  const { data: rawLogs, isLoading } = useCollection(logsQuery);

  const filteredLogs = (rawLogs || []).filter(log => {
    const matchesRole = filterRole === "all" || log.role?.toLowerCase() === filterRole.toLowerCase();
    const matchesSearch = !searchQuery || log.action?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const paginatedLogs = filteredLogs.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const totalPages = Math.ceil(filteredLogs.length / PAGE_SIZE);

  return (
    <div className="flex h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white neon-text">Activity Stream</h1>
          <p className="text-muted-foreground">Persistent audit trail of all system-wide operations and triggers.</p>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search actions or entities..." 
              className="pl-10 bg-white/5 border-white/10 text-sm h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-[180px] bg-white/5 border-white/10 h-10">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Identity Role" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-card border-white/10">
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="User">User</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card className="glass-card tilt-card overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-[10px] font-bold flex items-center gap-2 uppercase tracking-[0.2em] text-secondary">
                <Terminal className="h-4 w-4" />
                Audit Console v2.0
              </CardTitle>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">REAL-TIME SYNCED</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent bg-white/5">
                  <TableHead className="w-[200px] text-muted-foreground text-[9px] uppercase font-bold">Timestamp</TableHead>
                  <TableHead className="text-muted-foreground text-[9px] uppercase font-bold">Action Event</TableHead>
                  <TableHead className="text-muted-foreground text-[9px] uppercase font-bold">Auth Source</TableHead>
                  <TableHead className="text-muted-foreground text-[9px] uppercase font-bold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedLogs.length > 0 ? paginatedLogs.map((log) => (
                  <TableRow key={log.id} className="border-white/5 hover:bg-white/5 transition-colors">
                    <TableCell className="font-mono text-[10px] text-secondary">
                      {log.timestamp?.toDate ? log.timestamp.toDate().toLocaleString() : "SYNCING..."}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-white">{log.action}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={`text-[8px] py-0 px-1 border-primary/30 ${log.role === 'Admin' ? 'text-secondary bg-secondary/10' : 'text-primary bg-primary/10'}`}>
                            {log.role || "ANALYST"}
                          </Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-3 w-3" />
                        {log.userEmail || "anonymous_node"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-green-400">
                        <ShieldCheck className="h-3 w-3" />
                        <span className="text-[9px] font-bold uppercase tracking-tighter">VERIFIED</span>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-64 text-center">
                      {isLoading ? (
                        <div className="flex flex-col items-center gap-3">
                          <Database className="h-8 w-8 text-secondary animate-spin" />
                          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Hydrating telemtry stream...</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3 text-muted-foreground">
                          <AlertCircle className="h-8 w-8 opacity-20" />
                          <p className="text-sm font-medium">No activity records found.</p>
                          <p className="text-[10px] uppercase font-bold">Try seeding data from the Trends page.</p>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-8">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="border-white/10 hover:bg-white/5 h-8 px-4"
            >
              <ChevronLeft className="h-3 w-3 mr-2" /> PREV
            </Button>
            <span className="text-[10px] font-bold font-mono text-muted-foreground uppercase tracking-widest">
              NODE {page + 1} / {totalPages}
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="border-white/10 hover:bg-white/5 h-8 px-4"
            >
              NEXT <ChevronRight className="h-3 w-3 ml-2" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
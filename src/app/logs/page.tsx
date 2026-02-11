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
  AlertCircle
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
      limit(50) // Fetch top 50 to allow basic pagination/filtering in prototype
    );
  }, [firestore, user]);

  const { data: rawLogs, isLoading } = useCollection(logsQuery);

  // Client-side filtering and pagination for prototype efficiency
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
              placeholder="Search actions..." 
              className="pl-10 bg-white/5 border-white/10 text-sm h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-[180px] bg-white/5 border-white/10 h-10">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Filter Role" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-card border-white/10">
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Admin">Admin Only</SelectItem>
              <SelectItem value="User">User Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card className="glass-card overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-md font-bold flex items-center gap-2 uppercase tracking-widest text-secondary">
                <Terminal className="h-5 w-5" />
                Audit Console
              </CardTitle>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Live Telemetry</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent bg-white/5">
                  <TableHead className="w-[200px] text-muted-foreground text-[10px] uppercase font-bold">Timestamp</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase font-bold">Action</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase font-bold">Identity</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase font-bold">Role</TableHead>
                  <TableHead className="text-right text-muted-foreground text-[10px] uppercase font-bold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedLogs.length > 0 ? paginatedLogs.map((log) => (
                  <TableRow key={log.id} className="border-white/5 hover:bg-white/5 transition-colors">
                    <TableCell className="font-mono text-[11px] text-secondary">
                      {log.timestamp?.toDate ? log.timestamp.toDate().toLocaleString() : "Syncing..."}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-white max-w-xs truncate">
                      {log.action}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {log.userEmail || "anonymous_node"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] border-primary/30 ${log.role === 'Admin' ? 'text-secondary bg-secondary/10' : 'text-primary bg-primary/10'}`}>
                        {log.role || "Analyst"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 text-green-400">
                        <ShieldCheck className="h-3 w-3" />
                        <span className="text-[10px] font-bold uppercase tracking-tighter">Verified</span>
                      </div>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                      {isLoading ? (
                        <div className="flex flex-col items-center gap-2">
                          <Terminal className="h-8 w-8 text-secondary animate-pulse" />
                          <p className="text-xs text-muted-foreground">Hydrating stream data...</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <AlertCircle className="h-8 w-8 opacity-20" />
                          <p className="text-sm">No activity records found matching criteria.</p>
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
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="border-white/10 hover:bg-white/5"
            >
              <ChevronLeft className="h-4 w-4 mr-2" /> Previous
            </Button>
            <span className="text-xs font-mono text-muted-foreground">
              Node Page {page + 1} / {totalPages}
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="border-white/10 hover:bg-white/5"
            >
              Next <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

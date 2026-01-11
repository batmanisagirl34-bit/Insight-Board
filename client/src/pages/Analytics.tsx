import { Sidebar } from "@/components/Sidebar";
import { useKpis } from "@/hooks/use-kpis";
import { AnalyticsChart } from "@/components/AnalyticsChart";
import { Button } from "@/components/ui/button";
import { Loader2, Download } from "lucide-react";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Analytics() {
  const { data: kpis, isLoading } = useKpis();
  const [selectedKpiId, setSelectedKpiId] = useState<string>("all");

  const filteredKpis = selectedKpiId === "all" 
    ? kpis 
    : kpis?.filter(k => k.id.toString() === selectedKpiId);

  return (
    <div className="flex min-h-screen bg-background font-sans">
      <Sidebar />
      
      <main className="flex-1 lg:ml-[280px] p-4 lg:p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Detailed Analytics</h1>
            <p className="text-muted-foreground mt-1">Deep dive into your performance metrics.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={selectedKpiId} onValueChange={setSelectedKpiId}>
              <SelectTrigger className="w-[180px] rounded-xl bg-card">
                <SelectValue placeholder="Filter by KPI" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Metrics</SelectItem>
                {kpis?.map(k => (
                  <SelectItem key={k.id} value={k.id.toString()}>{k.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="rounded-xl gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </header>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-8">
            {filteredKpis?.map(kpi => (
              <div key={kpi.id} className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold">{kpi.label}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-3xl font-display font-bold text-primary">
                        {kpi.unit === "$" && "$"}{Number(kpi.value).toLocaleString()}{kpi.unit === "%" && "%"}
                      </span>
                      <span className={`px-2 py-1 rounded-md text-sm font-semibold ${
                        kpi.trend === 'up' ? 'bg-green-100 text-green-700' : 
                        kpi.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {kpi.trend === 'up' ? '▲' : kpi.trend === 'down' ? '▼' : '−'} {kpi.change}%
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-lg">
                    {kpi.category}
                  </div>
                </div>
                
                <div className="h-[300px] w-full">
                  <AnalyticsChart 
                    kpi={kpi} 
                    type="area" 
                    color={kpi.category === 'Finance' ? '#3b82f6' : kpi.category === 'Growth' ? '#8b5cf6' : '#f59e0b'} 
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

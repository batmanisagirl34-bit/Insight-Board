import { Kpi } from "@shared/schema";
import { ArrowUpRight, ArrowDownRight, Minus, MoreHorizontal } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useKpiAnalytics } from "@/hooks/use-kpis";

interface KpiCardProps {
  kpi: Kpi;
}

export function KpiCard({ kpi }: KpiCardProps) {
  // Fetch mini chart data
  const { data: history } = useKpiAnalytics(kpi.id);
  
  const isPositive = kpi.trend === 'up';
  const isNeutral = kpi.trend === 'neutral';
  
  const trendColor = isNeutral 
    ? "text-slate-500 bg-slate-100" 
    : isPositive 
      ? "text-emerald-600 bg-emerald-50" 
      : "text-rose-600 bg-rose-50";

  const chartColor = isNeutral 
    ? "#64748b" 
    : isPositive 
      ? "#10b981" 
      : "#f43f5e";

  // Sort history by date for chart
  const chartData = history 
    ? [...history].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) 
    : [];

  return (
    <div className="group relative bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-3xl font-display font-bold text-foreground tracking-tight">
              {kpi.unit === "$" && "$"}{Number(kpi.value).toLocaleString()}{kpi.unit === "%" && "%"}
            </h3>
            {kpi.unit !== "$" && kpi.unit !== "%" && (
              <span className="text-sm text-muted-foreground font-medium">{kpi.unit}</span>
            )}
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 -mt-1 -mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem>Export Data</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Remove KPI</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-end justify-between h-16">
        <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold", trendColor)}>
          {isNeutral ? (
            <Minus className="w-3.5 h-3.5" />
          ) : isPositive ? (
            <ArrowUpRight className="w-3.5 h-3.5" />
          ) : (
            <ArrowDownRight className="w-3.5 h-3.5" />
          )}
          <span>{isPositive ? "+" : ""}{kpi.change}%</span>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="w-24 h-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id={`gradient-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke={chartColor} 
                  strokeWidth={2}
                  fill={`url(#gradient-${kpi.id})`} 
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full bg-muted/20 rounded animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}

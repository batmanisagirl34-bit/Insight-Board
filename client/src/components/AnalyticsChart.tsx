import { Kpi } from "@shared/schema";
import { useKpiAnalytics } from "@/hooks/use-kpis";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

interface AnalyticsChartProps {
  kpi: Kpi;
  type?: 'area' | 'line';
  color?: string;
  height?: number;
}

export function AnalyticsChart({ kpi, type = 'area', color = "#6366f1", height = 300 }: AnalyticsChartProps) {
  const { data: analytics, isLoading } = useKpiAnalytics(kpi.id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full bg-muted/5 rounded-xl border border-dashed border-border" style={{ height }}>
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!analytics || analytics.length === 0) {
    return (
      <div className="flex items-center justify-center w-full bg-muted/5 rounded-xl border border-dashed border-border text-muted-foreground text-sm" style={{ height }}>
        No data available
      </div>
    );
  }

  // Sort by date
  const data = [...analytics].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Format date for display
  const formattedData = data.map(item => ({
    ...item,
    formattedDate: format(new Date(item.date), 'MMM d'),
    numericValue: Number(item.value)
  }));

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'area' ? (
          <AreaChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`color-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis 
              dataKey="formattedDate" 
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => kpi.unit === "$" ? `$${val}` : `${val}${kpi.unit === "%" ? "%" : ""}`}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '12px', 
                border: '1px solid hsl(var(--border))', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                backgroundColor: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))'
              }}
              formatter={(val: number) => [`${kpi.unit === "$" ? "$" : ""}${val}${kpi.unit === "%" ? "%" : ""}`, kpi.label]}
            />
            <Area 
              type="monotone" 
              dataKey="numericValue" 
              stroke={color} 
              strokeWidth={2}
              fillOpacity={1} 
              fill={`url(#color-${kpi.id})`} 
            />
          </AreaChart>
        ) : (
          <LineChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis 
              dataKey="formattedDate" 
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => kpi.unit === "$" ? `$${val}` : `${val}${kpi.unit === "%" ? "%" : ""}`}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '12px', 
                border: '1px solid hsl(var(--border))', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                backgroundColor: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))'
              }}
              formatter={(val: number) => [`${kpi.unit === "$" ? "$" : ""}${val}${kpi.unit === "%" ? "%" : ""}`, kpi.label]}
            />
            <Line 
              type="monotone" 
              dataKey="numericValue" 
              stroke={color} 
              strokeWidth={2}
              dot={{ r: 4, fill: color, strokeWidth: 2, stroke: 'white' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

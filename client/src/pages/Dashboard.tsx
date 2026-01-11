import { useKpis } from "@/hooks/use-kpis";
import { Sidebar } from "@/components/Sidebar";
import { KpiCard } from "@/components/KpiCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { AnalyticsChart } from "@/components/AnalyticsChart";
import { 
  Search, 
  Bell, 
  Download, 
  CalendarDays,
  PlusCircle,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: kpis, isLoading } = useKpis();

  // Filter top priority KPIs for the "Overview" section
  const priorityKpis = kpis?.filter(k => k.category === 'Finance' || k.label === 'New Customers') || [];
  
  // Get other KPIs
  const secondaryKpis = kpis?.filter(k => !priorityKpis.includes(k)) || [];

  return (
    <div className="flex min-h-screen bg-background font-sans">
      <Sidebar />
      
      <main className="flex-1 lg:ml-[280px] p-4 lg:p-8 overflow-x-hidden">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, here's what's happening today.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search metrics..." 
                className="pl-9 w-64 rounded-xl bg-card border-border/50 focus:bg-background transition-all"
              />
            </div>
            
            <Button variant="outline" size="icon" className="rounded-xl relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
            </Button>
            
            <Button className="rounded-xl gap-2 font-semibold shadow-lg shadow-primary/20">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </header>

        {/* Date Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-card p-4 rounded-2xl border border-border/50 shadow-sm">
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-semibold">
               <CalendarDays className="w-4 h-4" />
               <span>Last 30 Days</span>
             </div>
             <span className="text-sm text-muted-foreground">vs. Previous 30 Days</span>
          </div>
          
          <div className="flex gap-2">
            {['1D', '7D', '30D', '3M', '1Y'].map((period) => (
              <button 
                key={period}
                className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${
                  period === '30D' 
                    ? 'bg-foreground text-background' 
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-40 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Key Metrics Grid */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Key Performance Indicators
                </h2>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground gap-1">
                  Customize View <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {priorityKpis.map((kpi, idx) => (
                  <motion.div
                    key={kpi.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                  >
                    <KpiCard kpi={kpi} />
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Large Chart */}
              <motion.div 
                className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border/50 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold">Revenue Overview</h3>
                    <p className="text-sm text-muted-foreground">Comparative analysis of monthly revenue streams</p>
                  </div>
                  <Button variant="outline" size="sm">Detailed Report</Button>
                </div>
                
                {/* Find the revenue KPI to display */}
                {kpis?.find(k => k.category === 'Finance' && k.unit === '$') && (
                  <AnalyticsChart 
                    kpi={kpis.find(k => k.category === 'Finance' && k.unit === '$')!} 
                    type="area" 
                    height={320}
                    color="hsl(var(--primary))"
                  />
                )}
              </motion.div>

              {/* Secondary Metrics / Actions */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {/* Secondary Cards */}
                {secondaryKpis.slice(0, 2).map(kpi => (
                  <KpiCard key={kpi.id} kpi={kpi} />
                ))}

                {/* Quick Action Card */}
                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
                  <h3 className="font-semibold text-lg mb-2">Create New Report</h3>
                  <p className="text-indigo-100 text-sm mb-4">Generate custom analytics reports for your stakeholders.</p>
                  <Button variant="secondary" className="w-full gap-2 text-indigo-900 font-bold">
                    <PlusCircle className="w-4 h-4" /> Start Report
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Growth Section */}
            <section>
              <h2 className="text-lg font-semibold mb-4">Growth Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {secondaryKpis.slice(2).map((kpi, idx) => (
                  <motion.div
                    key={kpi.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                  >
                    <div className="bg-card rounded-2xl p-6 border border-border/50 hover:shadow-lg transition-all duration-300">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-medium">{kpi.label}</h3>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          kpi.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {kpi.change}%
                        </span>
                      </div>
                      <div className="h-[150px]">
                        <AnalyticsChart 
                          kpi={kpi} 
                          type="line" 
                          height={150} 
                          color={idx % 2 === 0 ? "#8b5cf6" : "#f59e0b"} 
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

import { Sidebar } from "@/components/Sidebar";
import { FileText, Download, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const reports = [
  { id: 1, name: "Q3 Financial Summary", date: "Oct 1, 2024", type: "Financial", size: "2.4 MB" },
  { id: 2, name: "User Growth Analysis", date: "Sep 28, 2024", type: "Growth", size: "1.1 MB" },
  { id: 3, name: "Operational Efficiency", date: "Sep 15, 2024", type: "Operations", size: "3.2 MB" },
  { id: 4, name: "Marketing ROI Report", date: "Sep 1, 2024", type: "Marketing", size: "1.8 MB" },
];

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-background font-sans">
      <Sidebar />
      
      <main className="flex-1 lg:ml-[280px] p-4 lg:p-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground mt-1">Access generated insights and summaries.</p>
          </div>
          <Button className="rounded-xl shadow-lg shadow-primary/20 gap-2">
            <Plus className="w-4 h-4" /> Generate New
          </Button>
        </header>

        <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border/50">
            <h2 className="text-lg font-semibold">Recent Documents</h2>
          </div>
          
          <div className="divide-y divide-border/50">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{report.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {report.date}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{report.type}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                
                <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                  <Download className="w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

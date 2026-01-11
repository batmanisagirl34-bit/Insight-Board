import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { User, Bell, Shield, PaintBucket } from "lucide-react";

export default function Settings() {
  return (
    <div className="flex min-h-screen bg-background font-sans">
      <Sidebar />
      
      <main className="flex-1 lg:ml-[280px] p-4 lg:p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your preferences and account configuration.</p>
        </header>

        <div className="max-w-4xl space-y-8">
          {/* Profile Section */}
          <section className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-lg font-semibold border-b border-border/50 pb-4">
              <User className="w-5 h-5 text-primary" />
              <h2>Profile Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Alex Johnson" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="alex.j@company.com" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" defaultValue="Administrator" disabled className="rounded-xl bg-muted" />
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-lg font-semibold border-b border-border/50 pb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h2>Notifications</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Daily Summary</p>
                  <p className="text-sm text-muted-foreground">Receive a summary of KPIs every morning.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Critical Alerts</p>
                  <p className="text-sm text-muted-foreground">Get notified when metrics drop significantly.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Weekly Reports</p>
                  <p className="text-sm text-muted-foreground">PDF reports sent to your email.</p>
                </div>
                <Switch />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

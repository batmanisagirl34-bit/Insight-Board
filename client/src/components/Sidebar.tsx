import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Settings, 
  PieChart,
  LogOut,
  LogIn,
  Menu,
  User as UserIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Analytics", icon: BarChart3, href: "/analytics" },
  { label: "Reports", icon: FileText, href: "/reports" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
            <PieChart className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Metrics<span className="text-primary">Pro</span></h1>
            <p className="text-xs text-muted-foreground font-medium">Business Intelligence</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 py-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
              isActive 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 font-semibold" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
              <span>{item.label}</span>
              {isActive && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/20" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        {!isAuthenticated ? (
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-4 text-foreground shadow-sm mb-4">
            <h4 className="font-semibold text-sm">Welcome!</h4>
            <p className="text-xs text-muted-foreground mt-1 mb-3">Sign in to access pro features and save your data.</p>
            <Button 
              className="w-full h-9 rounded-lg text-xs font-semibold"
              onClick={() => window.location.href = "/api/login"}
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </div>
        ) : (
          <div className="bg-muted/50 rounded-2xl p-4 border border-border/50 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="h-10 w-10 border border-primary/20 shadow-sm">
                <AvatarImage src={user?.profileImageUrl || ""} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  <UserIcon className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">
                  {user?.firstName ? `${user.firstName} ${user.lastName || ""}` : "User"}
                </p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <Button 
              variant="outline"
              className="w-full h-9 rounded-lg text-xs font-semibold border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-colors"
              onClick={() => logout()}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Trigger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shadow-md">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] p-0 border-r-0">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[280px] h-screen border-r border-border/50 bg-card fixed left-0 top-0 z-30 overflow-y-auto">
        <NavContent />
      </aside>
    </>
  );
}

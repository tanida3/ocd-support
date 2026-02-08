"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useState, ReactNode } from "react";
import {
  DashboardIllustration,
  MoodIllustration,
  ErpIllustration,
  ThoughtIllustration,
  CompulsionIllustration,
  BreathingIllustration,
} from "@/components/illustrations";

const navItems: { href: string; label: string; icon: ReactNode }[] = [
  { href: "/dashboard", label: "ダッシュボード", icon: <DashboardIllustration size={20} /> },
  { href: "/dashboard/mood", label: "気分トラッカー", icon: <MoodIllustration size={20} /> },
  { href: "/dashboard/erp", label: "ERP トラッカー", icon: <ErpIllustration size={20} /> },
  { href: "/dashboard/thoughts", label: "思考記録", icon: <ThoughtIllustration size={20} /> },
  { href: "/dashboard/compulsions", label: "強迫行為ログ", icon: <CompulsionIllustration size={20} /> },
  { href: "/dashboard/breathing", label: "呼吸法", icon: <BreathingIllustration size={20} /> },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 w-72 bg-gradient-to-b from-card/98 to-background-secondary/95 backdrop-blur-xl border-r border-border-light flex flex-col transition-transform duration-300 ease-out md:translate-x-0 shadow-lg md:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-border-light">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-sm">
              <span className="text-white text-sm font-bold">O</span>
            </div>
            <div>
              <span className="text-lg font-bold text-foreground tracking-tight">
                OCD Support
              </span>
              <p className="text-[11px] text-muted tracking-wider">
                あなたのペースで
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                  isActive
                    ? "bg-primary/8 text-primary"
                    : "text-foreground-soft hover:bg-secondary/60 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-gradient-to-b from-primary to-primary-dark rounded-r-full" />
                )}
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-base transition-colors duration-200 ${
                    isActive
                      ? "bg-primary/10"
                      : "bg-secondary/50 group-hover:bg-secondary"
                  }`}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border-light">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2.5 text-sm text-muted hover:text-danger rounded-xl hover:bg-danger/5 transition-all duration-200"
          >
            ログアウト
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="md:hidden sticky top-0 z-10 flex items-center gap-4 px-4 py-3 bg-card/80 backdrop-blur-lg border-b border-border-light shadow-xs">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-secondary rounded-xl transition-colors"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">O</span>
            </div>
            <span className="font-bold text-foreground tracking-tight">
              OCD Support
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

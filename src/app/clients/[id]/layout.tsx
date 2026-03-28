"use client";

import { usePathname, useParams } from "next/navigation";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { ArrowLeft, RefreshCw, Settings } from "lucide-react";
import { clientsData } from "@/lib/data/clients";

export default function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const params = useParams();
  const clientId = params.id as string;
  const clientData = clientsData.find((c) => c.id === clientId);

  const clientName = clientData?.name || clientId.toUpperCase();
  const retainer = clientData ? `${clientData.retainerAmount.toLocaleString()} ${clientData.retainerCurrency}` : "12,000 MAD";
  const progressPercent = clientData?.contractProgress || 42;
  const dueDays = clientData?.retainerDueDays || 14;
  const logoText = clientData ? clientName.substring(0, 3).toUpperCase() : "LOGO";

  const tabs = [
    { name: "Overview", path: `/clients/${clientId}/overview` },
    { name: "Platforms", path: `/clients/${clientId}/platforms` },
    { name: "Reviews", path: `/clients/${clientId}/reviews` },
    { name: "Content", path: `/clients/${clientId}/content` },
    { name: "Goals", path: `/clients/${clientId}/goals` },
    { name: "Tasks", path: `/clients/${clientId}/tasks` },
    { name: "Timeline", path: `/clients/${clientId}/timeline` },
  ];

  return (
    <div className="min-h-screen flex flex-col w-full bg-background transition-colors duration-300">
      <TopBar />
      <main className="flex-1 w-full max-w-[1600px] mx-auto flex flex-col pt-4">
        
        {/* Navigation & Actions */}
        <div className="px-6 lg:px-8 flex items-center justify-between mb-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-content-muted hover:text-cyan-primary transition-colors text-sm font-semibold tracking-wide">
            <ArrowLeft size={16} />
            BACK TO ROSTER
          </Link>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 text-xs font-mono text-content-muted bg-surface border border-brand-border/30 px-3 py-1.5 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
              Live Sync
            </span>
            <button className="flex items-center justify-center p-1.5 text-content-muted hover:text-cyan-primary transition-colors hover:bg-surface rounded-md">
              <RefreshCw size={16} />
            </button>
            <Link href={`/clients/${clientId}/settings`} className="flex items-center justify-center p-1.5 text-content-muted hover:text-cyan-primary transition-colors hover:bg-surface rounded-md">
              <Settings size={16} />
            </Link>
          </div>
        </div>

        {/* Client Header */}
        <div className="px-6 lg:px-8 pb-4">
          <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row md:items-end justify-between gap-6 border-brand-gold/20 shadow-[0_0_20px_rgba(201,168,76,0.05)]">
            <div className="flex flex-col gap-4">
              <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center border-2 border-brand-gold shadow-md">
                 <span className="font-bold text-black text-2xl uppercase">{logoText}</span>
              </div>
              <div>
                <h1 className="text-3xl font-heading font-bold text-content-primary">
                  {clientName}
                </h1>
                <p className="text-brand-gold uppercase tracking-widest text-xs font-semibold mt-1">
                  Premium Retainer Client • {clientData?.niche || "Agency"}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 min-w-[300px]">
              <div className="flex justify-between items-center text-xs text-content-muted uppercase tracking-wider font-semibold">
                <span>Contract Progress</span>
                <span className="text-content-primary text-sm font-bold font-mono">{progressPercent}%</span>
              </div>
              <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-brand-border/20">
                <div 
                  className="h-full bg-brand-gold rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2">
                <div className="flex flex-col">
                  <span className="text-[10px] text-content-muted uppercase">Retainer</span>
                  <span className="font-mono font-bold text-sm">{retainer}</span>
                </div>
                <div className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest border rounded-full ${dueDays <= 3 ? "bg-brand-red/10 text-brand-red border-brand-red/20" : dueDays <= 7 ? "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20" : "bg-brand-green/10 text-brand-green border-brand-green/20"}`}>
                  {dueDays === 0 ? "Due Today" : `Due in ${dueDays} Days`}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="px-6 lg:px-8 border-b border-brand-border/30">
          <div className="flex gap-8 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const isActive = pathname === tab.path || pathname.startsWith(tab.path + "/");
              return (
                <Link 
                  key={tab.name}
                  href={tab.path}
                  className={`py-4 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors relative ${
                    isActive ? "text-cyan-primary" : "text-content-muted hover:text-content-primary"
                  }`}
                >
                  {tab.name.toUpperCase()}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-primary shadow-[0_0_10px_rgba(0,194,255,0.8)]" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

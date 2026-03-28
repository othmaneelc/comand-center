import { KPICard } from "@/components/dashboard/KPICard";
import { ClientCard } from "@/components/dashboard/ClientCard";
import { Users, CreditCard, Star, FileText, Share2, CheckSquare } from "lucide-react";
import { clientsData } from "@/lib/data/clients";

export default function DashboardPage() {
  const kpiData = [
    { title: "Active Clients", value: "14", icon: <Users size={18} />, trend: "+2", trendUp: true },
    { title: "Avg Rating", value: "4.82", icon: <Star size={18} />, trend: "+0.1", trendUp: true },
    { title: "Monthly Posts", value: "168", icon: <Share2 size={18} />, trend: "+24", trendUp: true },
    { title: "Monthly MRR (MAD)", value: "124,500", icon: <CreditCard size={18} />, trend: "+12,000", trendUp: true },
    { title: "New Reviews", value: "312", icon: <FileText size={18} />, trend: "-15", trendUp: false },
    { title: "Open Tasks", value: "24", icon: <CheckSquare size={18} /> },
  ];

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header section matching dark premium theme */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-heading font-bold text-white tracking-tight">Agency Overview</h2>
          <p className="text-content-muted mt-1 text-sm">Master view of all client accounts and global metrics.</p>
        </div>
        <button className="bg-surface hover:bg-brand-border border border-brand-border/50 text-content-primary px-4 py-2 rounded-lg text-sm font-bold tracking-wide transition-colors flex items-center gap-2">
          <span>+ ADD CLIENT</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Client Grid */}
      <div className="flex flex-col gap-4 mt-4">
        <h3 className="text-xl font-heading font-semibold text-content-primary border-b border-brand-border/30 pb-3">
          Active Roster
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {clientsData.map((client) => (
            <ClientCard key={client.id} {...client} retainerAmount={`${client.retainerAmount.toLocaleString()} ${client.retainerCurrency}`} />
          ))}
        </div>
      </div>

    </div>
  );
}

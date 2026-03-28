import { KPICard } from "@/components/dashboard/KPICard";
import { AIInsightsCard } from "@/components/dashboard/AIInsightsCard";
import { Star, MessageSquare, PlusCircle, Target, TrendingUp, CheckCircle2, CheckSquare } from "lucide-react";
import { clientsData } from "@/lib/data/clients";

export default function ClientOverviewPage({ params }: { params: { id: string } }) {
  const clientId = params.id;
  const clientData = clientsData.find(c => c.id === clientId);

  const kpiData = [
    { title: "Google Rating", value: clientData?.googleRating || "N/A", icon: <Star size={18} fill="currentColor" />, trend: "Steady", trendUp: true },
    { title: "Total Reviews", value: clientData?.reviewCount?.toString() || "0", icon: <MessageSquare size={18} />, trend: "+12", trendUp: true },
    { title: "IG Followers", value: clientData?.igFollowers || "0", icon: <PlusCircle size={18} />, trend: "+145", trendUp: true },
    { title: "IG Reach (7d)", value: clientData?.igReach || "0", icon: <Target size={18} />, trend: "+12.4K", trendUp: true },
    { title: "FB Followers", value: clientData?.fbFollowers || "0", icon: <TrendingUp size={18} />, trend: "+43", trendUp: true },
    { title: "Posts Published", value: "12 / 15", icon: <CheckCircle2 size={18} /> },
  ];

  const platforms = clientData?.platformsManaged?.length ? clientData.platformsManaged : [
    { name: "Google Business", status: "Healthy" },
    { name: "Instagram", status: "Healthy" },
    { name: "Facebook", status: "Warning" },
    { name: "WhatsApp API", status: "Offline" },
  ];

  const getPlatformColors = (status: string) => {
    switch(status) {
      case "Healthy": return { color: "text-brand-green", bg: "bg-brand-green/10", border: "border-brand-green/20" };
      case "Warning": return { color: "text-brand-yellow", bg: "bg-brand-yellow/10", border: "border-brand-yellow/20" };
      default: return { color: "text-brand-red", bg: "bg-brand-red/10", border: "border-brand-red/20" };
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500 pb-20">
      
      {/* Platform Health Matrix */}
      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
        {platforms.map((item) => {
          const colors = getPlatformColors(item.status);
          return (
            <div key={item.name} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${colors.border} ${colors.bg} whitespace-nowrap`}>
              <div className={`w-2 h-2 rounded-full ${item.status === 'Healthy' ? 'bg-brand-green shadow-[0_0_8px_rgba(74,222,128,0.8)]' : item.status === 'Warning' ? 'bg-brand-yellow' : 'bg-brand-red'}`} />
              <span className="text-xs font-semibold uppercase tracking-wider text-content-primary">{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* AI Insights Card */}
          <AIInsightsCard />
        </div>

        {/* Deliverables & Setup Info */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel p-6 rounded-xl border-brand-border/30 h-full">
            <h3 className="text-lg font-heading font-bold text-white mb-4 flex items-center gap-2">
              <CheckSquare size={20} className="text-brand-gold" />
              Completed Deliverables
            </h3>
            {clientData?.deliverables && clientData.deliverables.length > 0 ? (
              <ul className="space-y-3">
                {clientData.deliverables.map((deliverable, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-brand-green mt-0.5 shrink-0" />
                    <span className="text-sm text-content-muted leading-relaxed">{deliverable}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-content-muted italic">No deliverables tracked for this client yet.</p>
            )}

            {clientData?.website && (
              <div className="mt-6 p-4 bg-surface rounded-lg border border-brand-border/30">
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block mb-1">Live Asset</span>
                <a href={`https://${clientData.website}`} target="_blank" rel="noreferrer" className="text-content-primary hover:text-cyan-primary transition-colors text-sm font-medium">
                  {clientData.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
}

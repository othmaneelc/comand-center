import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ClientCardProps {
  id: string;
  name: string;
  niche: string;
  logoUrl?: string;
  googleRating: string;
  reviewCount: number;
  igFollowers: string;
  igReach: string;
  fbFollowers: string;
  retainerAmount: string;
  retainerDueDays: number;
  contractProgress: number; // 0 to 100
}

export function ClientCard(props: ClientCardProps) {
  // Retainer color logic
  const getRetainerStatusClass = (days: number) => {
    if (days > 7) return "text-brand-green bg-brand-green/10 border-brand-green/20";
    if (days >= 3) return "text-brand-yellow bg-brand-yellow/10 border-brand-yellow/20";
    return "text-brand-red bg-brand-red/10 border-brand-red/20";
  };

  const getRetainerPulseClass = (days: number) => {
    if (days < 3) return "animate-pulse shadow-[0_0_10px_rgba(248,113,113,0.5)]";
    return "";
  };

  return (
    <Link href={`/clients/${props.id}/overview`} className="block group">
      <Card className="glass-panel overflow-hidden border border-brand-border/50 hover:border-cyan-primary/50 transition-all duration-300 relative h-full hover:shadow-[0_0_20px_rgba(0,194,255,0.1)] hover:-translate-y-1">
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-primary to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />

        <CardContent className="p-0">
          {/* Header section */}
          <div className="p-5 border-b border-brand-border/30 flex items-start gap-4">
            <div className="w-14 h-14 rounded-lg bg-surface border border-brand-border/50 flex-shrink-0 flex items-center justify-center overflow-hidden">
              {props.logoUrl ? (
                <div className="w-full h-full bg-white flex items-center justify-center text-black font-bold text-xs uppercase text-center p-1">
                  Logo
                </div>
              ) : (
                <span className="text-xl font-heading font-bold text-cyan-primary">
                  {props.name.charAt(0)}
                </span>
              )}
            </div>
            
            <div className="flex flex-col flex-1 truncate pt-1">
              <h3 className="font-heading font-bold text-lg text-content-primary truncate group-hover:text-cyan-primary transition-colors">
                {props.name}
              </h3>
              <span className="text-xs text-brand-gold uppercase tracking-wider mt-0.5 truncate">
                {props.niche}
              </span>
            </div>
            
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-content-primary bg-surface/50 px-2 py-1 rounded-md border border-brand-border/20">
                <Star size={14} className="text-brand-gold fill-brand-gold" />
                <span className="text-sm font-bold">{props.googleRating}</span>
              </div>
              <span className="text-[10px] text-content-muted mt-1 leading-none">
                {props.reviewCount} reviews
              </span>
            </div>
          </div>

          {/* Social Stats Section */}
          <div className="p-4 grid grid-cols-2 gap-px bg-brand-border/20">
            <div className="bg-card p-3 flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-content-muted">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-500"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="text-[10px] uppercase font-bold tracking-wider">Instagram</span>
              </div>
              <span className="text-lg font-bold font-heading">{props.igFollowers}</span>
              <span className="text-[10px] text-content-muted/70">
                <span className="text-cyan-primary font-medium">{props.igReach}</span> reach 7d
              </span>
            </div>
            <div className="bg-card p-3 flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-content-muted">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                <span className="text-[10px] uppercase font-bold tracking-wider">Facebook</span>
              </div>
              <span className="text-lg font-bold font-heading">{props.fbFollowers}</span>
              <span className="text-[10px] text-content-muted/70">
                Total likes
              </span>
            </div>
          </div>

          {/* Business Stats */}
          <div className="p-5 flex flex-col gap-4 border-t border-brand-border/30">
            <div className="flex items-center justify-between">
              <span className="text-xs text-content-muted font-medium uppercase min-w-[60px]">Retainer</span>
              <div className="flex flex-col items-end gap-1">
                <span className="text-sm font-bold font-mono tracking-wide px-2 py-0.5 rounded bg-surface border border-brand-border/50">
                  {props.retainerAmount}
                </span>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border", 
                  getRetainerStatusClass(props.retainerDueDays),
                  getRetainerPulseClass(props.retainerDueDays)
                )}>
                  Due {props.retainerDueDays === 0 ? "Today" : `in ${props.retainerDueDays} days`}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-content-muted uppercase tracking-wider">Contract</span>
                <span className="font-mono text-cyan-primary">{props.contractProgress}%</span>
              </div>
              <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden border border-brand-border/20">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-primary rounded-full relative"
                  style={{ width: `${props.contractProgress}%` }}
                >
                  {/* Highlight */}
                  <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px]" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function KPICard({ title, value, icon, trend, trendUp }: KPICardProps) {
  return (
    <Card className="glass-panel overflow-hidden relative group">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-cyan-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <CardContent className="p-6 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <span className="text-xs font-semibold tracking-wider text-content-muted uppercase">
            {title}
          </span>
          <div className="p-2 rounded-lg bg-surface border border-brand-border text-cyan-primary">
            {icon}
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <span className="text-3xl font-heading font-bold tracking-tight text-white group-hover:text-cyan-primary transition-colors duration-300">
            {value}
          </span>
          {trend && (
            <div className="flex items-center gap-1 mt-1 text-xs font-semibold tracking-wide">
              {trendUp !== undefined && (
                <span className={cn(trendUp ? "text-brand-green" : "text-brand-red")}>
                  {trend}
                </span>
              )}
              {trendUp === undefined && <span className="text-content-muted">{trend}</span>}
              <span className="text-content-muted/50 ml-1 font-normal lowercase tracking-normal">vs last month</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, TrendingUp, AlertCircle, ArrowRight } from "lucide-react";

export function AIInsightsCard() {
  return (
    <Card className="glass-panel overflow-hidden relative border-brand-border/50 shadow-[#00C2FF]/5 relative">
      {/* Background glow for AI card */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
      
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-gradient-to-br from-cyan-primary to-blue-600 rounded-lg shadow-[0_0_15px_rgba(0,194,255,0.3)]">
            <Sparkles size={16} className="text-white" />
          </div>
          <h3 className="font-heading font-bold text-lg text-white">This Week&apos;s Insights</h3>
          <span className="ml-auto text-xs text-brand-gold font-mono uppercase tracking-widest border border-brand-gold/30 px-2 py-0.5 rounded-full bg-brand-gold/10">
            Powered by Claude 3.5 Sonnet
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {/* What's Working */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-brand-green">
              <TrendingUp size={16} />
              <h4 className="text-sm font-bold uppercase tracking-wider">What&apos;s Working</h4>
            </div>
            <p className="text-sm text-content-primary leading-relaxed bg-surface/50 p-4 rounded-xl border border-brand-border/20">
              The recent <span className="text-cyan-primary">"Behind The Scenes"</span> reels posted on Tuesday generated 45% more reach than static image posts. Engagement rate on Instagram is up 2.4% this week.
            </p>
          </div>

          {/* Needs Attention */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-brand-yellow">
              <AlertCircle size={16} />
              <h4 className="text-sm font-bold uppercase tracking-wider">Needs Attention</h4>
            </div>
            <p className="text-sm text-content-primary leading-relaxed bg-surface/50 p-4 rounded-xl border border-brand-border/20">
              Google Review volume has slowed down significantly. Only 1 new review received in the last 7 days compared to the goal of 5 per week. Recommend sending a Whatsapp blast to recent patients.
            </p>
          </div>

          {/* Recommended Action */}
          <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 text-cyan-primary">
              <ArrowRight size={16} />
              <h4 className="text-sm font-bold uppercase tracking-wider">Recommended Action</h4>
            </div>
            <div className="flex flex-col justify-between h-full bg-cyan-primary/10 p-4 rounded-xl border border-cyan-primary/30">
              <p className="text-sm text-content-primary leading-relaxed">
                Repurpose the top-performing testimonial reel from last month into a Facebook Ad with a 100 MAD/day budget to boost awareness.
              </p>
              <button className="mt-4 w-full bg-cyan-primary hover:bg-cyan-primary/80  text-black font-bold tracking-widest uppercase text-xs py-2 rounded transition-colors shadow-[0_0_10px_rgba(0,194,255,0.4)]">
                Create Task
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

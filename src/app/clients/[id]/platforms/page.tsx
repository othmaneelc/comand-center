import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, MessageCircle } from "lucide-react";

export default function PlatformsPage() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500 pb-12">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Instagram */}
        <Card className="glass-panel border-brand-border/40">
          <CardHeader className="flex flex-row items-center justify-between border-b border-brand-border/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-500/10 rounded-lg text-pink-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </div>
              <CardTitle>Instagram</CardTitle>
            </div>
            <span className="px-2 py-1 bg-brand-green/10 text-brand-green border border-brand-green/20 rounded text-xs font-bold uppercase tracking-wider">Connected</span>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-content-muted text-sm italic py-8 text-center border border-dashed border-brand-border/40 rounded-lg">
              Instagram live data integration coming in Phase 2
            </p>
          </CardContent>
        </Card>

        {/* Facebook */}
        <Card className="glass-panel border-brand-border/40">
          <CardHeader className="flex flex-row items-center justify-between border-b border-brand-border/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </div>
              <CardTitle>Facebook Page</CardTitle>
            </div>
            <span className="px-2 py-1 bg-brand-green/10 text-brand-green border border-brand-green/20 rounded text-xs font-bold uppercase tracking-wider">Connected</span>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-content-muted text-sm italic py-8 text-center border border-dashed border-brand-border/40 rounded-lg">
              Facebook live data integration coming in Phase 2
            </p>
          </CardContent>
        </Card>

        {/* Google Business */}
        <Card className="glass-panel border-brand-border/40">
          <CardHeader className="flex flex-row items-center justify-between border-b border-brand-border/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-yellow/10 rounded-lg text-brand-yellow">
                <MapPin size={20} />
              </div>
              <CardTitle>Google Business Profile</CardTitle>
            </div>
            <button className="text-cyan-primary text-xs font-bold uppercase tracking-wider hover:underline">
              Connect Account
            </button>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-content-muted text-sm italic py-8 text-center border border-dashed border-brand-border/40 rounded-lg">
              Google Business integration coming in Phase 3
            </p>
          </CardContent>
        </Card>

        {/* WhatsApp */}
        <Card className="glass-panel border-brand-border/40">
          <CardHeader className="flex flex-row items-center justify-between border-b border-brand-border/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-green/10 rounded-lg text-brand-green">
                <MessageCircle size={20} />
              </div>
              <CardTitle>WhatsApp Business</CardTitle>
            </div>
             <button className="text-cyan-primary text-xs font-bold uppercase tracking-wider hover:underline">
              Setup API
            </button>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-content-muted text-sm italic py-8 text-center border border-dashed border-brand-border/40 rounded-lg">
              WhatsApp messaging integration coming in future phase
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

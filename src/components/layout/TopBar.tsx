"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Bell, User } from "lucide-react";

export function TopBar() {
  const [casablancaTime, setCasablancaTime] = useState<Date | null>(null);

  useEffect(() => {
    // Initial set
    setCasablancaTime(new Date());

    const timer = setInterval(() => {
      setCasablancaTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time for Casablanca (we use relative to client device, ideally use exact tz in prod but this is visual)
  const timeString = casablancaTime 
    ? new Intl.DateTimeFormat('en-US', { 
        timeZone: 'Africa/Casablanca',
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false
      }).format(casablancaTime)
    : "--:--:--";

  return (
    <header className="h-[72px] w-full border-b border-brand-border bg-background/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-6 lg:px-8">
      {/* Logo & Agency Name */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-primary to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,194,255,0.2)]">
          <span className="text-sm font-bold tracking-tighter text-white font-heading">MX</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-sm font-bold tracking-wider text-content-primary leading-tight">
            MIX AGENCI
          </h1>
          <span className="text-[10px] text-content-muted tracking-[0.2em] uppercase">
            Command Center
          </span>
        </div>
      </div>

      {/* Right Side: Clock & Profile */}
      <div className="flex items-center gap-6">
        {/* Live Clock Component */}
        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-mono font-medium text-cyan-primary tracking-widest">
            {timeString}
          </span>
          <span className="text-[10px] text-content-muted uppercase tracking-wider">
            CASABLANCA (GMT+1)
          </span>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-8 bg-brand-border" />

        {/* Notification Bell */}
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface transition-colors focus:outline-none focus:ring-1 focus:ring-cyan-primary text-content-muted hover:text-content-primary group">
          <Bell size={18} className="group-hover:text-cyan-primary transition-colors" />
          {/* Notification Badge */}
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-brand-red shadow-[0_0_10px_rgba(248,113,113,0.8)] border-2 border-background"></span>
        </button>

        {/* Profile Avatar */}
        <button className="w-10 h-10 rounded-full border border-brand-border bg-surface flex items-center justify-center hover:border-cyan-primary transition-colors overflow-hidden group">
          <User size={18} className="text-content-muted group-hover:text-cyan-primary transition-colors" />
        </button>
      </div>
    </header>
  );
}

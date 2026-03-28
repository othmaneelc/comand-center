"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Implementation for Supabase login
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md p-8 sm:p-12 glass-panel rounded-2xl shadow-2xl flex flex-col"
      >
        <div className="flex flex-col items-center mb-10">
          {/* Logo placeholder - replace with real SVG later */}
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-primary to-blue-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,194,255,0.3)]">
            <span className="text-2xl font-bold tracking-tighter text-white font-heading">MX</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-content-primary mb-2">
            MIX AGENCI
          </h1>
          <p className="text-content-muted text-sm font-medium">
            Command Center Access
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold tracking-wide text-content-muted uppercase">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-content-muted">
                <Mail size={16} />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-surface border border-brand-border rounded-lg py-2.5 pl-10 pr-3 text-sm text-content-primary outline-none transition-all focus:border-cyan-primary focus:ring-1 focus:ring-cyan-primary placeholder:text-content-muted/50"
                placeholder="agent@mixagenci.com"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold tracking-wide text-content-muted uppercase">
                Password
              </label>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-content-muted">
                <Lock size={16} />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-surface border border-brand-border rounded-lg py-2.5 pl-10 pr-3 text-sm text-content-primary outline-none transition-all focus:border-cyan-primary focus:ring-1 focus:ring-cyan-primary placeholder:text-content-muted/50"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded appearance-none border border-brand-border bg-surface checked:bg-cyan-primary checked:border-cyan-primary transition-colors focus:ring-1 focus:ring-cyan-primary focus:outline-none relative before:content-[''] checked:before:absolute checked:before:left-1 checked:before:top-0.5 checked:before:w-1.5 checked:before:h-2.5 checked:before:border-b-2 checked:before:border-r-2 checked:before:border-white checked:before:rotate-45" />
              <span className="text-sm text-content-muted">Remember me</span>
            </label>
            <a href="#" className="text-sm text-cyan-primary hover:text-cyan-primary/80 transition-colors font-medium">
              Reset password
            </a>
          </div>

          <button 
            type="submit"
            className="mt-4 w-full bg-cyan-primary hover:bg-cyan-primary/90 text-[#080C14] font-bold tracking-wide py-3 px-4 rounded-lg transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(0,194,255,0.2)] hover:shadow-[0_0_25px_rgba(0,194,255,0.3)]"
          >
            SIGN IN
          </button>
        </form>
      </motion.div>
    </div>
  );
}

"use client";

import { TrendingUp, Banknote, Loader2 } from 'lucide-react';

interface BCVRateProps {
  currentRate?: number;
  loading?: boolean;
}

export function BCVRate({ loading }: BCVRateProps) {
  return (
    <div className="bg-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all hover:bg-white/[0.07] group flex items-center p-2 sm:px-4 sm:py-2.5 gap-2 sm:gap-3 max-w-[200px] sm:max-w-xs">
      <div className="bg-white/[0.05] p-1.5 sm:p-2 rounded-xl border border-white/10 group-hover:scale-110 transition-transform flex items-center justify-center shrink-0">
        <Banknote className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5">
          <span className="text-[7px] sm:text-[9px] text-muted-foreground font-black uppercase tracking-[0.1em] whitespace-nowrap">Precios en Bolívares</span>
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        </div>
        <span className="text-[8px] sm:text-[11px] font-bold text-white/90 leading-tight">
          Consulta el precio en Bs a la tasa de cambio del día
        </span>
      </div>
    </div>
  );
}

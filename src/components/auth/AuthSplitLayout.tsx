import type { ReactNode } from "react";
import { CheckCircle2, MapPin, ShieldCheck, Truck } from "lucide-react";

interface AuthSplitLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footerNote?: string;
}

export function AuthSplitLayout({
  eyebrow,
  title,
  subtitle,
  children,
  footerNote = "Sensurb - Gestão inteligente de resíduos sólidos",
}: AuthSplitLayoutProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-card">
      {/* Left column - Clean form area */}
      <div className="flex flex-col min-h-screen bg-card">
        <div className="flex-1 flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-[400px] space-y-7">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt="Sensurb"
                  className="h-9 w-9 object-contain"
                />
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  Sensurb
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-success">
                  {eyebrow}
                </p>
                <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight text-foreground leading-tight">
                  {title}
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[340px] mx-auto">
                  {subtitle}
                </p>
              </div>
            </div>

            {children}
          </div>
        </div>

        <footer className="py-5 px-6 border-t border-border/60 text-center">
          <p className="text-xs text-muted-foreground">{footerNote}</p>
        </footer>
      </div>

      {/* Right column - Atmospheric brand panel */}
      <aside className="hidden lg:flex relative flex-col justify-between p-10 xl:p-12 auth-panel-bg overflow-hidden text-white">
        {/* Decorative route curves */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
          viewBox="0 0 720 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M 80 620 C 170 430, 320 430, 400 280 C 460 175, 590 190, 690 120"
            stroke="#5eead4"
            strokeWidth="1.75"
            strokeDasharray="4 10"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M 120 420 C 260 320, 370 500, 560 400 C 640 355, 680 300, 740 260"
            stroke="#6ee7b7"
            strokeWidth="1.75"
            strokeDasharray="3 11"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M 290 730 C 410 610, 500 590, 700 660"
            stroke="#6ee7b7"
            strokeWidth="1.5"
            strokeDasharray="3 11"
            strokeLinecap="round"
            opacity="0.35"
          />
        </svg>

        {/* Top-right brand pill */}
        <div className="relative z-10 flex justify-end">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-1.5 shadow-lg shadow-slate-900/10">
            <img src="/logo.png" alt="Sensurb" className="h-5 w-5 object-contain" />
            <span className="text-sm font-bold tracking-tight text-foreground">
              Sensurb
            </span>
          </div>
        </div>

        {/* Floating glass cards */}
        <div className="relative z-10 flex-1 flex items-center justify-center my-6">
          <div className="relative w-full max-w-[520px] h-[360px]">
            {/* Top green status pill */}
            <div className="absolute left-[14%] top-[2%] inline-flex items-center gap-1.5 rounded-full bg-emerald-100/95 text-emerald-950 px-3.5 py-1.5 text-xs font-semibold shadow-lg shadow-slate-900/10">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Recolha verificada
            </div>

            {/* Card 1 - Route / sensor */}
            <div className="glass-surface absolute left-[4%] top-[19%] w-[62%] rounded-2xl p-4 shadow-2xl shadow-slate-950/15 -rotate-6">
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-3/4 rounded-full bg-white/45" />
                  <div className="h-2 w-1/2 rounded-full bg-white/25" />
                </div>
              </div>
            </div>

            {/* Card 2 - Fleet */}
            <div className="glass-surface absolute right-[0%] top-[41%] w-[52%] rounded-2xl p-4 shadow-2xl shadow-slate-950/20 rotate-6">
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Truck className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-4/5 rounded-full bg-white/45" />
                  <div className="h-2 w-2/5 rounded-full bg-white/25" />
                </div>
              </div>
            </div>

            {/* Dark glass pill */}
            <div className="absolute right-[10%] top-[69%] inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 text-xs font-medium shadow-lg">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              Tempo real
            </div>

            {/* Card 3 - Collection status */}
            <div className="glass-surface absolute left-[6%] bottom-[2%] w-[58%] rounded-2xl p-4 shadow-2xl shadow-slate-950/25 -rotate-3">
              <div className="flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-2/3 rounded-full bg-white/40" />
                  <div className="h-2 w-1/2 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom headline & copyright */}
        <div className="relative z-10 space-y-6">
          <h2 className="text-[36px] xl:text-[42px] font-bold tracking-tight leading-[1.1] max-w-[460px]">
            A gestão de resíduos da sua cidade, simples e inteligente.
          </h2>

          <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
            <span className="text-xs text-white/65">© 2026 Sensurb Angola</span>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/90">
              Operação em tempo real
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}

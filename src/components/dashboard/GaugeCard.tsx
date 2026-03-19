interface GaugeCardProps {
  label: string;
  value: number;
  subtitle?: string;
  color: string; // tailwind color class e.g. "text-success"
  strokeColor: string; // hsl string for SVG
  icon?: React.ReactNode;
}

export function GaugeCard({ label, value, subtitle, color, strokeColor, icon }: GaugeCardProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const arc = circumference * 0.75; // 270 degrees
  const offset = arc - (arc * Math.min(value, 100)) / 100;

  return (
    <div className="border border-border rounded-md bg-card p-3 sm:p-4 flex flex-col items-center gap-1.5 sm:gap-2">
      <span className="text-[10px] sm:text-[11px] font-medium text-muted-foreground uppercase tracking-wider text-center leading-tight">{label}</span>
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center">
        <svg className="w-full h-full -rotate-[135deg]" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${arc} ${circumference}`}
          />
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${arc} ${circumference}`}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {icon && <span className={`mb-0.5 ${color}`}>{icon}</span>}
          <span className={`text-base sm:text-lg md:text-xl font-bold leading-none ${color}`}>{value}%</span>
        </div>
      </div>
      {subtitle && <span className="text-[10px] sm:text-[11px] text-muted-foreground text-center leading-tight">{subtitle}</span>}
    </div>
  );
}

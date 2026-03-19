const hourlyData = [
  { hour: "06h", avg: 25 }, { hour: "08h", avg: 35 }, { hour: "10h", avg: 48 },
  { hour: "12h", avg: 58 }, { hour: "14h", avg: 65 }, { hour: "16h", avg: 72 },
  { hour: "18h", avg: 68 }, { hour: "20h", avg: 60 }, { hour: "22h", avg: 55 },
];

const zoneComparison = [
  { zone: "Sambizanga", avg: 78, criticals: 3 },
  { zone: "Maianga", avg: 72, criticals: 2 },
  { zone: "Cazenga", avg: 65, criticals: 1 },
  { zone: "Ingombota", avg: 58, criticals: 1 },
  { zone: "Rangel", avg: 42, criticals: 0 },
];

const dailyCriticals = [
  { day: "Seg", count: 4 }, { day: "Ter", count: 6 }, { day: "Qua", count: 3 },
  { day: "Qui", count: 7 }, { day: "Sex", count: 8 }, { day: "Sáb", count: 5 },
  { day: "Dom", count: 2 },
];

function getBarColor(avg: number) {
  if (avg >= 70) return "bg-destructive";
  if (avg >= 50) return "bg-orange";
  return "bg-success";
}

export function WasteAnalytics() {
  const maxHourly = Math.max(...hourlyData.map((d) => d.avg));
  const maxZone = Math.max(...zoneComparison.map((z) => z.avg));
  const maxDaily = Math.max(...dailyCriticals.map((d) => d.count));

  return (
    <div className="border border-border rounded-md bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Análise de Resíduos</h3>
      </div>

      <div className="p-4 space-y-5">
        {/* Hourly evolution */}
        <div>
          <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Evolução ao Longo do Dia (% média)
          </h4>
          <div className="flex items-end gap-1.5 h-20">
            {hourlyData.map((d) => (
              <div key={d.hour} className="flex-1 flex flex-col items-center gap-1 h-full">
                <span className="text-[9px] font-medium text-foreground">{d.avg}</span>
                <div className="w-full flex-1 flex flex-col justify-end">
                  <div
                    className={`w-full rounded-t transition-all ${getBarColor(d.avg)}`}
                    style={{ height: `${(d.avg / maxHourly) * 100}%`, opacity: 0.8 }}
                  />
                </div>
                <span className="text-[9px] text-muted-foreground">{d.hour}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Zone comparison */}
        <div>
          <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Zonas com Maior Geração
          </h4>
          <div className="space-y-2">
            {zoneComparison.map((z) => (
              <div key={z.zone} className="flex items-center gap-3">
                <span className="text-[10px] sm:text-[11px] text-foreground w-20 sm:w-24 shrink-0 truncate">{z.zone}</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${getBarColor(z.avg)}`}
                    style={{ width: `${(z.avg / maxZone) * 100}%` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-foreground w-8 text-right">{z.avg}%</span>
                {z.criticals > 0 && (
                  <span className="text-[9px] text-destructive font-medium">{z.criticals} crít.</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Daily criticals */}
        <div>
          <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Contentores Críticos por Dia
          </h4>
          <div className="flex items-end gap-2 h-16">
            {dailyCriticals.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1 h-full">
                <span className="text-[9px] font-bold text-destructive">{d.count}</span>
                <div className="w-full flex-1 flex flex-col justify-end">
                  <div
                    className="w-full bg-destructive/60 rounded-t transition-all"
                    style={{ height: `${(d.count / maxDaily) * 100}%` }}
                  />
                </div>
                <span className="text-[9px] text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

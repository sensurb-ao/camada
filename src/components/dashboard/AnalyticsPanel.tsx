const zoneData = [
  { zone: "Ingombota", volume: 245, pct: 100 },
  { zone: "Maianga", volume: 198, pct: 81 },
  { zone: "Rangel", volume: 176, pct: 72 },
  { zone: "Sambizanga", volume: 152, pct: 62 },
  { zone: "Cazenga", volume: 134, pct: 55 },
  { zone: "Viana", volume: 98, pct: 40 },
];

const weeklyData = [
  { day: "Seg", value: 82 },
  { day: "Ter", value: 91 },
  { day: "Qua", value: 78 },
  { day: "Qui", value: 88 },
  { day: "Sex", value: 95 },
  { day: "Sáb", value: 65 },
  { day: "Dom", value: 42 },
];

export function AnalyticsPanel() {
  const maxWeekly = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="border border-border rounded-md bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Análise Operacional</h3>
      </div>

      <div className="p-4 space-y-5">
        {/* Volume by zone */}
        <div>
          <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Volume Recolhido por Zona (ton)
          </h4>
          <div className="space-y-2">
            {zoneData.map((z) => (
              <div key={z.zone} className="flex items-center gap-3">
                <span className="text-[11px] text-foreground w-24 shrink-0">{z.zone}</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-info transition-all"
                    style={{ width: `${z.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-medium text-foreground w-8 text-right">{z.volume}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly efficiency */}
        <div>
          <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Eficiência Semanal (%)
          </h4>
          <div className="flex items-end gap-2 h-24">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-medium text-foreground">{d.value}</span>
                <div className="w-full rounded-t bg-muted overflow-hidden" style={{ height: "100%" }}>
                  <div
                    className="w-full bg-info/70 rounded-t transition-all"
                    style={{ height: `${(d.value / maxWeekly) * 100}%`, marginTop: "auto" }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

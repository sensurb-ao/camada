import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const teams = [
  { name: "Equipa Alpha", routes: 6, avgTime: "1h 12m", efficiency: 94, delays: 0, trend: "up" },
  { name: "Equipa Bravo", routes: 5, avgTime: "1h 28m", efficiency: 87, delays: 1, trend: "stable" },
  { name: "Equipa Charlie", routes: 4, avgTime: "1h 45m", efficiency: 72, delays: 3, trend: "down" },
  { name: "Equipa Delta", routes: 5, avgTime: "1h 18m", efficiency: 91, delays: 0, trend: "up" },
  { name: "Equipa Echo", routes: 3, avgTime: "1h 52m", efficiency: 68, delays: 2, trend: "down" },
];

const trendIcons = {
  up: <TrendingUp className="h-3.5 w-3.5 text-success" />,
  down: <TrendingDown className="h-3.5 w-3.5 text-destructive" />,
  stable: <Minus className="h-3.5 w-3.5 text-muted-foreground" />,
};

function efficiencyColor(v: number) {
  if (v >= 90) return "text-success";
  if (v >= 75) return "text-warning";
  return "text-destructive";
}

export function TeamPerformance() {
  return (
    <div className="border border-border rounded-md bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Performance das Equipas</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left font-medium px-4 py-2.5">Equipa</th>
              <th className="text-center font-medium px-3 py-2.5">Rotas</th>
              <th className="text-center font-medium px-3 py-2.5">Tempo Médio</th>
              <th className="text-center font-medium px-3 py-2.5">Eficiência</th>
              <th className="text-center font-medium px-3 py-2.5">Atrasos</th>
              <th className="text-center font-medium px-3 py-2.5">Tendência</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((t) => (
              <tr key={t.name} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-4 py-2.5 font-medium text-foreground">{t.name}</td>
                <td className="text-center px-3 py-2.5">{t.routes}</td>
                <td className="text-center px-3 py-2.5">{t.avgTime}</td>
                <td className="text-center px-3 py-2.5">
                  <span className={`font-semibold ${efficiencyColor(t.efficiency)}`}>{t.efficiency}%</span>
                </td>
                <td className="text-center px-3 py-2.5">
                  {t.delays > 0 ? (
                    <span className="text-destructive font-medium">{t.delays}</span>
                  ) : (
                    <span className="text-success">0</span>
                  )}
                </td>
                <td className="px-3 py-2.5 flex justify-center">{trendIcons[t.trend as keyof typeof trendIcons]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

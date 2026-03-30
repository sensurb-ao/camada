import { Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function SuperAdminSettings() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground">Configurações da Plataforma</h1>
        <p className="text-xs text-muted-foreground">
          Parâmetros globais do sistema Sensurb
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Segurança</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xs">MFA obrigatório para Super Admin</Label>
                <p className="text-[10px] text-muted-foreground">Conforme regra A-07</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xs">Bloqueio após 5 tentativas</Label>
                <p className="text-[10px] text-muted-foreground">30 minutos — regra A-09</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Timeout de sessão (horas)</Label>
              <Input type="number" defaultValue={8} className="h-9 text-xs" />
              <p className="text-[10px] text-muted-foreground">Regra A-10: padrão 8h</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Dados e Retenção</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs">Latência máxima de sensores (segundos)</Label>
              <Input type="number" defaultValue={30} className="h-9 text-xs" />
              <p className="text-[10px] text-muted-foreground">Regra S-06: máx 30s</p>
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Limiar de alerta crítico (%)</Label>
              <Input type="number" defaultValue={90} className="h-9 text-xs" />
              <p className="text-[10px] text-muted-foreground">Regra S-07: notificar acima deste nível</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xs">Retenção pós-cancelamento</Label>
                <p className="text-[10px] text-muted-foreground">90 dias — regra T-04</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

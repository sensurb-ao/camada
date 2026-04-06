
## Plano de Implementação

### 1. FUNCIONÁRIO
- Expandir funcionalidades (mais dados operacionais na dashboard)
- Adicionar botão de logout

### 2. ADMIN
- Adicionar botão de logout (fora da topbar, na sidebar)
- Criar página de Notificações completa (histórico de todas as notificações/alertas)

### 3. SUPER ADMIN
- **Entidades**: Ao criar tenant, gerar credenciais (senha automática); ver detalhes com opção de regenerar senha; monitorar status de pagamento
- **Remover redundância**: Unificar "Entidades" e "Gestão de Entidades" num único fluxo
- **Planos e Contratos**: Permitir edição, criação de novos planos e definição de directrizes
- **Activar dropdown de notificações** na topbar
- **Configurações**: Activar todas as funcionalidades existentes (Identidade, Acesso, Parâmetros, Integrações, Notificações)
- **Cobrança**: Módulo de monitoramento de pagamentos dos tenants
- **Navegação entre perfis**: Botões para alternar entre perfis na plataforma

### Ficheiros a modificar/criar:
- `src/pages/employee/Dashboard.tsx` - expandir
- `src/components/employee/EmployeeSidebar.tsx` - logout
- `src/components/AppSidebar.tsx` - logout no Admin
- `src/pages/admin/Notificacoes.tsx` - nova página
- `src/pages/super-admin/Entities.tsx` - refatorar com credenciais
- `src/pages/super-admin/Plans.tsx` - CRUD de planos
- `src/pages/super-admin/Settings.tsx` - activar funcionalidades
- `src/pages/super-admin/Billing.tsx` - módulo de cobrança
- `src/components/super-admin/SuperAdminSidebar.tsx` - navegação entre perfis
- `src/components/super-admin/SuperAdminHeader.tsx` - dropdown notificações
- `src/App.tsx` - novas rotas

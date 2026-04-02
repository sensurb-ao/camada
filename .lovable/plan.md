
## Plano de Refatoração — Super Admin Dashboard

### 1. Corrigir conceito de Tenant
- Tenant = empresa de recolha → gere credenciais dos seus colaboradores
- Ajustar terminologia e fluxos nas páginas existentes

### 2. Refatorar Configurações → "Centro de Comando de Identidade Corporativa"
Página com navegação por tabs:
- **Identidade Corporativa**: Branding/White-label, Perfil da Entidade, Customização de Fluxos
- **Gestão de Acesso**: Geração de credenciais de primeiro acesso, Monitorização de ativação
- **Parâmetros do Sistema**: Configurações globais, segurança, regras de negócio
- **Integrações Externas**: Dashboard de integrações, Configuração de APIs
- **Notificações e Alertas**: Centro de notificações, canais e destinatários

### 3. Topbar fixa e alinhada
- Tornar header sticky/fixed
- Mover perfil/user e tema para posições adequadas
- Alinhamento preciso com sidebar
- Pesquisa global funcional

### 4. Breadcrumbs em todas as páginas Super Admin
- Componente de breadcrumb reutilizável
- Hierarquia: Super Admin > Página atual

### 5. Gestão de Entidades (RF1, RF2, RF3)
- CRUD completo de entidades subsidiárias
- Atribuição de Super Admins a entidades
- Interface de Delegação de Autoridade (DoA)

### 6. Módulo de Cobrança
- Secção dedicada na sidebar
- Gestão de planos dos tenants
- Status de pagamento, upgrade/downgrade

### Ficheiros a criar/editar:
- `src/pages/super-admin/Settings.tsx` — reescrita completa
- `src/pages/super-admin/Billing.tsx` — novo
- `src/pages/super-admin/Entities.tsx` — novo
- `src/components/super-admin/SuperAdminHeader.tsx` — refatorar topbar
- `src/components/super-admin/SuperAdminSidebar.tsx` — adicionar novos itens
- `src/components/super-admin/SuperAdminBreadcrumb.tsx` — novo
- `src/layouts/SuperAdminLayout.tsx` — integrar breadcrumbs, header fixo
- `src/App.tsx` — novas rotas
- Páginas existentes do Super Admin — adicionar breadcrumbs

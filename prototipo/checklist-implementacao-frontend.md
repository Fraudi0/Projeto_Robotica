# Checklist de Implementação Frontend (Baseado no Protótipo)

## Escopo
- Objetivo: transformar o protótipo HTML/CSS/JS em implementação final de frontend (React) sem desvio de governança.
- Fora do escopo: codificação final neste documento.

## Rastreabilidade
- SPEC principal: `specs/001-cadastro-membros-torneios/spec.md`
- PLAN principal: `plans/001-plan-cadastro-membros-torneios.md`
- TASKS principais: `tasks/001-tasks-cadastro-membros-torneios.md`
- TASKS de segurança: `tasks/003-tasks-seguranca-e-observabilidade.md`
- TASKS de membros: `tasks/004-tasks-gestao-de-membros.md`
- TASKS de torneios: `tasks/005-tasks-torneios-e-relatorios.md`
- TASKS de integração/operação: `tasks/006-tasks-integracao-e-operacao.md`
- Protótipo base: `prototipo/index.html`, `prototipo/styles.css`, `prototipo/script.js`

## Pré-implementação (Gate)
- [ ] Validar se `code`, `message`, `details` está mapeado no contrato de erro (T008).
- [ ] Confirmar matriz de perfil aplicada no frontend:
  - [ ] Administrador: acesso total de visualização e edição.
  - [ ] Membro: edição apenas dos próprios dados.
  - [ ] Visualizador: somente visualização de tabelas de torneio.
- [ ] Confirmar que integração MVP local usa adaptador local (não endpoint externo real).
- [ ] Confirmar estratégia de cache de leitura no backend (TTL + invalidação em escrita) para refletir estados na UI.

## Checklist de UI por módulo

### Módulo Dashboard
- [ ] Implementar Topbar com título, ID da equipe e CTA principal.
- [ ] Implementar navegação com estado ativo visual em azul.
- [ ] Implementar cards de métricas com valores mono.
- [ ] Garantir responsividade mobile/desktop sem scroll horizontal.

### Módulo Filtro e Formulário
- [ ] Implementar formulário com campos do protótipo (nome, matrícula, função, perfil).
- [ ] Aplicar foco com borda azul + anel sutil.
- [ ] Garantir labels visíveis (não apenas placeholders).
- [ ] Integrar validação de frontend com regras de backend (T009/T011).

### Módulo Equipes e Status
- [ ] Implementar cards de equipe com avatar e categoria.
- [ ] Implementar badges de status: aguardando, em andamento, eliminado, campeão, inativo.
- [ ] Implementar barra de pontuação com animação de preenchimento.
- [ ] Não depender só de cor para significado (texto sempre presente).

### Módulo Tabela de Torneios
- [ ] Implementar tabela com colunas: torneio, categoria, status, pontuação.
- [ ] Aplicar hover por linha com feedback sutil.
- [ ] Implementar estado de loading com spinner.
- [ ] Implementar estado de placeholder com skeleton/shimmer.

### Módulo Feedback e Notificações
- [ ] Implementar toasts com entrada lateral para 3 tipos (sucesso, aviso, erro).
- [ ] Garantir `aria-live` para mensagens relevantes.
- [ ] Implementar confirmação visual de ação com bounce no botão.

## Design System (tokens)
- [ ] Aplicar paleta oficial em tokens (navy/blue, teal/amber/purple, semânticas).
- [ ] Aplicar escala de espaçamento de 4 a 32 px.
- [ ] Aplicar raios: 4px tags, 8px botões, 12px cards, 20px badges, 50% avatar.
- [ ] Usar tipografia com pesos 400/700 e escala de 22/18/14/12 + mono.

## Acessibilidade e UX
- [ ] Garantir contraste mínimo AA em textos e elementos interativos.
- [ ] Garantir navegação por teclado (focus-visible em links, botões e campos).
- [ ] Garantir alvo mínimo de clique de 44x44 px.
- [ ] Garantir suporte a `prefers-reduced-motion`.
- [ ] Garantir ordem semântica de headings e uso de `aria-label`/`aria-live`.

## Movimento e performance
- [ ] Entradas de tela com fade + slide (300ms ease).
- [ ] Toasts com slide lateral (250ms).
- [ ] Bounce apenas em confirmação de ação.
- [ ] Spinner para loading e shimmer para placeholders.
- [ ] Evitar animações em propriedades pesadas de layout.

## Integração com dados (sem codar aqui)
- [ ] Mapear componentes de UI para endpoints OpenAPI (T001/T002).
- [ ] Definir estados UI por resposta de API (sucesso, erro padrão, vazio, loading).
- [ ] Mapear regras de autorização por rota/componente (T007).
- [ ] Mapear eventos auditáveis de ações críticas (T016).

## Critérios de pronto (Definition of Done)
- [ ] Cada item de UI rastreado a task canônica.
- [ ] Nenhuma tela/fluxo fora de escopo da SPEC 001.
- [ ] Evidências de validação de acessibilidade e responsividade.
- [ ] Evidências de aderência ao design system do protótipo.
- [ ] Checklist revisado e aprovado antes de iniciar codificação final.

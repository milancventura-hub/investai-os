-- ============================================================
-- InvestAI OS — Seed inicial
-- Execute APÓS o schema.sql
-- ============================================================

-- Status das áreas
INSERT INTO status_areas (area, status) VALUES
  ('produto',    'atencao'),
  ('tech',       'ok'),
  ('dados_ia',   'atencao'),
  ('marketing',  'critico'),
  ('financeiro', 'atencao'),
  ('juridico',   'critico'),
  ('operacoes',  'atencao')
ON CONFLICT (area) DO NOTHING;

-- Tarefas — Produto (Alta prioridade)
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('produto', 'Implementar login funcional end-to-end', 'alta', 'pendente'),
  ('produto', 'Integrar Chat IA com LLM real', 'alta', 'pendente'),
  ('produto', 'Personalização por perfil de risco', 'media', 'pendente'),
  ('produto', 'Push notifications (Web Push API)', 'media', 'pendente'),
  ('produto', 'Domínio próprio no Vercel', 'media', 'pendente'),
  ('produto', 'Onboarding interativo para novos usuários', 'baixa', 'pendente');

-- Tarefas — Tech
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('tech', 'Conectar frontend ao POST /auth/login', 'alta', 'pendente'),
  ('tech', 'Persistir JWT no localStorage e incluir nas requisições', 'alta', 'pendente'),
  ('tech', 'Criar endpoint POST /chat no backend (proxy LLM)', 'alta', 'pendente'),
  ('tech', 'Implementar refresh automático do JWT', 'media', 'pendente'),
  ('tech', 'Adicionar email transacional (Resend ou SendGrid)', 'media', 'pendente'),
  ('tech', 'Implementar rate limiting no endpoint /chat', 'media', 'pendente'),
  ('tech', 'Ativar Vercel Analytics', 'baixa', 'pendente'),
  ('tech', 'Configurar UptimeRobot para monitorar backend', 'baixa', 'pendente');

-- Tarefas — Dados & IA
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('dados_ia', 'Integrar Claude API no endpoint /chat', 'alta', 'pendente'),
  ('dados_ia', 'Injetar contexto do usuário no system prompt', 'alta', 'pendente'),
  ('dados_ia', 'Armazenar histórico de chat por sessão no banco', 'media', 'pendente'),
  ('dados_ia', 'Integrar API do BCB para dados macro (Selic, IPCA)', 'media', 'pendente'),
  ('dados_ia', 'Cache de respostas frequentes do Chat IA', 'baixa', 'pendente'),
  ('dados_ia', 'Análise de sentimento de notícias para ajuste de score', 'baixa', 'pendente');

-- Tarefas — Marketing
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('marketing', 'Criar conta no Instagram (@investai.app)', 'alta', 'pendente'),
  ('marketing', 'Criar página no LinkedIn (InvestAI)', 'alta', 'pendente'),
  ('marketing', 'Publicar os 3 primeiros posts no Instagram', 'alta', 'pendente'),
  ('marketing', 'Gravar Reel demonstrando o app', 'alta', 'pendente'),
  ('marketing', 'Criar grupo beta no WhatsApp', 'media', 'pendente'),
  ('marketing', 'Definir identidade visual (paleta, fontes, templates)', 'media', 'pendente'),
  ('marketing', 'Criar banco de 10 roteiros de Reels educativos', 'media', 'pendente');

-- Tarefas — Financeiro
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('financeiro', 'Verificar plano atual do Railway e custo real', 'alta', 'pendente'),
  ('financeiro', 'Configurar alerta de billing no Railway', 'alta', 'pendente'),
  ('financeiro', 'Definir hard limit de gastos na API do LLM', 'alta', 'pendente'),
  ('financeiro', 'Abrir CNPJ antes de ter receita', 'media', 'pendente'),
  ('financeiro', 'Abrir conta PJ em banco digital', 'media', 'pendente'),
  ('financeiro', 'Registrar domínio investai.com.br', 'media', 'pendente');

-- Tarefas — Jurídico
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('juridico', 'Redigir Termos de Uso', 'alta', 'pendente'),
  ('juridico', 'Redigir Política de Privacidade (LGPD)', 'alta', 'pendente'),
  ('juridico', 'Publicar Termos e PP na screen-sobre do app', 'alta', 'pendente'),
  ('juridico', 'Adicionar disclaimer financeiro em todas as telas de análise', 'alta', 'pendente'),
  ('juridico', 'Adicionar checkbox de aceite no cadastro', 'alta', 'pendente'),
  ('juridico', 'Pesquisar disponibilidade da marca InvestAI no INPI', 'media', 'pendente'),
  ('juridico', 'Depositar pedido de registro de marca no INPI', 'media', 'pendente');

-- Tarefas — Operações
INSERT INTO tarefas (area, titulo, prioridade, status) VALUES
  ('operacoes', 'Ativar Vercel Analytics (gratuito)', 'alta', 'pendente'),
  ('operacoes', 'Configurar UptimeRobot para monitorar backend Railway', 'alta', 'pendente'),
  ('operacoes', 'Criar planilha de controle financeiro mensal', 'media', 'pendente'),
  ('operacoes', 'Criar conta InvestAI no Supabase para o OS', 'media', 'concluido');

-- Bugs iniciais
INSERT INTO bugs (descricao, severidade, status) VALUES
  ('Login não persiste sessão — usuário é deslogado ao fechar o app', 'alta', 'aberto'),
  ('Chat IA retorna resposta mockada em vez de chamar LLM real', 'alta', 'aberto'),
  ('screen-openfinance renderiza tela vazia sem feedback ao usuário', 'media', 'aberto'),
  ('Pull-to-refresh ocasionalmente não para o spinner após dados carregarem', 'baixa', 'aberto');

-- Reunião de Kickoff
INSERT INTO reunioes (data, tipo, conteudo) VALUES
  ('2026-06-15', 'kickoff',
'## Kickoff do Sistema Operacional — 2026-06-15

### Estado da empresa hoje

**Produto**
- MVP técnico funcional com dados reais da B3
- 20+ telas implementadas, PWA instalável em iOS e Android
- Login em bypass (não funcional para usuários reais)
- Chat IA com UI pronta mas sem LLM integrado

**Tecnologia**
- Frontend: Vercel (estável) — https://investai-web.vercel.app/
- Backend: Railway (estável) — https://investai-production-eea1.up.railway.app
- Repositório: https://github.com/milancventura-hub/InvestAI

**Situação geral**
- Zero usuários externos
- Zero receita
- Zero presença em redes sociais
- Custos: ~R$0 (free tiers)
- Maior risco: jurídico (sem termos de uso)

### Prioridades para a próxima semana

1. Implementar login funcional end-to-end
2. Redigir Termos de Uso e Política de Privacidade
3. Criar conta no Instagram e LinkedIn');

-- Decisões iniciais
INSERT INTO decisoes (area, decisao, motivo, impacto, data) VALUES
  ('tech', 'Construir como PWA em vez de app nativo', 'Velocidade de desenvolvimento, sem App Store, atualizações instantâneas', 'Sem custo de publicação, mas sem acesso a algumas APIs nativas', '2026-03-01'),
  ('tech', 'HTML/CSS/JS puro no frontend (sem framework)', 'Solo founder, evitar overhead de build tools, arquivo único facilita deploy', 'index.html com ~10.500 linhas — difícil de modularizar no futuro', '2026-03-01'),
  ('tech', 'Railway para backend (não AWS/GCP)', 'Baixo custo, zero DevOps para solo founder, PostgreSQL incluído', 'Vendor lock-in leve, mas aceitável no estágio atual', '2026-04-01'),
  ('tech', 'JWT no localStorage para autenticação', 'Backend stateless, fácil de implementar', 'Risco XSS — considerar httpOnly cookies na Fase 2', '2026-03-20'),
  ('produto', 'Bypass de login no MVP', 'Agilizar testes e demonstrações sem barreira de cadastro', 'Não há usuários reais separados, impossível personalizar por usuário', '2026-04-15'),
  ('produto', 'Focar apenas na B3 no MVP', 'Mercado brasileiro mais familiar, dados mais acessíveis', 'Escopo reduzido, mas mais profundidade no nicho', '2026-03-15'),
  ('produto', 'Priorizar Chat IA como próximo desenvolvimento', 'Principal diferencial percebido pelo usuário e mais difícil de copiar', 'Requer integração com LLM (custo de API), mas alto valor percebido', '2026-06-15');

-- Notas por área
INSERT INTO notas (area, conteudo) VALUES
  ('produto', 'PWA instalável, 20+ telas funcionais. MVP técnico concluído. Próximo passo: login real + Chat IA com LLM.'),
  ('tech', 'Stack: Vercel (frontend) + Railway + PostgreSQL (backend). Arquivo único index.html (~10.500 linhas). Backend TypeScript com Express, JWT, Anthropic SDK já instalado.'),
  ('dados_ia', 'Score IA de ativos baseado em indicadores fundamentalistas (P/L, ROE, DY, etc.). Pipeline de dados da B3 funcional. Chat IA precisa de integração com Claude API ou OpenAI.'),
  ('marketing', 'Nenhum canal ativo ainda. Meta Fase 1: presença no Instagram e LinkedIn com conteúdo educativo sobre análise de ações.'),
  ('financeiro', 'Custo atual ~R$0 (Vercel free + Railway free). Sem receita. Modelo futuro: freemium R$29/mês premium.'),
  ('juridico', 'CRÍTICO: sem termos de uso, sem política de privacidade, sem disclaimers formais. Bloqueante para ter usuários reais.'),
  ('operacoes', 'Solo founder. Rotina: seg (planejamento), ter-qui (desenvolvimento), sex (review + atualizar OS). Sáb opcional (marketing).')
ON CONFLICT (area) DO UPDATE SET conteudo = EXCLUDED.conteudo;

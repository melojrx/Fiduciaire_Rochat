# Plano de Implementação: Landing Page Fiduciaire Rochat & Associés (Vue 3 + Tailwind + GSAP)

Olá! Como combinado, aqui está o plano de ataque **passo a passo** para transformarmos as especificações (PRD, Tech Spec e o guia de UI Cinematográfica `gemini.md`) em código real, robusto e escalável. 

Este plano foi desenhado com o mindset de um Desenvolvedor Sênior: vamos focar em fundações sólidas primeiro, garantindo a arquitetura fluida, componentização inteligente e, por fim, o polimento das animações que darão o aspecto de "obra de arte digital" exigido.

---

## Fase 1: Setup da Fundação e Infraestrutura
**Objetivo:** Preparar o terreno com a stack definida (Vue 3, Vite, Tailwind, TS).

1. **Inicialização do Projeto Vite:**
   - Rodar o scaffold do Vite (`vue-ts`).
   - Limpar o boilerplate padrão (`App.vue`, `style.css`).
2. **Setup do Tailwind CSS (Design System Mapeado):**
   - Instalar e configurar `tailwindcss`, `postcss`, `autoprefixer`.
   - Editar o `tailwind.config.ts` injetando todas as cores (**Navy Blue #1A3A5C** como primária e **Gold #C8A951** como acento secundário).
   - Inserir as fontes: `Playfair Display` (serifada institucional para títulos) e `Inter` (sans-serif para leitura moderna nas descrições e inputs).
3. **Padrão de Pastas:**
   - Criar `src/components/{ui, layout, sections}`, `src/composables`, `src/stores`, `src/locales` e `src/types`.
4. **Instalação das Base Libraries:**
   - Vue Router (SPA routing hook e anchor jumping), Pinia (Store), Vue I18n (Inglês e Francês).
   - Configurar o `i18n.ts` inicial com chaves `fr` (Primária) e `en` para o Navbar.

---

## Fase 2: Padrões Cinematográficos ("Organic Research")
**Objetivo:** Injetar nosso DNA visual de design suíço premium, validando o `gemini.md`.

1. **Tipografia Fluida e Reset Universal:**
   - Na camada base do Tailwind, configurar classes de tamanho fluido via CSS Variables com a função `clamp()`. Exemplo: o H1 escala macio do iPhone SE direto para um monitor de 32 polegadas.
2. **Noise Overlay e Glassmorphism:**
   - Injetar no root da aplicação ou `body` um SVG Base64 de ruído estático em 3.5% de opacidade, e garantir em tokens os efeitos de vidro desbotado (`backdrop-blur`).
3. **Motor de Sentido (GSAP + Lenis):**
   - Instalar `gsap` (para transições milimétricas) e `lenis` (scroll amanteigado hiper fluido).
   - Implementar os `composables`: `useLenis.ts` (gerenciamento do scroll de fundo) e o `useScrollReveal.ts` (uma função reutilizável que varre elementos e anima-os aparecendo *de baixo para cima* conforme entram na tela).

---

## Fase 3: A Arquitetura Modular Base (UI e Layout)
**Objetivo:** Construir as peças de Legos (componentes core) atômicos.

1. **Os Artefatos Base (Tokens Físicos):**
   - Construir o `<BaseButton>` (com suporte à cor dourada ou ghost com bordas suaves, e ícones Phosphor).
   - Construir o indicativo técnico `<SectionLabel>` (`font-mono` minúsculo, que precede títulos gigantes).
2. **O Menu "Ilha Flutuante" (`AppNavbar.vue`):**
   - Construir o navbar no formato pílula. 
   - Lógica do observer: ao carregar é 100% transparente sobre o topo da imagem *hero*. Ao rolar para baixo, transiciona pra um botão glassmorfico fixo e visível, encolhendo suavemente.
   - Navegação voltada pros polegares no modo mobile (CTA concentrado na parte inferior).
3. **O Rodapé (`AppFooter.vue`):**
   - Fundo em Navy pesado, linha divisória discreta. Borda superior macia `rounded-t-[4rem]`.

---

## Fase 4: O Corpo e as Seções (Sections)
**Objetivo:** Transformar conteúdo textual do cliente no fluxo vertical. Onde a "mágica" atua. Todos baseados num setup Mobile-First.

1. **Hero Section ("O Plano de Abertura"):**
   - Tag de altura: `100dvh` (Viewport dinâmico que ignora as barras de tarefas de navegadores no celular).
   - Imagem de alta qualidade de montanha cinzenta/suíça base com layer gradient que puxa as cores para o Navy na base. Texto massivo (`Playfair Italic` mesclado com `Inter Bold`) em *Staggering Fade-up* do GSAP.
2. **About Section / Manifesto ("Filosofia"):**
   - Contraste agressivo. Uma frase sobre "escritório padrão" neutra, e a frase da *Fiduciaire Rochat* massiva. Elemento assimétrico de parallax com uma foto da equipe ou selos institucionais (OREF / ASR).
3. **Services Section ("Artefatos Funcionais"):**
   - Cuidar da seção que lida com Contabilidade, Impostos, TVA (VAT), Salários etc.
   - Grid usando o sistema Tailwind de colunas, contendo ServiceCards com hover de iluminação (um brilho interno dourado hiper suave) em cada bloco para feedback visual de clique.
4. **Why Choose Us e Avaliações:**
   - Implementar o `<StatCounter>` usando as lógicas do contador de números automáticos da GSAP ao rolar a página para a sessão de credibilidade (+15 anos).
   - Testemunhos num carrossel infinito, sem quebra, horizontal no mobile e tridimensional estático no desktop.

---

## Fase 5: Negócios e Back-end (Sem Backend)
**Objetivo:** Lógica pesada invisível. Validações e leads.

1. **Contato e Google Maps (`ContactSection`):**
   - Em vez do design estático, a visão terá embed do mapa Google oficial à esquerda (`iframe`) focado em Lausanne, e o `<form>` focado à direita.
2. **A Blindagem do Formulário (VeeValidate + Zod):**
   - Tipar rigorosamente todos os campos (com e-mail válido regex, exigindo nome, dropdown enumerado em tipos de serviços do escritório). 
   - Feedback em tempo real pra cada erro do campo abaixo do contorno do form (linha vermelha discreta) para evitar a frustração do usuário ao dar Submit na página no vazio.
3. **Comunicação por EmailJS:**
   - Atar o processo diretamente do client-side do portal, usando o EmailJS via API keys protegidas no arquivo `.env`, mostrando spinner carregando no botão da firma até emitir "Sucesso".

---

## Fase 6: Adequação Institucional e Leis Suíças (nFADP)
**Objetivo:** Proteger os leads, os usuários e a própria agência digital. 

1. **Componente de Consentimento (`CookieBanner`):**
   - Criar uma caixa não invasiva e modal para gestão de "Aceitar Tudo", "Recusar não Essenciais", integrado localmente num LocalStorage ou State.
2. **Gatilho de Analytics Condicional:**
   - Construir o roteiro seguro do Google Analytics 4 para ser injetado **apenas e rigorosamente** caso o cookie principal de acompanhamento for aceito.
3. **Links Legais:**
   - Adicionar rotas básicas pre-alocadas no footer (Termos de serviço, Privacidade e Notice Legale) baseadas na lei Federal Revisada de Proteção de Dados (nFADP/nLPD).

---

## Fase 7: SEO Institucional e Qualidade C/I
**Objetivo:** Rumo às notas máximas (Lighthouse +90/90/90).

1. **Acessibilidade e Semântica:**
   - Inserir tags HTML5 coerentes (`<main>`, `<section>`, as famosas "skip to main links" e `aria-label`). Teste agressivo com tabbing de teclado e leitores de tela rudimentares.
2. **Meta Tags de Categoria:**
   - Incluir uso de `@unhead/vue` para popular as Tags `H1/H2` e as descrições `Meta` focadas no SEO Local (e.g. *Fiduciaire Lausanne*, *Déclaration Fiscale Vaud*).
   - Colocar explicitamente o Schema.org Script via arquivo JSON no final do HTML descrevendo a Rochat como "AccountingService", vital pros resultados orgânicos Google.
3. **Testes Estáticos Finais (Smoke Tests e E2E Playwright):**
   - Instalar baterias em cima das validações i18n FR/EN (se estão completas), clickthrough nos redirecionamentos e verificação da build (rollup minimalista sem excesso de chunks de JS). 
   - *Go / No Go!* com a equipe.

---

### Verificação do Plano
Iremos validar estas implementações localmente usando `npm run dev` e os validadores nativos do ESLint, além dos testes interativos da interface (clique, hover, scroll). Todas as animações exigem validação cruzada no Chrome (`Desktop`) e Safari (`iOS Mobile`) para garantir ausência de gaguejo nas animações de glassmorphism.

### Resumo do Fluxo do Desenvolvedor
Como Sênior, eu sempre executarei nesta ordem: **"Fundamento de Dados → Estrutura HTML/Semântica → Estilos Tailwind Fluídos → GSAP Animação → Testes de Erro"**. Cada componente terá single-responsibility (responsabilidade única) e o código precisará ser legível o suficiente para que, em 2030, outro desenvolvedor saiba perfeitamente onde alterar de "15 anos" para "20 anos de mercado" sem sujar as lógicas criadas.

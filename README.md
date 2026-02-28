<div align="center">
  <br/>
  <h1>Fiduciaire Rochat & Associés</h1>
  <p><strong>Landing page institutional bilíngue (FR/EN) para empresa de contabilidade suíça</strong></p>
  <br/>

  ![Vue 3](https://img.shields.io/badge/Vue-3.5-brightgreen?logo=vue.js&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-6-blueviolet?logo=vite&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
  ![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?logo=greensock&logoColor=white)
  ![License](https://img.shields.io/badge/License-Proprietary-lightgrey)

  <br/>
  <img src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=1200&h=400" alt="Preview do projeto" style="border-radius: 12px; max-width: 100%;"/>
  <br/><br/>
  
</div>

---

## 📋 Visão Geral

Landing page de alto padrão institucional desenvolvida para a **Fiduciaire Rochat & Associés SA**, empresa de contabilidade e auditoria com sede em Lausanne, Suíça. O projeto entrega uma experiência visual cinematográfica com animações GSAP, scroll suave Lenis e suporte bilingue Francês/Inglês em conformidade com a legislação suíça de proteção de dados (**nFADP/nLPD**).

### Objetivos do projeto
- Converter visitantes (PMEs, independentes, expatriados) em leads qualificados
- Comunicar autoridade institucional com design premium e identidade visual rigorosa
- Alcançar notas **Lighthouse 90+** em Performance, Acessibilidade e SEO
- Cumprir a legislação suíça de proteção de dados (RGPD/nFADP)

---

## ⚡ Stack Técnica

| Categoria | Tecnologia | Versão |
|-----------|-----------|--------|
| **Framework** | Vue.js | 3.5 |
| **Build Tool** | Vite | 6.1 |
| **Tipagem** | TypeScript | 5.7 |
| **Estilos** | Tailwind CSS | v4 |
| **Animações** | GSAP + ScrollTrigger | 3.12 |
| **Scroll suave** | Lenis (@studio-freight) | 1.0 |
| **Internacionalização** | Vue I18n | 10.0 |
| **Forms & Validação** | VeeValidate + Zod | 4.15 / 3.24 |
| **Estado global** | Pinia | 2.3 |
| **Roteamento** | Vue Router | 4.5 |
| **SEO / Head** | @unhead/vue | 1.11 |
| **Ícones** | Phosphor Icons (Vue) | 2.1 |
| **Emails** | EmailJS Browser | 4.4 |

---

## 🗂 Estrutura do Projeto

```
fiduciaire-rochat-landing/
│
├── index.html                     # Entry point + Schema.org JSON-LD
├── vite.config.ts                 # Vite + Tailwind plugin + path aliases
├── tsconfig.json
│
├── src/
│   ├── main.ts                    # Bootstrap: Vue, Router, Pinia, I18n, Head
│   ├── App.vue                    # Root component
│   │
│   ├── assets/
│   │   └── styles/
│   │       └── main.css           # Design system: tokens CSS, fluid type, noise overlay
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppNavbar.vue      # Navbar pílula: transparente → glassmorphism no scroll
│   │   │   ├── AppFooter.vue      # Footer em navy com accreditations e legal links
│   │   │   └── AppLayout.vue      # Container root: injeta todas as seções
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.vue    # 100dvh, GSAP stagger, imagem + gradient navy
│   │   │   ├── AboutSection.vue   # Manifesto bilateral + foto com quote overlay
│   │   │   ├── ServicesSection.vue# Grid 3 colunas com hover glow cards
│   │   │   ├── WhyUsSection.vue   # Stats animados GSAP + grid fundo navy
│   │   │   ├── TestimonialsSection.vue # Carrossel snap-scroll mobile / grid desktop
│   │   │   └── ContactSection.vue # Formulário Zod + Google Maps embed
│   │   │
│   │   └── ui/
│   │       ├── BaseButton.vue     # Botão multi-variante (primary, accent, outline, ghost)
│   │       ├── BaseInput.vue      # Input com label flutuante e estado de erro
│   │       ├── BaseSelect.vue     # Select customizado com chevron SVG
│   │       ├── BaseTextarea.vue   # Textarea redimensionável com validação visual
│   │       ├── SectionLabel.vue   # Micro-label monospaced (e.g. "01 — SERVICES")
│   │       ├── StatCounter.vue    # Contador numérico animado via GSAP ScrollTrigger
│   │       ├── LanguageSwitcher.vue # Toggle FR/EN com persistência localStorage
│   │       └── CookieBanner.vue   # Banner RGPD/nFADP com injeção condicional GA4
│   │
│   ├── composables/
│   │   ├── useScrollReveal.ts     # GSAP ScrollTrigger reveal para [data-reveal]
│   │   └── useLenis.ts            # Inicialização e sync do Lenis com GSAP ticker
│   │
│   ├── locales/
│   │   ├── fr.ts                  # Todas as strings em Francês (idioma padrão)
│   │   └── en.ts                  # Todas as strings em Inglês
│   │
│   ├── plugins/
│   │   └── i18n.ts                # Configuração do Vue I18n
│   │
│   ├── router/
│   │   └── index.ts               # Vue Router (single page com anchor routing)
│   │
│   └── types/                     # Tipos TypeScript globais (se necessário)
│
├── .env.example                   # Template das variáveis de ambiente necessárias
├── .gitignore
└── IMPLEMENTATION_PLAN_Fiduciaire_Rochat.md
```

---

## 🎨 Design System

O design system é definido inteiramente em CSS variables no arquivo `src/assets/styles/main.css` via `@theme` do Tailwind v4.

### Paleta de Cores

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-primary` | `#1A3A5C` | Navy Institucional — CTA, títulos, fundo |
| `--color-accent` | `#C8A951` | Gold Suíço — destaques, hover, labels |
| `--color-surface` | `#F5F5F5` | Fundo de cards e inputs |
| `--color-text-primary` | `#1A1A1A` | Texto principal |
| `--color-text-muted` | `#6B7280` | Texto secundário e placeholders |

### Tipografia

| Token | Fonte | Uso |
|-------|-------|-----|
| `font-heading` | Playfair Display (serif) | Títulos H1–H3 |
| `font-body` | Inter (sans-serif) | Corpo de texto, labels, inputs |
| `font-mono` | JetBrains Mono | Section labels, badges, dados |

### Escala Tipográfica Fluida
Todos os tamanhos usam `clamp()` para escalar suavemente entre mobile e widescreen, sem media queries de tipografia.

---

## 🚀 Instalação e Execução

### Pré-requisitos
- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/fiduciaire-rochat-landing.git
cd fiduciaire-rochat-landing
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite `.env` com suas credenciais reais:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
VITE_GA4_ID=G-0000000000
```

### 4. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

### 5. Build de produção

```bash
npm run build
```

Os assets serão gerados em `dist/`.

### 6. Preview do build

```bash
npm run preview
```

---

## 🌐 Internacionalização (i18n)

O projeto suporta **Francês (FR)** e **Inglês (EN)**. O idioma padrão é o Francês, conforme o mercado alvo (Lausanne, Cantão de Vaud).

- Os arquivos de tradução estão em `src/locales/fr.ts` e `src/locales/en.ts`
- A preferência do usuário é armazenada em `localStorage` (chave `lang`)
- O `<html lang="">` é atualizado dinamicamente ao alternar idioma (acessibilidade)
- Para adicionar um novo idioma, crie o arquivo `src/locales/xx.ts` e adicione-o ao plugin em `src/plugins/i18n.ts`

---

## 📧 Configuração do EmailJS

O formulário de contato usa **[EmailJS](https://www.emailjs.com/)** para envio de e-mails diretamente do front-end, sem necessidade de backend.

1. Crie uma conta gratuita em [emailjs.com](https://www.emailjs.com/)
2. Configure um **Service** (Gmail, SMTP, etc.)
3. Crie um **Template** com as variáveis: `{{firstName}}`, `{{lastName}}`, `{{email}}`, `{{service}}`, `{{message}}`
4. Copie os IDs para o arquivo `.env`

Para ativar o envio real, descomente o bloco `emailjs.send()` em `src/components/sections/ContactSection.vue`.

---

## 🔒 Conformidade Legal (nFADP / RGPD)

Este projeto implementa os requisitos básicos da **Lei Federal Suíça Revisada sobre Proteção de Dados (nFADP)**, em vigor desde setembro de 2023:

- ✅ **CookieBanner** com opção de aceitar ou recusar cookies não essenciais
- ✅ **Google Analytics 4** injetado **apenas e somente se** o usuário aceitar os cookies
- ✅ **Schema.org** (JSON-LD) no `index.html` declarando o tipo `AccountingService`
- ✅ Links para **Política de Privacidade** e **Mentions Légales** no rodapé
- ✅ Formulário de contato com `<label>` acessível e campo de telefone opcional

> ⚠️ Para deploy em produção, substitua os links placeholder de `/privacy` e `/legal` por páginas reais com os textos jurídicos adequados ao direito suíço.

---

## ♿ Acessibilidade

- Link de "Skip to main content" visível ao foco por teclado
- Todos os inputs com `<label>` associado via `for`/`id`
- `aria-label` no hambúrguer do mobile e nos botões sem texto
- `lang` attribute no `<html>` atualizado dinamicamente
- Hierarquia de headings semântica (`h1` → `h2` → `h3`)
- Contraste WCAG AA garantido em todos os estados do Navbar

---

## 📈 SEO

- `<title>` e `<meta name="description">` gerenciados via `@unhead/vue`
- **Schema.org JSON-LD** tipo `AccountingService` com endereço, coordenadas GPS e área de serviço
- Imagens com atributo `alt` descritivo
- Estrutura semântica completa (`<header>`, `<main>`, `<section>`, `<footer>`, `<address>`, `<blockquote>`)

---

## 🤝 Contribuição

Este é um projeto **privado e proprietário**. Alterações são restritas à equipe de desenvolvimento autorizada. Para solicitar modificações, abra uma issue interna ou entre em contato com o responsável técnico.

---

## 📄 Licença

**Proprietary** — Todos os direitos reservados.  
© 2026 Fiduciaire Rochat & Associés SA, Lausanne, Suíça.

---

<div align="center">
  <sub>Desenvolvido com ♥ para a <strong>Fiduciaire Rochat & Associés SA</strong> — Lausanne, CH</sub>
</div>

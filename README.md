<div align="center">
  <br/>
  <h1>Fiduciaire Rochat &amp; Associés</h1>
  <p><strong>Bilingual (FR/EN) institutional landing page for a Swiss accounting firm</strong></p>
  <br/>

  ![Vue 3](https://img.shields.io/badge/Vue-3.5-brightgreen?logo=vue.js&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-6-blueviolet?logo=vite&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
  ![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?logo=greensock&logoColor=white)
  ![License](https://img.shields.io/badge/License-Proprietary-lightgrey)

  <br/>
</div>

---

## 📋 Overview

A premium institutional landing page built for **Fiduciaire Rochat & Associés SA**, an accounting and auditing firm based in Lausanne, Switzerland. The project delivers a cinematic visual experience with GSAP animations, smooth Lenis scrolling, and bilingual French/English support — in full compliance with Swiss data protection law (**nFADP/nLPD**).

### Project Goals
- Convert visitors (SMEs, freelancers, expats) into qualified leads
- Communicate institutional authority through premium design and a rigorous visual identity
- Achieve **Lighthouse 90+** scores in Performance, Accessibility, and SEO
- Comply with Swiss data protection legislation (GDPR / nFADP)

---

## ⚡ Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | Vue.js | 3.5 |
| **Build Tool** | Vite | 6.1 |
| **Typing** | TypeScript | 5.7 |
| **Styling** | Tailwind CSS | v4 |
| **Animations** | GSAP + ScrollTrigger | 3.12 |
| **Smooth Scroll** | Lenis (@studio-freight) | 1.0 |
| **Internationalization** | Vue I18n | 10.0 |
| **Forms & Validation** | VeeValidate + Zod | 4.15 / 3.24 |
| **State Management** | Pinia | 2.3 |
| **Routing** | Vue Router | 4.5 |
| **SEO / Head** | @unhead/vue | 1.11 |
| **Icons** | Phosphor Icons (Vue) | 2.1 |
| **Email** | EmailJS Browser | 4.4 |

---

## 🗂 Project Structure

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
│   │       └── main.css           # Design system: CSS tokens, fluid type, noise overlay
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppNavbar.vue      # Pill navbar: transparent → glassmorphism on scroll
│   │   │   ├── AppFooter.vue      # Navy footer with accreditations and legal links
│   │   │   └── AppLayout.vue      # Root container: composes all sections
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.vue    # 100dvh, GSAP stagger, image + navy gradient
│   │   │   ├── AboutSection.vue   # Bilateral manifesto + photo with quote overlay
│   │   │   ├── ServicesSection.vue# 3-column grid with hover glow cards
│   │   │   ├── WhyUsSection.vue   # GSAP-animated stats + navy background grid
│   │   │   ├── TestimonialsSection.vue # Snap-scroll carousel mobile / grid desktop
│   │   │   └── ContactSection.vue # Zod form + Google Maps embed
│   │   │
│   │   └── ui/
│   │       ├── BaseButton.vue     # Multi-variant button (primary, accent, outline, ghost)
│   │       ├── BaseInput.vue      # Input with floating label and error state
│   │       ├── BaseSelect.vue     # Custom select with SVG chevron
│   │       ├── BaseTextarea.vue   # Resizable textarea with visual validation
│   │       ├── SectionLabel.vue   # Monospaced micro-label (e.g. "01 — SERVICES")
│   │       ├── StatCounter.vue    # GSAP ScrollTrigger animated number counter
│   │       ├── LanguageSwitcher.vue # FR/EN toggle with localStorage persistence
│   │       └── CookieBanner.vue   # GDPR/nFADP banner with conditional GA4 injection
│   │
│   ├── composables/
│   │   ├── useScrollReveal.ts     # GSAP ScrollTrigger reveal for [data-reveal] elements
│   │   └── useLenis.ts            # Lenis initialization and sync with GSAP ticker
│   │
│   ├── locales/
│   │   ├── fr.ts                  # All strings in French (default language)
│   │   └── en.ts                  # All strings in English
│   │
│   ├── plugins/
│   │   └── i18n.ts                # Vue I18n plugin configuration
│   │
│   └── router/
│       └── index.ts               # Vue Router (single page with anchor routing)
│
├── .env.example                   # Environment variable template
├── .gitignore
└── README.md
```

---

## 🎨 Design System

The design system is defined entirely through CSS custom properties in `src/assets/styles/main.css` via Tailwind v4's `@theme` directive.

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#1A3A5C` | Institutional Navy — CTAs, headings, dark backgrounds |
| `--color-accent` | `#C8A951` | Swiss Gold — highlights, hover states, labels |
| `--color-surface` | `#F5F5F5` | Card and input backgrounds |
| `--color-text-primary` | `#1A1A1A` | Main body text |
| `--color-text-muted` | `#6B7280` | Secondary text and placeholders |

### Typography

| Token | Typeface | Usage |
|-------|----------|-------|
| `font-heading` | Playfair Display (serif) | H1–H3 headings |
| `font-body` | Inter (sans-serif) | Body text, labels, inputs |
| `font-mono` | JetBrains Mono | Section labels, badges, data |

> All type sizes use `clamp()` to scale fluidly between mobile and widescreen without breakpoint-based overrides.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/melojrx/Fiduciaire_Rochat.git
cd Fiduciaire_Rochat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
VITE_GA4_ID=G-0000000000
```

### 4. Start the development server

```bash
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

### 5. Production build

```bash
npm run build
```

Output will be in the `dist/` folder.

### 6. Preview the production build

```bash
npm run preview
```

---

## 🌐 Internationalization (i18n)

The project supports **French (FR)** and **English (EN)**. French is the default language, reflecting the primary target market (Lausanne, Canton of Vaud).

- Translation files are located in `src/locales/fr.ts` and `src/locales/en.ts`
- User preference is persisted in `localStorage` under the key `lang`
- The `<html lang="">` attribute is updated dynamically on language toggle (accessibility)
- To add a new language, create `src/locales/xx.ts` and register it in `src/plugins/i18n.ts`

---

## 📧 EmailJS Configuration

The contact form uses **[EmailJS](https://www.emailjs.com/)** to send emails directly from the frontend — no backend required.

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Set up a **Service** (Gmail, SMTP, etc.)
3. Create a **Template** using the variables: `{{firstName}}`, `{{lastName}}`, `{{email}}`, `{{service}}`, `{{message}}`
4. Copy the IDs into your `.env` file

To enable real email sending, uncomment the `emailjs.send()` block inside `src/components/sections/ContactSection.vue`.

---

## 🔒 Legal Compliance (nFADP / GDPR)

This project implements the baseline requirements of the **Swiss Federal Act on Data Protection (nFADP)**, in force since September 2023:

- ✅ **CookieBanner** with accept / reject options for non-essential cookies
- ✅ **Google Analytics 4** injected **only** when the user explicitly accepts cookies
- ✅ **Schema.org JSON-LD** in `index.html` declaring the `AccountingService` type
- ✅ Links to **Privacy Policy** and **Legal Notice** in the footer
- ✅ Contact form with accessible `<label>` elements and optional phone field

> ⚠️ For production deployment, replace the placeholder `/privacy` and `/legal` links with real pages containing the appropriate Swiss legal text.

---

## ♿ Accessibility

- Keyboard-focusable "Skip to main content" link at the top of the page
- All form inputs have associated `<label>` elements via `for`/`id`
- `aria-label` on the mobile hamburger button and icon-only controls
- `lang` attribute on `<html>` updated dynamically on locale switch
- Semantic heading hierarchy (`h1` → `h2` → `h3`)
- WCAG AA contrast ratios maintained across all Navbar states

---

## 📈 SEO

- `<title>` and `<meta name="description">` managed via `@unhead/vue`
- **Schema.org JSON-LD** (`AccountingService`) with address, GPS coordinates, and service area
- All images include descriptive `alt` attributes
- Full semantic HTML structure (`<header>`, `<main>`, `<section>`, `<footer>`, `<address>`, `<blockquote>`)

---

## 🤝 Contributing

This is a **private and proprietary** project. Changes are restricted to authorized development personnel. To request modifications, open an internal issue or contact the technical lead.

---

## 📄 License

**Proprietary** — All rights reserved.  
© 2026 Fiduciaire Rochat & Associés SA, Lausanne, Switzerland.

---

<div align="center">
  <sub>Built with care for <strong>Fiduciaire Rochat &amp; Associés SA</strong> — Lausanne, CH</sub>
</div>

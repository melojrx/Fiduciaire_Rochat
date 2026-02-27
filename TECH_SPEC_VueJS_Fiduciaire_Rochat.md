# Technical Specification — Vue.js Frontend
## Fiduciaire Rochat & Associés SA — Landing Page

---

**Document:** Technical Specification (Tech Spec)
**Project:** Professional Bilingual Landing Page — FR / EN
**Client:** Fiduciaire Rochat & Associés SA
**Vendor:** PJB Technology
**Author:** Junior Melo — Lead Developer
**Version:** 1.0
**Date:** 27/02/2026
**Status:** Ready for Development

---

## Table of Contents

1. [Technology Stack](#1-technology-stack)
2. [Project Architecture](#2-project-architecture)
3. [Design System](#3-design-system)
4. [Component Architecture](#4-component-architecture)
5. [Routing & i18n](#5-routing--i18n)
6. [Animation System](#6-animation-system)
7. [Form & Backend Integration](#7-form--backend-integration)
8. [SEO & Performance](#8-seo--performance)
9. [Accessibility (A11y)](#9-accessibility-a11y)
10. [Legal & Compliance (nFADP)](#10-legal--compliance-nfadp)
11. [Testing Strategy](#11-testing-strategy)
12. [Build & Deploy](#12-build--deploy)
13. [Acceptance Criteria — Technical](#13-acceptance-criteria--technical)

---

## 1. Technology Stack

### Core Framework

| Layer | Technology | Version | Justification |
|---|---|---|---|
| **Framework** | Vue.js | `^3.5` (Composition API) | Modern, reactive, TypeScript-native |
| **Build Tool** | Vite | `^6.x` | Sub-second HMR, ESM-native, best DX in 2026 |
| **Language** | TypeScript | `^5.x` | Type safety, IntelliSense, maintainability |
| **Routing** | Vue Router | `^4.x` | SPA & hash routing with scroll behavior |
| **State Management** | Pinia | `^3.x` | Lightweight, Composition API-native, Devtools support |
| **i18n** | Vue I18n | `^10.x` | Bilingual FR/EN, lazy-loaded locale files |

### Styling & Animation

| Layer | Technology | Version | Justification |
|---|---|---|---|
| **CSS Architecture** | Vanilla CSS + CSS Custom Properties | — | Full control, no dependency, institutional look |
| **Animation** | GSAP (GreenSock) | `^3.12` | ScrollTrigger, stagger, cinematic precision |
| **Smooth Scroll** | Lenis | `^2.x` | Butter-smooth scroll for premium feel |
| **Icons** | Phosphor Icons (Vue) | `^2.x` | Lightweight, consistent, tree-shakable |
| **Fonts** | Google Fonts CDN | — | Playfair Display (headings) + Inter (body) |

### Forms & Integrations

| Layer | Technology | Justification |
|---|---|---|
| **Form Validation** | VeeValidate + Zod | Schema-based validation, TypeScript-safe |
| **HTTP Client** | Axios | Typed interceptors, error handling |
| **Email Service** | EmailJS or Resend.com | Serverless form submission without backend |
| **Cookie Consent** | Cookiebot SDK | nFADP compliance; conditionally loads GA |
| **Analytics** | Google Analytics 4 (GA4) | Loaded only after explicit cookie consent |
| **Maps** | Google Maps JavaScript API (embed fallback) | Interactive map, Lausanne address |

### Code Quality

| Tool | Purpose |
|---|---|
| ESLint + `@typescript-eslint` | Linting: enforce code style |
| Prettier | Formatting: consistent code style |
| Husky + lint-staged | Pre-commit hooks: block bad commits |
| Vitest | Unit testing |
| Playwright | E2E testing (cross-browser) |
| Lighthouse CI | Automated performance regression guard |

---

## 2. Project Architecture

```
fiduciaire-rochat/
│
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── logo.svg
│       ├── logo.png
│       └── og-image.jpg              # Open Graph image (1200×630)
│
├── src/
│   ├── main.ts                        # App entry point
│   ├── App.vue                        # Root component + layout shell
│   │
│   ├── assets/
│   │   ├── styles/
│   │   │   ├── _tokens.css            # Design tokens (colors, spacing, type)
│   │   │   ├── _typography.css        # Font faces, fluid type scale
│   │   │   ├── _animations.css        # CSS keyframes + transition utilities
│   │   │   ├── _reset.css             # Modern CSS reset
│   │   │   └── main.css               # Global styles — imports all partials
│   │   └── images/                    # Client-provided photos
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppNavbar.vue          # Fixed pill navbar with mutation on scroll
│   │   │   └── AppFooter.vue          # Deep footer with rounded top edge
│   │   │
│   │   ├── sections/                  # One component per page section
│   │   │   ├── HeroSection.vue
│   │   │   ├── AboutSection.vue
│   │   │   ├── ServicesSection.vue
│   │   │   ├── WhyUsSection.vue
│   │   │   ├── TestimonialsSection.vue
│   │   │   └── ContactSection.vue
│   │   │
│   │   └── ui/                        # Reusable, atomic UI components
│   │       ├── BaseButton.vue
│   │       ├── BaseInput.vue
│   │       ├── BaseSelect.vue
│   │       ├── BaseTextarea.vue
│   │       ├── SectionLabel.vue       # Small monospace section tag (e.g. "01 — SERVICES")
│   │       ├── ServiceCard.vue
│   │       ├── TestimonialCard.vue
│   │       ├── StatCounter.vue        # Animated number counter
│   │       ├── CookieBanner.vue
│   │       └── LanguageSwitcher.vue
│   │
│   ├── composables/
│   │   ├── useScrollReveal.ts         # GSAP ScrollTrigger wrapper (reusable fade-up)
│   │   ├── useGsap.ts                 # GSAP context manager
│   │   ├── useLenis.ts                # Lenis smooth scroll init + cleanup
│   │   ├── useContactForm.ts          # Form logic, validation, submission state
│   │   └── useCookieConsent.ts        # Cookie consent state machine
│   │
│   ├── locales/
│   │   ├── fr.json                    # Full French translations
│   │   └── en.json                    # Full English translations
│   │
│   ├── plugins/
│   │   ├── i18n.ts                    # Vue I18n setup
│   │   └── gsap.ts                    # GSAP registration (ScrollTrigger, etc.)
│   │
│   ├── stores/
│   │   └── ui.ts                      # UI state: language, cookie consent, menu open
│   │
│   └── types/
│       ├── service.types.ts
│       ├── testimonial.types.ts
│       └── form.types.ts
│
├── .env                               # VITE_GA4_ID, VITE_MAPS_API_KEY, etc.
├── .env.example
├── vite.config.ts
├── tsconfig.json
├── eslint.config.ts
├── playwright.config.ts
└── package.json
```

---

## 3. Design System

### 3.1 Design Tokens — CSS Custom Properties

All tokens are declared in `src/assets/styles/_tokens.css` and consumed globally. **No magic values are allowed anywhere in components.**

```css
:root {
  /* — COLOR PALETTE — */
  --color-primary:       #1A3A5C;   /* Navy Blue — main brand color */
  --color-primary-dark:  #0F2540;   /* Darker navy — hover states */
  --color-primary-light: #2A5080;   /* Lighter navy — subtle backgrounds */
  --color-accent:        #C8A951;   /* Gold — CTAs, highlights, borders */
  --color-accent-hover:  #B8952E;   /* Gold darker — button hover */
  --color-white:         #FFFFFF;
  --color-surface:       #F5F5F5;   /* Light grey — section backgrounds */
  --color-text-primary:  #1A1A1A;   /* Near black — body text */
  --color-text-muted:    #6B7280;   /* Grey — captions, meta text */
  --color-border:        rgba(26, 58, 92, 0.12); /* Subtle navy border */
  --color-overlay:       rgba(10, 20, 40, 0.65); /* Hero background overlay */

  /* — TYPOGRAPHY — */
  --font-heading:  'Playfair Display', Georgia, serif;
  --font-body:     'Inter', 'Source Sans Pro', system-ui, sans-serif;
  --font-mono:     'JetBrains Mono', 'Fira Code', monospace; /* Section labels */

  /* — FLUID TYPE SCALE — */
  --text-xs:   clamp(0.70rem, 1.2vw,  0.80rem);
  --text-sm:   clamp(0.85rem, 1.5vw,  0.95rem);
  --text-base: clamp(1.00rem, 1.8vw,  1.125rem);
  --text-lg:   clamp(1.125rem, 2vw,   1.375rem);
  --text-xl:   clamp(1.375rem, 2.5vw, 1.75rem);
  --text-2xl:  clamp(1.75rem, 3.5vw,  2.5rem);
  --text-3xl:  clamp(2.25rem, 5vw,    3.5rem);
  --text-4xl:  clamp(3rem,    7vw,    5rem);

  /* — SPACING SCALE — */
  --space-1:  0.25rem;
  --space-2:  0.5rem;
  --space-3:  0.75rem;
  --space-4:  1rem;
  --space-6:  1.5rem;
  --space-8:  2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;

  /* — LAYOUT — */
  --container-max: 1280px;
  --container-padding: clamp(1.25rem, 5vw, 3rem);
  --section-padding-y: clamp(4rem, 8vw, 8rem);

  /* — BORDERS — */
  --radius-sm:  6px;
  --radius-md:  12px;
  --radius-lg:  20px;
  --radius-xl:  32px;  /* Cards */
  --radius-pill: 9999px; /* Navbar island */

  /* — SHADOWS — */
  --shadow-sm:  0 1px 3px rgba(26,58,92,0.08), 0 1px 2px rgba(26,58,92,0.06);
  --shadow-md:  0 4px 16px rgba(26,58,92,0.12), 0 2px 6px rgba(26,58,92,0.08);
  --shadow-lg:  0 16px 48px rgba(26,58,92,0.16);
  --shadow-gold: 0 4px 20px rgba(200,169,81,0.30); /* Gold glow for CTAs */

  /* — ANIMATION — */
  --ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out:    cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast:  180ms;
  --duration-base:  300ms;
  --duration-slow:  600ms;

  /* — GLASS (Glassmorphism) — */
  --glass-bg: rgba(255, 255, 255, 0.08);
  --glass-border: 1px solid rgba(255, 255, 255, 0.12);
  --glass-blur: blur(16px);
}
```

### 3.2 Typography Rules

```css
/* Heading — Playfair Display (serif elegance) */
h1, h2, h3 { font-family: var(--font-heading); font-weight: 700; }

/* Body — Inter (clean, modern readability) */
body, p, li, label { font-family: var(--font-body); font-weight: 400; }

/* Section label (monospace micro-tag) */
.section-label {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
}
```

### 3.3 Noise Texture Overlay

A global SVG-based noise filter is applied as a `::before` pseudo-element on the root `<body>`. Opacity `0.035` — barely visible, adds tactile depth.

```css
body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,..."); /* inline SVG noise filter */
}
```

---

## 4. Component Architecture

### 4.1 AppNavbar.vue

**Behaviour:**
- Fixed, pill-shaped container centered horizontally — 64px max height
- **Transparent** at `scrollY === 0`
- At `scrollY > 60px`: transitions to `--glass-bg` + `backdrop-filter: var(--glass-blur)` + `--glass-border` with a subtle navy bottom border
- Contains: logo (SVG), 4 anchor links (`#services`, `#about`, `#why-us`, `#contact`), `LanguageSwitcher`, and a gold CTA button
- Mobile: collapses to hamburger; full-screen overlay menu with thumb-zone CTA at bottom

**Props:** none
**Emits:** none
**Composables used:** `useLenis.ts` (for disable-on-menu-open)

```vue
<template>
  <header class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
    <nav class="navbar__inner">
      <a href="#hero" class="navbar__logo">
        <img :src="logoSrc" alt="Fiduciaire Rochat & Associés" />
      </a>
      <ul class="navbar__links" role="list">
        <li v-for="link in navLinks" :key="link.anchor">
          <a :href="link.anchor">{{ $t(link.labelKey) }}</a>
        </li>
      </ul>
      <div class="navbar__actions">
        <LanguageSwitcher />
        <BaseButton variant="accent" :href="'#contact'">
          {{ $t('nav.cta') }}
        </BaseButton>
      </div>
      <button class="navbar__hamburger" @click="toggleMenu" :aria-label="$t('nav.openMenu')" />
    </nav>
  </header>
</template>
```

---

### 4.2 HeroSection.vue

**Design:**
- Height: `100dvh` (dynamic viewport height — mobile safe)
- Background: full-bleed client photo + `linear-gradient(to bottom, transparent 30%, var(--color-overlay) 100%)`
- Content: bottom-left aligned (`grid-area` positioning)
- Typography: H1 in two parts — `<span>` in sans bold + larger `<em>` in Playfair italic

**GSAP Animation on mount:**
```ts
gsap.from('.hero__content > *', {
  y: 40,
  opacity: 0,
  duration: 1,
  stagger: 0.18,
  ease: 'power3.out',
  delay: 0.3
})
```

**Content structure:**
```
[ SECTION LABEL: "Fiduciaire — Lausanne" ]
[ H1: Votre expert comptable /
       de confiance en Suisse. ]
[ Subtitle paragraph ]
[ CTA Button: "Demander un devis gratuit" ] [ Phone CTA ]
[ Trust badges: OREF · ASR · 15+ ans · Abacus ]
```

---

### 4.3 ServicesSection.vue

- 6 `ServiceCard.vue` items in a responsive CSS Grid: `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))`
- Each card: icon (Phosphor), title, short description, and a ghost CTA linking to `#contact`
- Cards reveal with GSAP stagger on `ScrollTrigger` entry

**ServiceCard.vue props:**
```ts
interface ServiceCardProps {
  icon: string        // Phosphor icon name
  title: string       // Translated string
  description: string // Translated string
  ctaLabel: string
}
```

---

### 4.4 WhyUsSection.vue

- Dark background (`--color-primary`) with organic noise overlay + subtle parallax
- **Manifesto layout:** Two contrasting statements (standard vs. firm approach)
- **StatCounter.vue:** 4 animated counters triggered by ScrollTrigger
  - `15+` years of experience
  - `200+` clients served
  - `6` services offered
  - `2` cantons: Vaud & Geneva

**StatCounter.vue composable logic:**
```ts
// useScrollReveal.ts triggers GSAP counter tween when element enters viewport
gsap.to(countRef, { innerText: targetValue, snap: { innerText: 1 }, duration: 2 })
```

---

### 4.5 TestimonialsSection.vue

- 3–5 testimonials from client in a **horizontal scroll carousel** on mobile, grid on desktop
- Auto-advance every 5s with pause-on-hover
- Each `TestimonialCard.vue` displays: quote text, client name, company (if applicable), star rating

---

### 4.6 ContactSection.vue

- Google Maps embed (left column) + contact form (right column)
- Form fields: `firstName`, `lastName`, `email`, `phone`, `service` (dropdown), `message`
- Full VeeValidate + Zod schema validation
- On submit: loading spinner on button, success toast notification, error handling
- Sends email via EmailJS (no backend required)

**Zod Schema:**
```ts
const contactSchema = z.object({
  firstName: z.string().min(2),
  lastName:  z.string().min(2),
  email:     z.string().email(),
  phone:     z.string().optional(),
  service:   z.enum(['accounting', 'tax', 'vat', 'formation', 'payroll', 'audit']),
  message:   z.string().min(20).max(1000),
})
```

---

### 4.7 BaseButton.vue

```ts
// Props
interface BaseButtonProps {
  variant: 'primary' | 'accent' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string         // renders as <a> if provided
  type?: 'button' | 'submit'
  loading?: boolean
  disabled?: boolean
}
```

---

### 4.8 LanguageSwitcher.vue

- Toggle between `fr` and `en` using `useI18n().locale`
- Persists selection in `localStorage`
- Accessible: `role="switch"`, `aria-checked`

```ts
const { locale } = useI18n()
const toggle = () => {
  locale.value = locale.value === 'fr' ? 'en' : 'fr'
  localStorage.setItem('lang', locale.value)
}
```

---

## 5. Routing & i18n

### 5.1 Routing

The site is a **Single Page Application (SPA)** with hash-based navigation (`#section`). Vue Router is configured for smooth scroll behavior:

```ts
// router/index.ts
const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80 // offset for fixed navbar
      }
    }
    return { top: 0 }
  }
})
```

### 5.2 Internationalisation (i18n)

```ts
// plugins/i18n.ts
const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('lang') || 'fr',  // FR by default
  fallbackLocale: 'fr',
  messages: { fr, en }
})
```

**Locale file structure (`fr.json`):**
```json
{
  "nav": {
    "services": "Services",
    "about": "À propos",
    "whyUs": "Pourquoi nous",
    "contact": "Contact",
    "cta": "Demander un devis",
    "openMenu": "Ouvrir le menu"
  },
  "hero": {
    "label": "Fiduciaire — Lausanne",
    "headline1": "Votre expert comptable",
    "headline2": "de confiance en Suisse.",
    "subtitle": "...",
    "ctaPrimary": "Demander un devis gratuit",
    "ctaSecondary": "Nous appeler"
  },
  "services": { ... },
  "about": { ... },
  "whyUs": { ... },
  "testimonials": { ... },
  "contact": { ... },
  "footer": { ... },
  "legal": { ... }
}
```

---

## 6. Animation System

All animation logic is centralized. Components never write raw GSAP calls — they use composables.

### 6.1 `useScrollReveal.ts`

```ts
// Wraps GSAP ScrollTrigger for fade-up reveal on any ref
export function useScrollReveal(target: Ref<HTMLElement | null>, options?: ScrollRevealOptions) {
  const { delay = 0, stagger = 0.1, y = 30, duration = 0.8 } = options ?? {}

  onMounted(() => {
    gsap.from(target.value?.querySelectorAll('[data-reveal]') ?? [], {
      y,
      opacity: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: target.value,
        start: 'top 85%',
        once: true
      }
    })
  })
  onUnmounted(() => ScrollTrigger.getAll().forEach(t => t.kill()))
}
```

### 6.2 `useLenis.ts`

```ts
// Init Lenis on app mount, integrates with GSAP ticker
export function useLenis() {
  const lenis = new Lenis({ lerp: 0.09, smooth: true })
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  onUnmounted(() => lenis.destroy())
  return lenis
}
```

### 6.3 CSS Transition Utilities

```css
/* Applied via utility classes, never inline styles */
.fade-up {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity var(--duration-slow) var(--ease-out-quint),
    transform var(--duration-slow) var(--ease-out-quint);
}
.fade-up.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 7. Form & Backend Integration

### 7.1 EmailJS Configuration

Contact form submission uses **EmailJS** (no backend). The form data is sent directly from the browser to the configured email service.

```ts
// useContactForm.ts
import emailjs from '@emailjs/browser'
const sendEmail = async (formData: ContactFormData) => {
  await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    { ...formData },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  )
}
```

**Environment variables (.env):**
```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx
VITE_GA4_ID=G-XXXXXXXXXX
VITE_MAPS_API_KEY=AIzaSy...
VITE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...
```

---

## 8. SEO & Performance

### 8.1 Head Management — `@unhead/vue`

```ts
// App.vue or per-section composables
useHead({
  title: 'Fiduciaire Rochat & Associés — Expert-comptable à Lausanne',
  meta: [
    { name: 'description', content: 'Cabinet fiduciaire à Lausanne depuis 2009...' },
    { property: 'og:title', content: '...' },
    { property: 'og:image', content: '/assets/og-image.jpg' },
    { name: 'robots', content: 'index, follow' }
  ],
  link: [{ rel: 'canonical', href: 'https://rochat-associes.ch' }]
})
```

### 8.2 Schema.org — LocalBusiness JSON-LD

Injected in `index.html` as a `<script type="application/ld+json">` block:

```json
{
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "name": "Fiduciaire Rochat & Associés SA",
  "url": "https://rochat-associes.ch",
  "logo": "https://rochat-associes.ch/assets/logo.png",
  "image": "https://rochat-associes.ch/assets/og-image.jpg",
  "telephone": "+41213124567",
  "email": "contact@rochat-associes.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Avenue de la Gare 18",
    "addressLocality": "Lausanne",
    "postalCode": "1003",
    "addressCountry": "CH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 46.5196535,
    "longitude": 6.6322734
  },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:30", "closes": "17:30" }
  ],
  "sameAs": ["https://www.linkedin.com/company/fiduciaire-rochat"],
  "priceRange": "$$",
  "areaServed": ["Lausanne", "Vaud", "Geneva"]
}
```

### 8.3 Performance Targets

| Metric | Target | Tool |
|---|---|---|
| **Lighthouse Performance** | ≥ 90 | Lighthouse CI |
| **Lighthouse Accessibility** | ≥ 95 | Lighthouse CI |
| **Lighthouse SEO** | ≥ 95 | Lighthouse CI |
| **Largest Contentful Paint (LCP)** | < 2.5s | CrUX / PageSpeed |
| **Cumulative Layout Shift (CLS)** | < 0.05 | CrUX |
| **Total Blocking Time (TBT)** | < 200ms | Lighthouse |
| **Bundle size (gzipped JS)** | < 150 KB | `vite-bundle-visualizer` |
| **First Contentful Paint (FCP)** | < 1.5s | Lighthouse |

**Optimisation checklist:**
- [ ] Images: WebP format + `loading="lazy"` + explicit `width`/`height`
- [ ] Fonts: `font-display: swap` + preconnect to Google Fonts
- [ ] GSAP: only import used modules (no full bundle)
- [ ] Code splitting: `defineAsyncComponent` for below-fold sections
- [ ] CSS: critical CSS inlined in `<head>`; rest deferred

---

## 9. Accessibility (A11y)

| Requirement | Implementation |
|---|---|
| **WCAG 2.1 AA** | Minimum contrast ratio 4.5:1 for all text |
| **Keyboard navigation** | All interactive elements focusable; visible focus ring using `outline: 3px solid var(--color-accent)` |
| **Screen readers** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`); `aria-label` on all icon buttons |
| **Skip link** | `<a href="#main" class="skip-link">Skip to main content</a>` at top of DOM |
| **Form labels** | All inputs have explicit `<label for="...">` — no placeholder-only labels |
| **Images** | All `<img>` have descriptive `alt` attributes |
| **Motion** | Respect `prefers-reduced-motion`: wrap all GSAP animations in media query check |
| **Language** | `<html lang="fr">` (or `"en"` dynamically) updated on locale switch |

```ts
// Respect prefers-reduced-motion for GSAP
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!prefersReducedMotion) {
  // initiate GSAP animations
}
```

---

## 10. Legal & Compliance (nFADP)

### 10.1 Cookie Consent Flow

1. On first visit, `CookieBanner.vue` appears (fixed bottom, above all other content)
2. User choices: **Accept all** / **Reject non-essential** / **Manage preferences**
3. GA4 script injected into `<head>` **only after explicit acceptance** via `useCookieConsent.ts`
4. Preference stored in `localStorage` (key: `cookie_consent`)

```ts
// useCookieConsent.ts
const consent = ref<'accepted' | 'rejected' | null>(localStorage.getItem('cookie_consent') as any ?? null)
const accept = () => {
  consent.value = 'accepted'
  localStorage.setItem('cookie_consent', 'accepted')
  injectGoogleAnalytics(import.meta.env.VITE_GA4_ID) // dynamic <script> inject
}
```

### 10.2 Required Legal Pages / Sections

| Page / Section | Path | Content owner |
|---|---|---|
| Privacy Policy (nFADP) | `/politique-de-confidentialite` | PJB Technology |
| Legal Notice (Impressum) | `/mentions-legales` | PJB + Client data |
| Cookie Policy | `/politique-cookies` | PJB Technology |
| Terms of Use | `/conditions-utilisation` | PJB Technology |

> These will be implemented as lightweight Vue views with minimal layout, linked from the footer.

---

## 11. Testing Strategy

### 11.1 Unit Tests (Vitest)

```bash
npx vitest --coverage
```

Tested units:
- `useContactForm.ts` — form validation logic, submission states
- `useCookieConsent.ts` — state transitions
- `useScrollReveal.ts` — GSAP call verification (mocked)
- `LanguageSwitcher.vue` — locale toggle, localStorage persistence
- All `BaseButton`, `BaseInput`, `BaseSelect` rendering

### 11.2 End-to-End Tests (Playwright)

```bash
npx playwright test
```

Key E2E scenarios:
- [ ] Navigation: all anchor links scroll to the correct section
- [ ] Language switcher: FR → EN updates all visible text
- [ ] Contact form: submit with valid data → success state shown
- [ ] Contact form: submit with invalid data → field-level errors shown
- [ ] Cookie banner: accept → GA4 script injected; reject → script absent
- [ ] Mobile menu: hamburger opens overlay; close button dismisses it
- [ ] Responsive: test at 375px, 768px, 1280px viewports

### 11.3 Lighthouse CI

```yaml
# .github/workflows/ci.yml (GitHub Actions)
- name: Lighthouse CI
  run: lhci autorun
  env:
    LHCI_GITHUB_APP_TOKEN: ${{ secrets.LHCI_TOKEN }}
```

Minimum scores enforced: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

---

## 12. Build & Deploy

### 12.1 Build Configuration (`vite.config.ts`)

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { '@': resolve(__dirname, 'src') } },
  build: {
    target: 'es2020',
    minify: 'terser',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-vue': ['vue', 'vue-router', 'pinia', 'vue-i18n'],
          'vendor-gsap': ['gsap'],
          'vendor-lenis': ['lenis'],
        }
      }
    }
  }
})
```

### 12.2 Deployment Target — Hostpoint (Switzerland)

| Step | Command / Action |
|---|---|
| Build production bundle | `npm run build` |
| Output directory | `dist/` |
| Upload to Hostpoint | FTP / SFTP to `public_html/` |
| `.htaccess` for SPA routing | Rewrite all requests to `index.html` |
| SSL | Hostpoint Let's Encrypt (already active) |
| Domain redirect | `www.rochat-associes.ch` → `rochat-associes.ch` (301) |

**`.htaccess` for Apache SPA routing:**
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### 12.3 CI/CD Pipeline

```
Push to main
  → ESLint + TypeScript check (fail fast)
  → Vitest unit tests
  → Vite build
  → Lighthouse CI audit
  → Deploy to Hostpoint via SFTP (on success)
```

---

## 13. Acceptance Criteria — Technical

| Criterion | Expected | Validation |
|---|---|---|
| TypeScript compilation | Zero `tsc` errors | `npx tsc --noEmit` |
| ESLint | Zero errors or warnings | `npx eslint src/` |
| Unit test coverage | ≥ 80% on composables | Vitest coverage report |
| Lighthouse Performance | ≥ 90 | Lighthouse CI |
| Lighthouse Accessibility | ≥ 95 | Lighthouse CI |
| Lighthouse SEO | ≥ 95 | Lighthouse CI |
| Mobile layout (375px) | No overflow, no broken layout | Playwright + Chrome DevTools |
| FR / EN switch | All strings translated, no key fallback visible in UI | Playwright E2E |
| Contact form submission | Email received within 60s | Live EmailJS test |
| Cookie consent | GA4 not loaded before explicit consent | Network tab inspection |
| Schema.org | Zero errors on Google Rich Results Test | Google Rich Results Test |
| XML Sitemap | Valid, accessible at `/sitemap.xml` | Screaming Frog |
| `robots.txt` | Present, allows all crawlers | Direct URL check |

---

## Appendix A — Environment Variables Reference

```env
# Google Analytics 4
VITE_GA4_ID=G-XXXXXXXXXX

# EmailJS (Contact Form)
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx

# Google Maps
VITE_MAPS_API_KEY=AIzaSy...
VITE_MAPS_EMBED_URL=...

# App Config
VITE_APP_BASE_URL=https://rochat-associes.ch
VITE_DEFAULT_LOCALE=fr
```

---

## Appendix B — NPM Scripts

```json
{
  "scripts": {
    "dev":      "vite",
    "build":    "tsc --noEmit && vite build",
    "preview":  "vite preview",
    "lint":     "eslint src/ --fix",
    "test":     "vitest run",
    "test:ui":  "vitest --ui",
    "test:e2e": "playwright test",
    "coverage": "vitest run --coverage",
    "typecheck":"tsc --noEmit"
  }
}
```

---

## Appendix C — Git Branch Strategy

```
main             ← Production (protected, deploy-on-push)
  └─ develop     ← Integration branch
       ├─ feature/hero-section
       ├─ feature/contact-form
       ├─ feature/i18n-en
       └─ fix/mobile-menu
```

---

*Confidential document — For exclusive use by Fiduciaire Rochat & Associés SA and PJB Technology*
*Version 1.0 — PJB Technology — 27/02/2026*

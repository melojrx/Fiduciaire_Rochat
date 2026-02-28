<template>
  <section id="process" ref="sectionRef" class="relative" :aria-label="$t('process.label')">

    <!-- Card 1 — Diagnostic / Rotating Geometric -->
    <div
      ref="card1Ref"
      class="process-card sticky top-0 min-h-screen flex items-center overflow-hidden bg-primary will-change-transform"
    >
      <!-- SVG: Concentric rotating rings -->
      <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[55vw] max-w-[700px] aspect-square opacity-10 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
          <circle cx="200" cy="200" r="180" stroke="#C8A951" stroke-width="1" stroke-dasharray="6 8" class="ring-outer" />
          <circle cx="200" cy="200" r="130" stroke="white" stroke-width="1" stroke-dasharray="4 10" class="ring-mid" />
          <circle cx="200" cy="200" r="80" stroke="#C8A951" stroke-width="1.5" stroke-dasharray="3 6" class="ring-inner" />
          <circle cx="200" cy="200" r="4" fill="#C8A951" />
          <!-- Cross hairs -->
          <line x1="200" y1="20" x2="200" y2="60" stroke="#C8A951" stroke-width="1" opacity="0.6" />
          <line x1="200" y1="340" x2="200" y2="380" stroke="#C8A951" stroke-width="1" opacity="0.6" />
          <line x1="20" y1="200" x2="60" y2="200" stroke="#C8A951" stroke-width="1" opacity="0.6" />
          <line x1="340" y1="200" x2="380" y2="200" stroke="#C8A951" stroke-width="1" opacity="0.6" />
        </svg>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="block font-mono text-accent text-[clamp(4rem,10vw,8rem)] font-bold leading-none mb-6 opacity-20 select-none">
            {{ $t('process.card1.step') }}
          </span>
          <div class="flex items-center gap-4 mb-6">
            <div class="h-[1px] w-8 bg-accent shrink-0"></div>
            <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent">{{ $t('process.label') }}</span>
          </div>
          <h2 class="font-heading font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] mb-8">
            {{ $t('process.card1.title') }}
          </h2>
          <p class="text-white/65 font-body text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed max-w-lg">
            {{ $t('process.card1.desc') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Card 2 — Structuration / Laser Scan Grid -->
    <div
      ref="card2Ref"
      class="process-card sticky top-0 min-h-screen flex items-center overflow-hidden will-change-transform"
      style="background-color: #0D2440;"
    >
      <!-- SVG: Grid with scanning laser line -->
      <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
        <!-- Grid pattern -->
        <svg class="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="process-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" stroke-width="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#process-grid)" />
        </svg>
        <!-- Laser scan line (animated via GSAP in script) -->
        <div class="laser-line absolute left-0 right-0 h-[1px] bg-accent/60 shadow-[0_0_12px_2px_rgba(200,169,81,0.4)] top-0"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div class="lg:col-start-2">
          <span class="block font-mono text-accent text-[clamp(4rem,10vw,8rem)] font-bold leading-none mb-6 opacity-20 select-none">
            {{ $t('process.card2.step') }}
          </span>
          <div class="flex items-center gap-4 mb-6">
            <div class="h-[1px] w-8 bg-accent shrink-0"></div>
            <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent">{{ $t('process.label') }}</span>
          </div>
          <h2 class="font-heading font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] mb-8">
            {{ $t('process.card2.title') }}
          </h2>
          <p class="text-white/65 font-body text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed max-w-lg">
            {{ $t('process.card2.desc') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Card 3 — Suivi / EKG Waveform -->
    <div
      ref="card3Ref"
      class="process-card sticky top-0 min-h-screen flex items-center overflow-hidden will-change-transform"
      style="background-color: #0A1828;"
    >
      <!-- SVG: EKG waveform path (drawn via GSAP) -->
      <div class="absolute bottom-0 left-0 right-0 h-40 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full" preserveAspectRatio="none">
          <path
            ref="ekgPath"
            d="M0,80 L100,80 L130,80 L150,20 L170,140 L190,60 L210,80 L310,80 L340,80 L360,20 L380,140 L400,60 L420,80 L520,80 L550,80 L570,20 L590,140 L610,60 L630,80 L730,80 L760,80 L780,20 L800,140 L820,60 L840,80 L940,80 L970,80 L990,20 L1010,140 L1030,60 L1050,80 L1200,80"
            stroke="#C8A951"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity="0.3"
          />
        </svg>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="block font-mono text-accent text-[clamp(4rem,10vw,8rem)] font-bold leading-none mb-6 opacity-20 select-none">
            {{ $t('process.card3.step') }}
          </span>
          <div class="flex items-center gap-4 mb-6">
            <div class="h-[1px] w-8 bg-accent shrink-0"></div>
            <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent">{{ $t('process.label') }}</span>
          </div>
          <h2 class="font-heading font-bold text-white text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] mb-8">
            {{ $t('process.card3.title') }}
          </h2>
          <p class="text-white/65 font-body text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed max-w-lg">
            {{ $t('process.card3.desc') }}
          </p>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef  = ref<HTMLElement | null>(null)
const card1Ref    = ref<HTMLElement | null>(null)
const card2Ref    = ref<HTMLElement | null>(null)
const card3Ref    = ref<HTMLElement | null>(null)
const ekgPath     = ref<SVGPathElement | null>(null)

const triggers: ScrollTrigger[] = []

onMounted(() => {
  // --------------------------------------------------
  // Card exit — scale + blur as next card enters
  // --------------------------------------------------
  const setupCardExit = (exitCard: HTMLElement, triggerCard: HTMLElement) => {
    const t = gsap.to(exitCard, {
      scale: 0.92,
      filter: 'blur(4px)',
      transformOrigin: 'center center',
      ease: 'none',
      scrollTrigger: {
        trigger: triggerCard,
        start: 'top bottom',
        end: 'top top',
        scrub: true
      }
    })
    if (t.scrollTrigger) triggers.push(t.scrollTrigger)
  }

  if (card1Ref.value && card2Ref.value) setupCardExit(card1Ref.value, card2Ref.value)
  if (card2Ref.value && card3Ref.value) setupCardExit(card2Ref.value, card3Ref.value)

  // --------------------------------------------------
  // Card 1 — Rotating geometric rings
  // --------------------------------------------------
  gsap.to('.ring-outer', {
    rotation: 360,
    transformOrigin: 'center center',
    duration: 24,
    ease: 'none',
    repeat: -1
  })
  gsap.to('.ring-mid', {
    rotation: -360,
    transformOrigin: 'center center',
    duration: 18,
    ease: 'none',
    repeat: -1
  })
  gsap.to('.ring-inner', {
    rotation: 360,
    transformOrigin: 'center center',
    duration: 10,
    ease: 'none',
    repeat: -1
  })

  // --------------------------------------------------
  // Card 2 — Laser scan line (top → bottom loop)
  // --------------------------------------------------
  if (card2Ref.value) {
    gsap.to('.laser-line', {
      top: '100%',
      ease: 'none',
      duration: 3,
      repeat: -1,
      scrollTrigger: {
        trigger: card2Ref.value,
        start: 'top center',
        toggleActions: 'play pause resume pause'
      }
    })
  }

  // --------------------------------------------------
  // Card 3 — EKG path draw-on animation
  // --------------------------------------------------
  if (ekgPath.value) {
    const length = ekgPath.value.getTotalLength()
    gsap.set(ekgPath.value, {
      strokeDasharray: length,
      strokeDashoffset: length
    })
    const t = gsap.to(ekgPath.value, {
      strokeDashoffset: 0,
      duration: 3,
      ease: 'power4.out',
      opacity: 0.45,
      scrollTrigger: {
        trigger: card3Ref.value,
        start: 'top center',
        once: true
      }
    })
    if (t.scrollTrigger) triggers.push(t.scrollTrigger)
  }
})

onUnmounted(() => {
  triggers.forEach(t => t.kill())
  gsap.killTweensOf(['.ring-outer', '.ring-mid', '.ring-inner', '.laser-line', ekgPath.value])
})
</script>

<style scoped>
.process-card {
  /* Ensure stacking order for sticky cards */
  z-index: 1;
}
.process-card:nth-child(2) { z-index: 2; }
.process-card:nth-child(3) { z-index: 3; }
</style>

<template>
  <section class="relative py-32 lg:py-48 bg-primary-dark overflow-hidden" ref="sectionRef">

    <!-- Organic texture SVG overlay -->
    <div class="absolute inset-0 z-0 opacity-[0.04] pointer-events-none" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <filter id="philosophy-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#philosophy-noise)" />
      </svg>
    </div>

    <!-- Decorative serif letter — parallax -->
    <div
      class="parallax-deco absolute right-[-5vw] top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.05] will-change-transform"
      aria-hidden="true"
    >
      <span
        class="font-heading font-bold italic text-white leading-none"
        style="font-size: clamp(16rem, 35vw, 38rem);"
      >R</span>
    </div>

    <!-- Accent line — top edge -->
    <div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6">

      <!-- Section label -->
      <div class="flex items-center gap-4 mb-16" data-reveal>
        <div class="h-[1px] w-12 bg-accent shrink-0"></div>
        <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
          {{ $t('philosophy.label') }}
        </span>
      </div>

      <!-- Contrast typography block -->
      <div class="max-w-5xl" data-reveal>
        <p class="text-white/35 font-body font-light text-[clamp(1.25rem,2.5vw,2rem)] leading-relaxed mb-3">
          {{ $t('philosophy.headline1') }}
        </p>
        <h2 class="font-heading font-bold italic text-accent text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05]">
          {{ $t('philosophy.headline2') }}
        </h2>
      </div>

      <!-- Body text -->
      <p
        class="mt-14 text-white/55 font-body text-[clamp(1rem,1.5vw,1.25rem)] max-w-2xl leading-relaxed"
        data-reveal
      >
        {{ $t('philosophy.body') }}
      </p>

    </div>

    <!-- Accent line — bottom edge -->
    <div class="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent"></div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '@/composables/useScrollReveal'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)

useScrollReveal(sectionRef, { stagger: 0.2, y: 50, duration: 1 })

onMounted(() => {
  gsap.to('.parallax-deco', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
})
</script>

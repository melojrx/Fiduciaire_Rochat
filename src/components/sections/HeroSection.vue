<template>
  <section id="hero" class="relative w-full h-[100dvh] min-h-[600px] flex items-end pb-24 lg:pb-32 overflow-hidden" ref="heroRef">
    <!-- Background Image -->
    <div class="absolute inset-0 z-0 bg-primary">
      <img 
        src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=2560" 
        alt="Lausanne Switzerland Switzerland Fiduciary" 
        class="w-full h-full object-cover opacity-60 mix-blend-luminosity"
        loading="eager"
      />
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 w-full max-w-7xl mx-auto px-6">
      <div class="max-w-4xl pt-safe-top">
        <!-- Label -->
        <div class="hero-reveal flex items-center gap-4 mb-6">
          <div class="h-[1px] w-12 bg-accent"></div>
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-accent font-bold">
            {{ $t('hero.label') }}
          </span>
        </div>

        <!-- Headline -->
        <h1 class="hero-reveal mb-8">
          <span class="block text-white text-[clamp(2.5rem,6vw,4rem)] leading-none font-body font-bold tracking-tight mb-2">
            {{ $t('hero.headlinePart1') }}
          </span>
          <br class="hidden md:block" />
          <em class="block text-accent text-[clamp(3.5rem,8vw,6rem)] leading-[0.9] font-heading font-bold italic pr-4">
            {{ $t('hero.headlinePart2') }}
          </em>
        </h1>

        <!-- Subtitle -->
        <p class="hero-reveal text-white/80 text-[clamp(1rem,1.5vw,1.25rem)] max-w-2xl leading-relaxed mb-12 font-body font-light">
          {{ $t('hero.subtitle') }}
        </p>

        <!-- CTAs -->
        <div class="hero-reveal flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <BaseButton variant="accent" size="lg" href="#contact">
            {{ $t('hero.ctaPrimary') }}
          </BaseButton>
          <div class="flex items-center gap-4 text-white/60">
            <span class="w-8 h-[1px] bg-white/20"></span>
            <a href="#about" class="text-sm font-mono tracking-widest uppercase hover:text-white transition-colors">
              {{ $t('hero.ctaSecondary') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import BaseButton from '@/components/ui/BaseButton.vue'

const heroRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!heroRef.value) return

  // Initial load stagger animation for Hero
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  
  tl.fromTo(
    '.hero-reveal',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
  )
})

onUnmounted(() => {
  gsap.killTweensOf('.hero-reveal')
})
</script>

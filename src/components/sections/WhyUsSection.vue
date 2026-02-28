<template>
  <section id="why-us" class="py-24 lg:py-32 bg-primary relative overflow-hidden" ref="sectionRef">
    <!-- Abstract Background Noise / Shapes -->
    <div class="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" class="text-white" />
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      
      <!-- Text Content -->
      <div class="flex flex-col justify-center" data-reveal>
        <SectionLabel class="!text-white opacity-80 mb-6">{{ $t('whyUs.label') }}</SectionLabel>
        
        <h2 class="text-[clamp(2.5rem,4.5vw,4rem)] text-white font-heading font-bold leading-[1.1] mb-8">
          La précision suisse, <br />
          <em class="text-accent font-light italic">l'agilité en plus.</em>
        </h2>

        <p class="text-white/70 text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed max-w-xl font-body">
          Chez Rochat & Associés, nous combinons l'exigence d'une grande fiduciaire avec la flexibilité d'un partenaire local. 
          Aucun jargon, aucune procédure inutile : uniquement des solutions mesurables.
        </p>

        <slot name="cta">
          <div class="mt-12">
            <a href="#contact" class="inline-flex items-center gap-3 text-accent font-bold font-mono tracking-widest uppercase hover:text-white transition-colors group">
              <span>Discuter de votre projet</span>
              <span class="w-8 h-[1px] bg-accent group-hover:bg-white transition-colors"></span>
            </a>
          </div>
        </slot>
      </div>

      <!-- Stats Grid — asymmetric: featured stat + 3 secondary -->
      <div class="flex flex-col gap-10" data-reveal>
        <!-- Featured: Years of experience -->
        <div class="pb-8 border-b border-white/15">
          <StatCounter
            :value="15"
            suffix="+"
            :label="$t('whyUs.stats.years.label')"
          />
        </div>
        <!-- Secondary: 3 stats in a row -->
        <div class="grid grid-cols-3 gap-6">
          <StatCounter
            :value="200"
            suffix="+"
            :label="$t('whyUs.stats.clients.label')"
          />
          <StatCounter
            :value="4"
            :label="$t('whyUs.stats.experts.label')"
          />
          <StatCounter
            :value="2"
            :label="$t('whyUs.stats.cantons.label')"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import StatCounter from '@/components/ui/StatCounter.vue'

const sectionRef = ref(null)

useScrollReveal(sectionRef, { stagger: 0.15, y: 30 })
</script>

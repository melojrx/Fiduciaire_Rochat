<template>
  <section id="about" class="py-24 lg:py-32 bg-white relative overflow-hidden" ref="sectionRef">
    <!-- Grid System -->
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start relative z-10">
      
      <!-- Left Column: Manifesto -->
      <div class="lg:col-span-7 flex flex-col justify-center" data-reveal>
        <SectionLabel>{{ $t('about.label') }}</SectionLabel>
        
        <h2 class="text-[clamp(1.5rem,3vw,2.5rem)] text-text-muted font-body font-light max-w-2xl leading-tight mb-4">
          {{ $t('about.manifestoStandard') }}
        </h2>
        
        <h3 class="text-[clamp(2rem,4.5vw,4rem)] text-primary font-heading font-bold max-w-3xl leading-[1.1] mb-12">
          {{ $t('about.manifestoOurs') }}
        </h3>

        <div class="flex flex-col gap-6 text-[clamp(1rem,1.5vw,1.125rem)] text-text-muted leading-relaxed max-w-2xl font-body">
          <p>{{ $t('about.desc1') }}</p>
          <p>{{ $t('about.desc2') }}</p>
        </div>

        <div class="mt-12 flex items-center gap-6">
          <div class="h-12 w-auto px-6 rounded-md border border-border bg-surface flex items-center justify-center text-primary font-bold text-sm tracking-widest uppercase">
            EXPERTsUISSE
          </div>
          <div class="h-12 w-auto px-6 rounded-md border border-border bg-surface flex items-center justify-center text-primary font-bold text-sm tracking-widest uppercase">
            ASR
          </div>
        </div>
      </div>

      <!-- Right Column: Abstract visual or Team Photo -->
      <div class="lg:col-span-5 relative mt-12 lg:mt-0 parallax-container" data-reveal>
        <div class="aspect-[4/5] w-full rounded-[2rem] overflow-hidden flex items-center justify-center bg-surface relative">
           <img 
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=800" 
            alt="Fiduciaire Rochat Team" 
            class="w-full h-full object-cover parallax-img grayscale hover:grayscale-0 transition-all duration-700"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
        </div>
        
        <!-- Decoration Card -->
        <div class="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl w-64 border border-border z-20">
          <p class="font-heading font-bold text-primary text-xl italic mb-1">
            "Notre rigueur au service de votre sérénité."
          </p>
          <p class="text-xs font-mono text-accent tracking-widest uppercase">
            — Claire Rochat
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { useScrollReveal } from '@/composables/useScrollReveal'
import SectionLabel from '@/components/ui/SectionLabel.vue'

const sectionRef = ref(null)

useScrollReveal(sectionRef, { stagger: 0.2, y: 50 })

onMounted(() => {
  if (!sectionRef.value) return
  // Subtle image parallax effect
  gsap.to('.parallax-img', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax-container',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
})
</script>

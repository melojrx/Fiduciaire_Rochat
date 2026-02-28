<template>
  <section id="services" class="py-24 lg:py-32 bg-surface relative" ref="sectionRef">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center max-w-3xl mx-auto mb-20" data-reveal>
        <span class="font-mono text-xs text-text-muted tracking-[0.3em] uppercase mb-3 select-none" aria-hidden="true">06 ——</span>
        <SectionLabel>{{ $t('services.label') }}</SectionLabel>
        <h2 class="text-[clamp(2.5rem,5vw,3.5rem)] text-primary font-heading font-bold mt-4 leading-tight">
          {{ $t('services.title') }}
        </h2>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        
        <div v-for="service in services" :key="service.key" 
             class="group relative bg-white p-10 rounded-3xl border border-border hover:border-accent/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 overflow-hidden"
             data-reveal>
             
          <!-- Hover inner glow -->
          <div class="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <!-- Icon (Static implementation using Phosphor) -->
          <div class="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-accent transition-colors duration-500">
            <component :is="service.icon" :size="32" weight="duotone" />
          </div>

          <h3 class="text-xl font-heading font-bold text-primary mb-4 group-hover:text-accent transition-colors">
            {{ $t(`services.items.${service.key}.title`) }}
          </h3>
          
          <p class="text-text-muted text-sm leading-relaxed mb-8">
            {{ $t(`services.items.${service.key}.desc`) }}
          </p>

          <!-- Fake CTA Link -->
          <div class="mt-auto pt-6 border-t border-border flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-bold group-hover:text-accent transition-colors">
            <a href="#contact" class="absolute inset-0 z-10"></a>
            <span>{{ $t('services.cta') }}</span>
            <span class="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">→</span>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { 
  PhCalculator, 
  PhReceipt, 
  PhBuildingOffice, 
  PhUsersThree, 
  PhChartLineUp, 
  PhBank 
} from '@phosphor-icons/vue'

const sectionRef = ref(null)

useScrollReveal(sectionRef, { stagger: 0.12, y: 40, start: 'top 90%' })

const services = [
  { key: 'accounting', icon: PhCalculator },
  { key: 'tax', icon: PhReceipt },
  { key: 'vat', icon: PhChartLineUp },
  { key: 'formation', icon: PhBuildingOffice },
  { key: 'payroll', icon: PhUsersThree },
  { key: 'audit', icon: PhBank }
]
</script>

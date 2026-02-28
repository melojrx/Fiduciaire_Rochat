<template>
  <section id="testimonials" class="py-24 lg:py-32 bg-white relative" ref="sectionRef">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center max-w-3xl mx-auto mb-16" data-reveal>
        <SectionLabel>{{ $t('testimonials.label') }}</SectionLabel>
        <h2 class="text-[clamp(2rem,4vw,3.5rem)] text-primary font-heading font-bold mt-4 leading-tight">
          {{ $t('testimonials.title') }}
        </h2>
      </div>

      <!-- Carousel / Grid -->
      <div class="flex overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-3 gap-6" data-reveal>
        
        <div v-for="t in testimonials" :key="t.name" 
             class="min-w-[85vw] md:min-w-0 snap-center bg-surface p-8 rounded-3xl border border-border flex flex-col justify-between">
          
          <!-- Stars -->
          <div class="flex items-center gap-1 text-accent mb-6">
            <svg v-for="i in 5" :key="i" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          
          <!-- Quote -->
          <div class="relative mb-8">
            <span class="absolute -top-3 -left-1 font-heading text-8xl text-accent/15 leading-none select-none" aria-hidden="true">"</span>
            <p class="text-text-primary text-base leading-relaxed italic pt-6">
              "{{ (t.quote as Record<string, string>)[currentLocale] }}"
            </p>
          </div>

          <!-- Author -->
          <div class="mt-auto flex items-center gap-4 border-t border-border pt-6">
            <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-xl">
              {{ t.name.charAt(0) }}
            </div>
            <div>
              <div class="font-bold text-primary">{{ t.name }}</div>
              <div class="text-sm text-text-muted">{{ t.company }}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const currentLocale = computed(() => locale.value)
const sectionRef = ref(null)

useScrollReveal(sectionRef, { stagger: 0.15, y: 30 })

const testimonials = [
  {
    name: "Marc Bovet",
    company: "Boutique Horlogère, Lausanne",
    quote: {
      fr: "Un accompagnement exceptionnel lors de la préparation de notre bilan. L'équipe est réactive et de très bon conseil pour la TVA.",
      en: "Exceptional support during our year-end closing. The team is responsive and provided great VAT advice."
    }
  },
  {
    name: "Sarah Jenkins",
    company: "Freelance Consultant",
    quote: {
      fr: "Je suis indépendante et je n'y connaissais rien en compta suisse. Ils m'ont tout expliqué en anglais avec une grande patience.",
      en: "I'm a freelancer and knew nothing about Swiss accounting. They explained everything in English with great patience."
    }
  },
  {
    name: "Lucie & Thomas",
    company: "Fondateurs de Startup",
    quote: {
      fr: "Création de notre Sàrl gerée de A à Z par Rochat & Associés. Un gain de temps immense et zéro stress administratif.",
      en: "Our Sàrl formation was managed from A to Z by Rochat & Associés. Huge time saver and zero administrative stress."
    }
  }
]
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>

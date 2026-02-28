<template>
  <section id="about" class="py-24 lg:py-32 bg-white" ref="sectionRef">
    <div class="max-w-7xl mx-auto px-6">

      <!-- Section label -->
      <div class="mb-16" data-reveal>
        <SectionLabel>{{ $t('about.label') }}</SectionLabel>
      </div>

      <!-- Main grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        <!-- Left: Manifesto + Body Copy -->
        <div class="flex flex-col gap-8" data-reveal>

          <!-- Manifesto contrast block -->
          <div class="flex flex-col gap-3">
            <p class="text-base text-text-muted font-body font-light leading-relaxed tracking-wide border-l-2 border-border pl-4">
              {{ $t('about.manifestoStandard') }}
            </p>
            <h2 class="text-[clamp(2rem,4vw,3.25rem)] text-primary font-heading font-bold leading-[1.1]">
              {{ $t('about.manifestoOurs') }}
            </h2>
          </div>

          <!-- Body copy -->
          <div class="flex flex-col gap-4 text-[clamp(0.95rem,1.4vw,1.05rem)] text-text-muted leading-relaxed font-body max-w-xl">
            <p>{{ $t('about.desc1') }}</p>
            <p>{{ $t('about.desc2') }}</p>
          </div>

          <!-- Accreditations + Software -->
          <div class="flex flex-col gap-5 pt-4 border-t border-border">
            <!-- Certs row -->
            <div class="flex flex-wrap items-center gap-3">
              <span class="px-4 py-2 rounded-lg border border-border bg-surface text-primary font-bold text-xs tracking-widest uppercase">
                EXPERTsUISSE
              </span>
              <span class="px-4 py-2 rounded-lg border border-border bg-surface text-primary font-bold text-xs tracking-widest uppercase">
                ASR
              </span>
            </div>
            <!-- Software badges -->
            <div class="flex flex-wrap items-center gap-3">
              <span class="text-xs font-mono text-text-muted tracking-wider uppercase">{{ $t('about.software') }}</span>
              <span class="px-3 py-1.5 rounded-full bg-surface border border-border text-primary text-xs font-bold tracking-widest uppercase">Abacus</span>
              <span class="px-3 py-1.5 rounded-full bg-surface border border-border text-primary text-xs font-bold tracking-widest uppercase">Banana</span>
            </div>
          </div>

        </div>

        <!-- Right: Image with inline quote overlaid at bottom -->
        <div class="relative" data-reveal>

          <!-- Photo -->
          <div class="aspect-[4/5] w-full rounded-[2rem] overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=800"
              alt="Équipe Fiduciaire Rochat & Associés"
              class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 parallax-img"
              loading="lazy"
            />
            <!-- Dark gradient at bottom for legibility of the quote -->
            <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>

            <!-- Quote overlaid inside the image at bottom -->
            <div class="absolute bottom-0 left-0 right-0 p-8">
              <blockquote>
                <p class="font-heading font-bold text-white text-lg leading-snug italic mb-3">
                  "Notre rigueur au service de votre sérénité."
                </p>
                <footer class="flex items-center gap-2">
                  <span class="w-6 h-[1px] bg-accent flex-shrink-0"></span>
                  <cite class="not-italic text-accent font-mono text-xs tracking-widest uppercase">
                    Claire Rochat, Associée Gérante
                  </cite>
                </footer>
              </blockquote>
            </div>
          </div>

          <!-- Floating accent dot (decorative only) -->
          <div
            class="absolute -top-6 -right-6 w-24 h-24 rounded-full border-2 border-accent/20 hidden lg:block pointer-events-none"
            aria-hidden="true"
          ></div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '@/composables/useScrollReveal'
import SectionLabel from '@/components/ui/SectionLabel.vue'

const sectionRef = ref<HTMLElement | null>(null)

useScrollReveal(sectionRef, { stagger: 0.2, y: 40 })

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  if (!sectionRef.value) return

  gsap.to('.parallax-img', {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax-img',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  })
})
</script>

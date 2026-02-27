<template>
  <footer class="bg-primary text-white pt-20 pb-8 mt-20 rounded-t-[3rem] lg:rounded-t-[4rem] px-6">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
      <!-- Brand & Manifesto -->
      <div class="lg:col-span-1 flex flex-col gap-6" data-reveal>
        <div class="text-2xl font-heading font-bold text-white">
          Rochat <span class="text-accent">&</span> Associés
        </div>
        <p class="text-white/70 text-sm leading-relaxed max-w-sm">
          {{ $t('about.desc2') }}
        </p>
        
        <!-- System Status -->
        <div class="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span class="text-xs font-mono font-medium text-white/80">{{ $t('footer.status') }}</span>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex flex-col gap-4" data-reveal>
        <h4 class="text-accent font-mono text-xs font-bold tracking-widest uppercase mb-2">Navigation</h4>
        <a href="#services" class="text-white/70 hover:text-white transition-colors text-sm w-fit">{{ $t('nav.services') }}</a>
        <a href="#about" class="text-white/70 hover:text-white transition-colors text-sm w-fit">{{ $t('nav.about') }}</a>
        <a href="#why-us" class="text-white/70 hover:text-white transition-colors text-sm w-fit">{{ $t('nav.whyUs') }}</a>
        <a href="#testimonials" class="text-white/70 hover:text-white transition-colors text-sm w-fit">{{ $t('testimonials.label') }}</a>
      </div>

      <!-- Contact Info -->
      <div class="flex flex-col gap-4" data-reveal>
        <h4 class="text-accent font-mono text-xs font-bold tracking-widest uppercase mb-2">{{ $t('contact.label') }}</h4>
        <address class="not-italic text-white/70 text-sm flex flex-col gap-1">
          <span>Avenue de la Gare 18</span>
          <span>1003 Lausanne, CH</span>
        </address>
        <a href="mailto:contact@rochat-associes.ch" class="text-white/70 hover:text-white text-sm transition-colors w-fit">
          contact@rochat-associes.ch
        </a>
        <a href="tel:+41213124567" class="text-white/70 hover:text-white text-sm transition-colors font-medium w-fit">
          +41 21 312 45 67
        </a>
      </div>

      <!-- Accreditations & CTA -->
      <div class="flex flex-col gap-6 items-start lg:items-end" data-reveal>
        <h4 class="text-accent font-mono text-xs font-bold tracking-widest uppercase mb-2">Accréditations</h4>
        <div class="flex gap-4 items-center">
          <div class="h-10 w-auto px-4 rounded-md bg-white hover:bg-surface transition-colors flex items-center justify-center text-primary font-bold text-xs uppercase cursor-help" title="Membre OREF">
            OREF
          </div>
          <div class="h-10 w-auto px-4 rounded-md border border-white/20 hover:border-white/40 transition-colors flex items-center justify-center text-white font-bold text-xs uppercase cursor-help" title="Expert-Réviseur ASR">
            ASR
          </div>
        </div>
        <BaseButton variant="outline" size="sm" class="mt-4 border-white/30 text-white hover:bg-white hover:text-primary" href="#contact">
          {{ $t('nav.cta') }}
        </BaseButton>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
      <p>{{ $t('footer.rights') }}</p>
      
      <div class="flex items-center gap-6">
        <a href="#" class="hover:text-white transition-colors">{{ $t('footer.privacy') }}</a>
        <a href="#" class="hover:text-white transition-colors">{{ $t('footer.imprint') }}</a>
        <a href="#" class="hover:text-white transition-colors font-mono">v1.0.0</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform px-4 pt-4"
    :class="[ scrolled ? 'translate-y-0' : 'translate-y-2' ]"
  >
    <div 
      class="max-w-7xl mx-auto rounded-full transition-all duration-500 flex items-center justify-between px-6 py-3"
      :class="[ 
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm border border-border/50' 
          : 'bg-transparent border-transparent' 
      ]"
    >
      <!-- Logo -->
      <a href="#hero" class="flex-shrink-0 z-50 text-xl font-heading font-bold text-primary group" @click="closeMenu">
        Rochat <span class="text-accent">&</span> Associés
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <a 
          v-for="link in links" 
          :key="link.to" 
          :href="link.to"
          class="text-sm font-medium transition-colors hover:text-accent"
          :class="[ scrolled ? 'text-text-primary' : 'text-primary' ]"
        >
          {{ $t(`nav.${link.key}`) }}
        </a>
      </nav>

      <!-- Desktop Actions -->
      <div class="hidden md:flex items-center gap-4">
        <LanguageSwitcher />
        <BaseButton variant="primary" size="sm" href="#contact">
          {{ $t('nav.cta') }}
        </BaseButton>
      </div>

      <!-- Mobile Hamburger -->
      <button 
        class="md:hidden z-50 p-2 -mr-2 text-primary focus:outline-none"
        @click="isOpen = !isOpen"
        :aria-label="$t('nav.about')"
      >
        <div class="w-6 h-5 relative flex flex-col justify-between">
          <span class="w-full h-0.5 bg-current transition-all duration-300 rounded-sm" :class="{ 'rotate-45 translate-y-2.5': isOpen }"></span>
          <span class="w-full h-0.5 bg-current transition-all duration-300 rounded-sm" :class="{ 'opacity-0': isOpen }"></span>
          <span class="w-full h-0.5 bg-current transition-all duration-300 rounded-sm" :class="{ '-rotate-45 -translate-y-2': isOpen }"></span>
        </div>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <div 
      class="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 transition-all duration-500 ease-in-out md:hidden flex flex-col pt-32 pb-8 px-6"
      :class="[ isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none' ]"
    >
      <nav class="flex flex-col gap-6 text-2xl font-heading font-bold text-primary mb-auto">
        <a 
          v-for="link in links" 
          :key="link.to" 
          :href="link.to"
          class="block hover:text-accent transition-colors"
          @click="closeMenu"
        >
          {{ $t(`nav.${link.key}`) }}
        </a>
      </nav>

      <div class="flex flex-col gap-6 mt-8">
        <div class="flex items-center justify-between border-b border-border pb-6">
          <span class="text-text-muted text-sm font-medium">Lang / Langue</span>
          <LanguageSwitcher />
        </div>
        
        <BaseButton variant="primary" size="lg" class="w-full" href="#contact" @click="closeMenu">
          {{ $t('nav.cta') }}
        </BaseButton>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.vue'

const scrolled = ref(false)
const isOpen = ref(false)

const links = [
  { key: 'services', to: '#services' },
  { key: 'about', to: '#about' },
  { key: 'whyUs', to: '#why-us' },
  { key: 'contact', to: '#contact' }
]

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

const closeMenu = () => {
  isOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

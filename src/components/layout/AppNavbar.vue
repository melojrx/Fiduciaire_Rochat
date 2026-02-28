<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 px-4 pt-4 transition-all duration-300"
  >
    <div
      class="max-w-7xl mx-auto flex items-center justify-between gap-4 px-6 py-3 rounded-full transition-all duration-500"
      :class="[
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-md border border-border/30'
          : 'bg-transparent'
      ]"
    >
      <!-- Logo -->
      <a
        href="#hero"
        class="flex-shrink-0 text-xl font-heading font-bold transition-colors duration-300 whitespace-nowrap"
        :class="[(scrolled || isOpen) ? 'text-primary' : 'text-white']"
        @click="closeMenu"
      >
        Rochat <span class="text-accent">&amp;</span> Associ&eacute;s
      </a>

      <!-- Desktop Navigation (center) -->
      <nav class="hidden lg:flex items-center gap-6 flex-1 justify-center">
        <a
          v-for="link in links"
          :key="link.to"
          :href="link.to"
          class="text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-accent"
          :class="[scrolled ? 'text-text-primary' : 'text-white/85 hover:text-white']"
        >
          {{ $t(`nav.${link.key}`) }}
        </a>
      </nav>

      <!-- Desktop Right Actions -->
      <div class="hidden lg:flex items-center gap-3 flex-shrink-0">
        <LanguageSwitcher />
        <BaseButton variant="accent" size="sm" href="#contact" class="whitespace-nowrap">
          {{ $t('nav.cta') }}
        </BaseButton>
      </div>

      <!-- Mobile: Right side (Language + Hamburger) -->
      <div class="lg:hidden flex items-center gap-3">
        <LanguageSwitcher />
        <button
          class="flex-shrink-0 w-10 h-10 flex flex-col items-center justify-center gap-[5px] focus:outline-none transition-colors duration-300 rounded-full"
          :class="[(scrolled || isOpen) ? 'text-primary' : 'text-white']"
          @click="isOpen = !isOpen"
          :aria-label="isOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isOpen"
        >
          <span
            class="w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center"
            :class="{ 'rotate-45 translate-y-[7px]': isOpen }"
          ></span>
          <span
            class="w-5 h-0.5 bg-current rounded-full transition-all duration-300"
            :class="{ 'opacity-0 scale-x-0': isOpen }"
          ></span>
          <span
            class="w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center"
            :class="{ '-rotate-45 -translate-y-[7px]': isOpen }"
          ></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Teleport to="body">
      <div
        class="fixed inset-0 bg-white z-40 flex flex-col pt-24 pb-10 px-8 lg:hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :class="[isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4']"
      >
        <nav class="flex flex-col gap-2 flex-1">
          <a
            v-for="link in links"
            :key="link.to"
            :href="link.to"
            class="text-3xl font-heading font-bold text-primary hover:text-accent transition-colors py-3 border-b border-border/50 last:border-0"
            @click="closeMenu"
          >
            {{ $t(`nav.${link.key}`) }}
          </a>
        </nav>

        <div class="mt-8 flex flex-col gap-4">
          <BaseButton variant="accent" size="lg" class="w-full" href="#contact" @click="closeMenu">
            {{ $t('nav.cta') }}
          </BaseButton>
          <p class="text-center text-xs text-text-muted font-mono tracking-widest">
            FIDUCIAIRE ROCHAT &amp; ASSOCI&Eacute;S — LAUSANNE
          </p>
        </div>
      </div>
    </Teleport>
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
  scrolled.value = window.scrollY > 60
  // Close mobile menu on scroll
  if (window.scrollY > 10 && isOpen.value) {
    isOpen.value = false
  }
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

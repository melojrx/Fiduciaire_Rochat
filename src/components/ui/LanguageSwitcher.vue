<template>
  <button
    class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-white/90 shadow-sm backdrop-blur-md transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    @click="toggleLocale"
    :aria-label="currentLocale === 'fr' ? 'Switch to English' : 'Passer en Français'"
    title="Switch Language"
  >
    <span class="text-sm font-medium" :class="{ 'text-primary': currentLocale === 'fr', 'text-text-muted': currentLocale !== 'fr' }">FR</span>
    <span class="w-[1px] h-3 bg-border"></span>
    <span class="text-sm font-medium" :class="{ 'text-primary': currentLocale === 'en', 'text-text-muted': currentLocale !== 'en' }">EN</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const currentLocale = computed(() => locale.value)

const toggleLocale = () => {
  const newLocale = locale.value === 'fr' ? 'en' : 'fr'
  locale.value = newLocale
  localStorage.setItem('lang', newLocale)
  
  // Update document language for a11y
  document.documentElement.lang = newLocale
}
</script>

<template>
  <div class="relative min-h-screen bg-white overflow-hidden text-text-primary">
    <AppNavbar />
    
    <main id="main">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>

    <AppFooter />
    <CookieBanner />
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import WhyUsSection from '@/components/sections/WhyUsSection.vue'
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import CookieBanner from '@/components/ui/CookieBanner.vue'

const { t } = useI18n()

// Base SEO configuration
useHead({
  title: 'Fiduciaire Rochat & Associés',
  meta: [
    { name: 'description', content: t('about.desc2') }
  ]
})
</script>

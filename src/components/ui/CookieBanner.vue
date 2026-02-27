<template>
  <Teleport to="body">
    <transition name="slide-up">
      <div v-if="isVisible" class="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:w-[400px] z-[9999] bg-white p-6 rounded-2xl shadow-2xl border border-border">
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-2 text-primary font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M216.71,114.62A87.95,87.95,0,0,0,141.38,39.29a8,8,0,0,0-9.87,1.82,40,40,0,0,1-58,.56,8,8,0,0,0-10.9-10.8A88,88,0,1,0,214.89,124.5,8,8,0,0,0,216.71,114.62ZM128,216a72,72,0,0,1-66.52-44.64,55.48,55.48,0,0,0,49-16.14,8,8,0,0,0,.68-10.74,24,24,0,0,1,34.12-34.12,8,8,0,0,0,10.74-.68,55.48,55.48,0,0,0,16.14-49A72.06,72.06,0,0,1,128,216ZM104,116a12,12,0,1,1-12-12A12,12,0,0,1,104,116Zm32,48a12,12,0,1,1-12-12A12,12,0,0,1,136,164Zm48-28a12,12,0,1,1-12-12A12,12,0,0,1,184,136Z"></path></svg>
            <span>Respect de votre vie privée</span>
          </div>
        </div>
        
        <p class="text-sm text-text-muted leading-relaxed mb-6 font-body">
          Nous utilisons des cookies pour analyser notre trafic (Google Analytics). 
          Vous pouvez choisir de les accepter ou de continuer uniquement avec les cookies strictement nécessaires.
        </p>

        <div class="flex flex-col sm:flex-row gap-3">
          <BaseButton variant="primary" size="sm" class="flex-1" @click="acceptCookies">
            Tout accepter
          </BaseButton>
          <BaseButton variant="outline" size="sm" class="flex-1" @click="rejectCookies">
            Refuser
          </BaseButton>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const isVisible = ref(false)

onMounted(() => {
  const consent = localStorage.getItem('cookie_consent')
  if (!consent) {
    // Small delay to not aggressively block user immediately on load
    setTimeout(() => {
      isVisible.value = true
    }, 2000)
  }
})

const injectGA = () => {
  // Mock GA injection behavior
  const gaId = import.meta.env.VITE_GA4_ID
  if (!gaId) return
  
  console.log('Injecting Google Analytics snippet for', gaId)
  
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script)

  const inlineScript = document.createElement('script')
  inlineScript.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${gaId}');
  `
  document.head.appendChild(inlineScript)
}

const acceptCookies = () => {
  localStorage.setItem('cookie_consent', 'accepted')
  isVisible.value = false
  injectGA()
}

const rejectCookies = () => {
  localStorage.setItem('cookie_consent', 'rejected')
  isVisible.value = false
}
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>

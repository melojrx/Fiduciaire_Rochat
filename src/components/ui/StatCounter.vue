<template>
  <div class="flex flex-col gap-2" ref="container">
    <div class="text-4xl lg:text-5xl font-heading font-bold text-accent flex items-baseline">
      <span ref="numberRef">0</span>
      <span class="text-2xl lg:text-3xl">{{ suffix }}</span>
    </div>
    <div class="text-sm lg:text-base text-text-muted font-body">
      {{ label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const props = defineProps<{
  value: number
  suffix?: string
  label: string
}>()

const container = ref<HTMLElement | null>(null)
const numberRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!container.value || !numberRef.value) return

  gsap.to(numberRef.value, {
    innerText: props.value,
    snap: { innerText: 1 },
    duration: 2.5,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: container.value,
      start: 'top 85%',
      once: true
    }
  })
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(t => t.kill())
})
</script>

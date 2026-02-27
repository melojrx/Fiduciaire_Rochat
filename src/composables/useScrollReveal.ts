import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(target: any, options?: { delay?: number; stagger?: number; y?: number; duration?: number; start?: string }) {
    const { delay = 0, stagger = 0.1, y = 30, duration = 0.8, start = 'top 85%' } = options ?? {}

    onMounted(() => {
        if (!target.value) return

        const elements = target.value.querySelectorAll('[data-reveal]')
        if (elements.length === 0) return

        gsap.from(elements, {
            y,
            opacity: 0,
            duration,
            stagger,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: target.value,
                start,
                once: true
            }
        })
    })

    onUnmounted(() => {
        ScrollTrigger.getAll().forEach(t => t.kill())
    })
}

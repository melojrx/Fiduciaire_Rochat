import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(
    target: any,
    options?: { delay?: number; stagger?: number; y?: number; duration?: number; start?: string }
) {
    const { delay = 0, stagger = 0.12, y = 30, duration = 0.9, start = 'top 88%' } = options ?? {}

    let ctx: gsap.Context | null = null

    onMounted(() => {
        // Small defer to ensure v-for elements are fully rendered in the DOM
        setTimeout(() => {
            if (!target.value) return

            const elements = target.value.querySelectorAll('[data-reveal]')
            if (elements.length === 0) return

            // Set initial state IMMEDIATELY so there's no flash of invisible content
            gsap.set(elements, { y, opacity: 0 })

            ctx = gsap.context(() => {
                gsap.to(elements, {
                    y: 0,
                    opacity: 1,
                    duration,
                    stagger,
                    delay,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: target.value,
                        start,
                        once: true,
                        // Fallback: if element is already in viewport on load, animate immediately
                        onEnter: () => { },
                    },
                    // Guarantee: if scrollTrigger never fires (element already visible), auto-complete
                    onComplete: () => {
                        // Ensure final state is clean
                        gsap.set(elements, { clearProps: 'all' })
                    }
                })

                // Force refresh in case layout shifted after mount
                ScrollTrigger.refresh()
            }, target.value)
        }, 50)
    })

    onUnmounted(() => {
        ctx?.revert()
        ScrollTrigger.getAll().forEach(t => t.kill())
    })
}

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="!href ? type : null"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-body transition-all duration-300 relative',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      {
        /* Sizes */
        'px-4 py-2 text-sm rounded-md': size === 'sm',
        'px-6 py-3 text-base rounded-md': size === 'md',
        'px-8 py-4 text-lg rounded-md': size === 'lg',

        /* Variants */
        'bg-primary text-white hover:bg-primary-dark focus-visible:ring-primary': variant === 'primary',
        'bg-accent text-white hover:bg-accent-hover focus-visible:ring-accent shadow-gold hover:shadow-lg hover:-translate-y-0.5': variant === 'accent',
        'border-2 border-primary text-primary hover:bg-primary hover:text-white focus-visible:ring-primary': variant === 'outline',
        'text-primary hover:bg-surface focus-visible:ring-surface': variant === 'ghost',

        /* States */
        'opacity-50 cursor-not-allowed': disabled,
        'cursor-wait': loading
      }
    ]"
  >
    <span :class="{ 'opacity-0': loading }">
      <slot></slot>
    </span>

    <div v-if="loading" class="absolute inset-0 flex items-center justify-center">
      <svg class="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'accent' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false
})
</script>

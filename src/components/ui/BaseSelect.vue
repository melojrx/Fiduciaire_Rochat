<template>
  <div class="flex flex-col gap-1 w-full">
    <label v-if="label" :for="id" class="text-sm font-medium text-text-primary mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <select
        :id="id"
        :value="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
        :disabled="disabled"
        :class="[
          'w-full bg-surface border rounded-md px-4 py-3 text-base font-body transition-colors outline-none appearance-none',
          'focus:ring-2 focus:ring-accent/50 focus:border-accent',
          { 'text-text-muted': !modelValue },
          { 'border-red-500 focus:ring-red-500/50 focus:border-red-500': error },
          { 'border-border': !error },
          { 'opacity-60 cursor-not-allowed bg-gray-100': disabled }
        ]"
      >
        <option value="" disabled selected>{{ placeholder }}</option>
        <option v-for="opt in options" :key="opt.value" :value="opt.value" class="text-text-primary">
          {{ opt.label }}
        </option>
      </select>
      
      <!-- Custom Select Chevron -->
      <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path></svg>
      </div>
    </div>
    <span v-if="error" class="text-xs text-red-500 mt-1 font-medium">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
export interface SelectOption {
  label: string
  value: string | number
}

withDefaults(defineProps<{
  id: string
  label?: string
  modelValue: string | number
  options: SelectOption[]
  placeholder?: string
  error?: string
  disabled?: boolean
}>(), {
  placeholder: 'Select...',
  disabled: false
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

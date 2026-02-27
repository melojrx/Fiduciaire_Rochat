<template>
  <div class="flex flex-col gap-1 w-full">
    <label v-if="label" :for="id" class="text-sm font-medium text-text-primary mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <textarea
        :id="id"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
        :placeholder="placeholder"
        :rows="rows"
        :disabled="disabled"
        :class="[
          'w-full bg-surface border rounded-md px-4 py-3 text-base font-body transition-colors outline-none resize-y min-h-[120px]',
          'focus:ring-2 focus:ring-accent/50 focus:border-accent',
          { 'border-red-500 focus:ring-red-500/50 focus:border-red-500': error },
          { 'border-border': !error },
          { 'opacity-60 cursor-not-allowed bg-gray-100': disabled }
        ]"
      ></textarea>
    </div>
    <span v-if="error" class="text-xs text-red-500 mt-1 font-medium">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  id: string
  label?: string
  modelValue: string
  placeholder?: string
  rows?: number
  error?: string
  disabled?: boolean
}>(), {
  rows: 4,
  disabled: false
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <section id="contact" class="py-24 lg:py-32 bg-surface relative" ref="sectionRef">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
      
      <!-- Left: Info & Map -->
      <div class="flex flex-col" data-reveal>
        <SectionLabel>{{ $t('contact.label') }}</SectionLabel>
        
        <h2 class="text-[clamp(2.5rem,4vw,3.5rem)] text-primary font-heading font-bold mt-4 leading-tight mb-8">
          {{ $t('contact.title') }}
        </h2>

        <!-- Contact Cards -->
        <div class="flex flex-col gap-6 mb-12">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center text-accent flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z"></path></svg>
            </div>
            <div>
              <h4 class="font-bold text-primary mb-1">{{ $t('contact.info.findUs') }}</h4>
              <address class="text-text-muted text-base not-italic">
                Avenue de la Gare 18 <br/> 1003 Lausanne, CH
              </address>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center text-accent flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.41-38.83-38.83l20.78-24.34a8.12,8.12,0,0,0,.56-.75,16,16,0,0,0,1.4-15.17l-.06-.13L97.63,33.64m0,0A16,16,0,0,0,82.73,24H36A12,12,0,0,0,24,36C24,146.46,109.54,232,220,232a12,12,0,0,0,12-12V173.27a16,16,0,0,0-9.64-14.81Z"></path></svg>
            </div>
            <div>
              <h4 class="font-bold text-primary mb-1">{{ $t('contact.info.callUs') }}</h4>
              <a href="tel:+41213124567" class="text-text-muted text-base hover:text-accent transition-colors">+41 21 312 45 67</a>
            </div>
          </div>
        </div>

        <!-- Google Maps Embed Fallback -->
        <div class="w-full h-64 bg-gray-200 rounded-3xl overflow-hidden shadow-inner relative border border-border">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2744.331575824967!2d6.630084715594947!3d46.51965347912759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c2e33b66497f3%3A0x8eb23f8b5f5cc1!2sAv.%20de%20la%20Gare%2018%2C%201003%20Lausanne%2C%20Switzerland!5e0!3m2!1sen!2sbr!4v1680000000000!5m2!1sen!2sbr" 
            width="100%" 
            height="100%" 
            style="border:0;" 
            allowfullscreen 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>

      <!-- Right: Contact Form -->
      <div class="bg-white/95 backdrop-blur-sm p-8 lg:p-12 rounded-[2.5rem] shadow-xl border border-border relative" data-reveal>
        <form @submit.prevent="onSubmit" class="flex flex-col gap-6 relative z-10">
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput 
              id="firstName" 
              :label="$t('contact.form.firstName')" 
              v-model="firstName" 
              :error="errors.firstName" 
              :disabled="isSubmitting"
            />
            <BaseInput 
              id="lastName" 
              :label="$t('contact.form.lastName')" 
              v-model="lastName" 
              :error="errors.lastName" 
              :disabled="isSubmitting"
            />
          </div>

          <BaseInput 
            id="email" 
            type="email" 
            :label="$t('contact.form.email')" 
            v-model="email" 
            :error="errors.email" 
            :disabled="isSubmitting"
          />

          <BaseInput 
            id="phone" 
            type="tel" 
            :label="$t('contact.form.phone')" 
            v-model="phone" 
            :error="errors.phone" 
            :disabled="isSubmitting"
          />

          <BaseSelect 
            id="service" 
            :label="$t('contact.form.service')" 
            v-model="service" 
            :options="serviceOptions" 
            :error="errors.service" 
            :disabled="isSubmitting"
          />

          <BaseTextarea 
            id="message" 
            :label="$t('contact.form.message')" 
            v-model="message" 
            :error="errors.message" 
            :disabled="isSubmitting"
          />

          <!-- Status Messages -->
          <div v-if="submitStatus === 'success'" class="p-4 rounded-lg bg-green-50 text-green-700 text-sm font-medium border border-green-200">
            {{ $t('contact.form.success') }}
          </div>
          <div v-if="submitStatus === 'error'" class="p-4 rounded-lg bg-red-50 text-red-700 text-sm font-medium border border-red-200">
            {{ $t('contact.form.error') }}
          </div>

          <BaseButton 
            type="submit" 
            variant="primary" 
            size="lg" 
            class="w-full mt-4" 
            :loading="isSubmitting"
          >
            {{ $t('contact.form.submit') }}
          </BaseButton>

        </form>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from 'vue-i18n'
import { useForm, useField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
// import emailjs from '@emailjs/browser'

import SectionLabel from '@/components/ui/SectionLabel.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
const sectionRef = ref(null)

useScrollReveal(sectionRef, { stagger: 0.1, y: 30 })

// Form Schema
const schema = toTypedSchema(
  z.object({
    firstName: z.string().min(2, { message: 'Requis / Required (min 2)' }),
    lastName: z.string().min(2, { message: 'Requis / Required' }),
    email: z.string().email({ message: 'Email invalide / Invalid email' }),
    phone: z.string().optional(),
    service: z.string().min(1, { message: 'Sélectionnez un service / Select a service' }),
    message: z.string().min(10, { message: 'Message trop court / Message too short' })
  })
)

const { handleSubmit, errors, isSubmitting, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  }
})

const { value: firstName } = useField<string>('firstName')
const { value: lastName } = useField<string>('lastName')
const { value: email } = useField<string>('email')
const { value: phone } = useField<string>('phone')
const { value: service } = useField<string>('service')
const { value: message } = useField<string>('message')

const submitStatus = ref<'idle' | 'success' | 'error'>('idle')

// Load service options dynamically from i18n
const serviceOptions = computed(() => [
  { value: 'accounting', label: t('services.items.accounting.title') },
  { value: 'tax', label: t('services.items.tax.title') },
  { value: 'vat', label: t('services.items.vat.title') },
  { value: 'formation', label: t('services.items.formation.title') },
  { value: 'payroll', label: t('services.items.payroll.title') },
  { value: 'audit', label: t('services.items.audit.title') }
])

const onSubmit = handleSubmit(async (values) => {
  submitStatus.value = 'idle'
  
  try {
    // Note: In real production, parameters come from .env
    // await emailjs.send(
    //   import.meta.env.VITE_EMAILJS_SERVICE_ID,
    //   import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    //   { ...values },
    //   import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    // )
    
    // Simulating API Call
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Sending to EmailJS:', values)
    
    submitStatus.value = 'success'
    resetForm()
  } catch (error) {
    console.error(error)
    submitStatus.value = 'error'
  }
})
</script>

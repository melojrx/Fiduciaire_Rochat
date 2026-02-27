import { createI18n } from 'vue-i18n'
import fr from '../locales/fr.ts'
import en from '../locales/en.ts'

export const i18n = createI18n({
    legacy: false,
    locale: localStorage.getItem('lang') || 'fr',
    fallbackLocale: 'fr',
    messages: {
        fr,
        en
    }
})

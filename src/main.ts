import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue'

import './assets/styles/main.css'
import App from './App.vue'

import { i18n } from './plugins/i18n.ts'
import router from './router/index.ts'

const app = createApp(App)
const head = createHead()
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(i18n)
app.use(head)

app.mount('#app')

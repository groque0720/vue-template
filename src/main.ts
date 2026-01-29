import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { createWebSocketPlugin } from '../plugins/websocket'

import App from './App.vue'
import router from './router'

// === WebSocket dinámico según entorno ===
const apiUrl = import.meta.env.VITE_API_URL || ''
const wsProtocol = apiUrl.startsWith('https') ? 'wss' : 'ws'
// const wsUrl = apiUrl.replace(/^https?:/, wsProtocol + ':') + '/ws/notificaciones/'
const wsUrl = apiUrl.replace(/^https?:/, wsProtocol + ':') + '/ws/v1/notifications/'
const wsPlugin = createWebSocketPlugin(wsUrl)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueQueryPlugin, { queryClient: new QueryClient() })
app.use(wsPlugin)

app.mount('#app')

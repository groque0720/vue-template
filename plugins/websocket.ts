/* eslint-disable @typescript-eslint/no-explicit-any */
import type { App } from 'vue'

export interface WebSocketService {
  send: (type: string, payload: any) => void
}

export function createWebSocketPlugin(wsUrl: string) {
  let socket: WebSocket | null = null

  function connect() {
    socket = new WebSocket(wsUrl)

    socket.addEventListener('open', () => {
      console.log('[WebSocket] ✅ Conectado', wsUrl)
    })

    socket.addEventListener('message', (event) => {
      try {
        const { type, payload } = JSON.parse(event.data)

        // Emitimos un CustomEvent para que lo escuchen los componentes
        window.dispatchEvent(new CustomEvent(`ws:${type}`, { detail: payload }))
      } catch (err) {
        console.error('[WebSocket] ❌ Error parseando mensaje', err)
      }
    })

    socket.addEventListener('close', () => {
      console.warn('[WebSocket] 🔄 Desconectado, reconectando en 3s...')
      setTimeout(connect, 3000)
    })
  }

  function send(type: string, payload: any) {
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type, payload }))
    } else {
      console.warn('[WebSocket] ❌ No conectado, no se envió')
    }
  }

  // Conectamos al crear el plugin
  connect()

  // Retornamos un plugin instalable en Vue
  return {
    install(app: App) {
      app.config.globalProperties.$ws = { send }
    }
  }
}

import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'
import { useFeederStore } from 'src/stores/feederStore'
import { createPinia } from 'pinia'

const pinia = createPinia()

const api = axios.create({
  baseURL: 'http://localhost:8080',
})

export default defineBoot(({ app, router }) => {
    // Registra o Pinia no app (só se ainda não foi registrado)
  app.use(pinia)

  // Cria uma instância do store
  const feederStore = useFeederStore()
  // 🔹 Adiciona token automaticamente em todas as requisições
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  // 🔹 Intercepta respostas de erro globais
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const { status } = error.response

        if (status === 401 || status === 403) {
          feederStore.clear()
          // ⚠️ Usa o router recebido pelo boot
          router.push('/login')
        }
      }

      return Promise.reject(error)
    }
  )

  // 🔹 Injeta axios globalmente
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
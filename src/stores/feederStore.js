import { defineStore } from 'pinia'
import { Notify } from 'quasar'
import { api } from 'boot/axios'

export const useFeederStore = defineStore('feeder', {
  state: () => ({
    currentDevice: null,   // alimentador selecionado
    devices: [],           // lista de dispositivos do usuário
  }),

  getters: {
    hasDevice: (state) => !!state.currentDevice,
  },

  actions: {
    setDevices(devices) {
      this.devices = devices || [];
    },

    setCurrentDevice(device) {
      this.currentDevice = device
      // opcional: salva no localStorage pra manter entre sessões
      localStorage.setItem('mac_device', device.mac_device)
      localStorage.setItem('alias', device.alias)
    },

    loadFromLocalStorage() {
      const mac_device = localStorage.getItem('mac_device')
      const alias = localStorage.getItem('alias')
      if (mac_device && alias) {
        this.currentDevice = { mac_device, alias }
      }
    },

    clear() {
      this.currentDevice = null
      this.devices = []
      // Limpa localStorage
      localStorage.clear()
      // localStorage.removeItem('email')
      // localStorage.removeItem('token')
      // localStorage.removeItem('mac_device')
      // localStorage.removeItem('alias')
    },
    async updateAlias(mac_device, alias) {
      try {
        await api.post('/updateAlias', {
          mac_device,
          alias
        })

        this.setCurrentDevice({ mac_device, alias });

        Notify.create({
          type: 'positive',
          message: 'Nome atualizado com sucesso'
        })
      } catch (err) {
        Notify.create({
          type: 'negative',
          message: 'Erro ao atualizar nome'
        })
        throw err
      }
    }
  }
})

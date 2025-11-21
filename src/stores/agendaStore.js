import { defineStore } from 'pinia'
import { api } from 'boot/axios'
import { Notify } from 'quasar'

export const useAgendaStore = defineStore('agenda', {
  state: () => ({
    flag: null,
    days: [],
    agenda: {},
    carregadoDoCache: false
  }),

  actions: {
    async loadAgenda(currentDevice) {
      const localFlag = localStorage.getItem('agenda_flag')
      const localData = localStorage.getItem('agenda_data')

      try {
        const res = await api.get('/agenda-horarios', { params: { mac_device: currentDevice.mac_device, flag: localFlag } });
        // const flagDevice = res.data.response.flag;
        const flagStatus = res.data.response.status;

        // 🔹 Se o servidor disser que nada mudou, usa cache
        if (!flagStatus && localData) {

          this.days = JSON.parse(localData);;
          this.flag = localFlag;

          Notify.create({
            type: 'positive',
            message: 'Agenda sincronizada.',
            timeout: 5000,
          })
          return true;   // resolve a promise
        }
        // 🔹 Caso contrário, atualiza
        else if (res.data.response.days) {
          const normalized = res.data.response.days.reduce((acc, item) => {
            acc[item.day_week] = item.events || [];
            return acc;
          }, {});

          this.days = normalized;
          this.flag = res.data.response.flag;

          localStorage.setItem('agenda_data', JSON.stringify(normalized));
          localStorage.setItem('agenda_flag', this.flag);

          Notify.create({
            type: 'positive',
            message: 'Agenda sincronizada.',
            timeout: 5000,
          })
          return true;   // resolve a promise
        }
        return false;   // caso extremo
      } catch {
        // se falhar e houver cache local, usa ele
        if (localData) {

          this.days = JSON.parse(localData);
          this.flag = localFlag
          this.carregadoDoCache = true

          Notify.create({
            type: 'warning',
            message: 'Sem conexão com o alimentador. A agenda foi carregada do cache local.',
            timeout: 5000,
            position: 'top'
          })
          return true;   // resolve a promise mesmo com cache
        } else {
          Notify.create({
            type: 'negative',
            message: 'Falha ao carregar a agenda e nenhum dado local foi encontrado.',
            timeout: 5000,
            position: 'top'
          })
          return false;
        }
      }
    },
    loadAgendaFromLocalStorage() {
      const tempAgenda = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
      this.days.forEach(day => {
        const dayNum = parseInt(day.day_week);
        tempAgenda[dayNum - 1] = day.events.map(ev => ({
          hora: parseInt(ev.hour),
          minuto: parseInt(ev.minute),
          porcoes: parseInt(ev.portion)
        }));
      });

      this.agenda = tempAgenda;
      console.log(tempAgenda);
    },

    async createAgenda(currentDevice, form) {
      try {
        const payload = {
          mac_device: currentDevice.mac_device,
          day_week: form.day_week,   // pega o dia da URL
          hour: form.hour,
          minute: form.minute,
          portion: form.portion
        }
        const res = await api.post('/inserir-horario', payload);

        Notify.create({
          type: 'positive',
          message: res.data?.message,
        })
        return res;
      } catch (error) {

        Notify.create({
          type: 'negative',
          message: error.response?.data?.error || 'Sem conexão com o servidor.'
        })
        throw error;
      }
    },

    async editAgenda(currentDevice, form) {
      try {
        const payload = {
          mac_device: currentDevice.mac_device,
          day_week: form.day_week,   // pega o dia da URL
          index: form.index,
          hour: form.hour,
          minute: form.minute,
          portion: form.portion
        }
        const res = await api.post('/editar-horario', payload);

        Notify.create({
          type: 'positive',
          message: res.data?.message,
        })
        return res;
      } catch (error) {
        Notify.create({
          type: 'negative',
          message: error.response?.data?.error || 'Sem conexão com o servidor.'
        })
        throw error;
      }

    },
    async deleteAgenda(currentDevice, day, idx) {

      const payload = {
        mac_device: currentDevice.mac_device,
        day_week: day,   // pega o dia da URL
        index: idx,
      }

      const res = await api.post('/deletar-horario', payload);

      Notify.create({
        type: 'positive',
        message: res.data?.message,
      })

      return res;
    }
  }
})
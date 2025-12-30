<template>
  <q-page class="q-pa-md">

    <div class="text-h5 text-primary text-center q-mb-md">
      ⏰ Ajuste do Relógio Interno
    </div>

    <!-- Horário atual do dispositivo IoT -->
    <q-card class="q-pa-md q-mb-lg text-center">
      <div class="text-caption text-secondary">Horário atual do alimentador</div>
      <div class="text-h4 text-dark q-mt-sm">{{ horarioAtual }}</div>

      <q-btn color="primary" flat icon="refresh" label="Sincronizar" class="q-mt-md" @click="atualizarHorario" />
    </q-card>

    <!-- Formulário -->
    <q-card class="q-pa-md">
      <div class="text-body1 text-center text-primary q-mb-md">
        Ajustar manualmente data e hora
      </div>

      <q-form @submit.prevent="salvarHorario">

        <q-input filled v-model="dataNova" mask="##/##/####" label="Data" readonly class="q-mb-md">
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer" />
          </template>
          <q-popup-proxy transition-show="scale" transition-hide="scale">
            <q-date v-model="dataNova" mask="DD/MM/YYYY" />
          </q-popup-proxy>
        </q-input>

        <q-input filled v-model="horaNova" mask="##:##:##" label="Hora" readonly class="q-mb-md">
          <template v-slot:append>
            <q-icon name="schedule" class="cursor-pointer" />
          </template>
          <q-popup-proxy transition-show="scale" transition-hide="scale">
            <q-time v-model="horaNova" format24h mask="HH:mm:ss" />
          </q-popup-proxy>
        </q-input>

        <q-btn label="Salvar horário" type="submit" color="primary" class="full-width" rounded />
      </q-form>
    </q-card>
  </q-page>
</template>

<script>
import { api } from 'src/boot/axios';
import { useFeederStore } from 'src/stores/feederStore';
export default {
  data() {
    return {
      feederStore: useFeederStore(),
      horarioAtual: "Carregando...",
      dataNova: "",
      horaNova: "",
      minuto: "",
      hora: "",
      dia: "",
      mes: "",
      ano: "",
      dia_semana: "",
      mm: "",
      hh: "",
      ss: ""
    }
  },

  mounted() {
    this.feederStore.loadFromLocalStorage();
    this.atualizarHorario();
    this.preencherHorarioDoDispositivo();
  },
  watch: {
    dataNova(novaData) {
      if (!novaData) return;
      // novaData = "DD/MM/YYYY"
      const [dia, mes, ano] = novaData.split('/');
      this.dia = Number(dia);
      this.mes = Number(mes);
      this.ano = Number(ano);

      // Atualiza dia da semana automaticamente
      const d = new Date(`${ano}-${mes}-${dia}`);
      this.dia_semana = d.getDay() + 1;
    },

    horaNova(novaHora) {
      if (!novaHora) return;
      const [hh, mm, ss] = novaHora.split(':');
      this.hora = Number(hh);
      this.minuto = Number(mm);
      this.segundo = Number(ss);
    }
  },

  methods: {
    preencherHorarioDoDispositivo() {
      const agora = new Date();
      // 🗓 Data no formato brasileiro "DD/MM/YYYY" para exibir
      this.dia = String(agora.getDate()).padStart(2, '0');
      this.mes = String(agora.getMonth() + 1).padStart(2, '0');
      this.ano = agora.getFullYear();
      this.dia_semana = agora.getDay();
      this.dataNova = `${this.dia}/${this.mes}/${this.ano}`;

      // ⏰ Horário em "HH:mm"
      this.hh = String(agora.getHours()).padStart(2, '0');
      this.mm = String(agora.getMinutes()).padStart(2, '0');
      this.ss = String(agora.getSeconds()).padStart(2, '0');
      this.horaNova = `${this.hh}:${this.mm}:${this.ss}`;
    },
    atualizarHorario() {
      const agora = new Date()
      this.horarioAtual = agora.toLocaleString('pt-BR', { hour12: false })
      this.preencherHorarioDoDispositivo()
    },
    async salvarHorario() {
      const payload = {
        mac_device: this.feederStore.currentDevice.mac_device,
        segundo: Number(this.segundo),
        minuto: Number(this.minuto),
        hora: Number(this.hora),
        dia: Number(this.dia),
        mes: Number(this.mes),
        ano: Number(this.ano),
        semana: Number(this.dia_semana)
      };

      try {
        const res = await api.post("/inserir-relogio", payload);
        this.$q.notify({
          type: 'positive',
          message: res.data?.message || 'Horário enviado ao alimentador'
        })
      } catch (error) {
        this.$q.notify({
          type: 'negative',
          message: error.response?.data?.error || 'Sem conexão com o servidor.'
        })
      }
    }
  }
}
</script>

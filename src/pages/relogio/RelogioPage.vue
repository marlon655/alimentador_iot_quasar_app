<template>
  <q-page class="q-pa-md">

    <div class="text-h5 text-primary text-center q-mb-md">
      ⏰ Ajuste do Relógio Interno
    </div>

    <!-- Mostra o horário atual -->
    <q-card class="q-pa-md q-mb-lg text-center">
      <div class="text-body1 text-secondary">Horário atual do alimentador</div>
      <div class="text-h4 text-dark q-mt-sm">{{ horarioAtual }}</div>
      <q-btn color="primary" flat icon="refresh" label="Atualizar" class="q-mt-md"
             @click="atualizarHorario" />
    </q-card>

    <!-- Formulário para editar -->
    <q-card class="q-pa-md">
      <div class="text-body1 text-center text-primary q-mb-md">
        Ajustar novo horário
      </div>

      <q-form @submit.prevent="salvarHorario">
        <q-input
          filled
          v-model="dataNova"
          type="date"
          label="Data"
          class="q-mb-md"
        />
        <q-input
          filled
          v-model="horaNova"
          type="time"
          label="Hora"
          class="q-mb-md"
        />

        <q-btn
          label="Salvar horário"
          type="submit"
          color="primary"
          class="full-width"
          rounded
        />
      </q-form>
    </q-card>
  </q-page>
</template>

<script>
export default {
  name: 'RelogioPage',
  data() {
    return {
      horarioAtual: '--:--:--',
      dataNova: '',
      horaNova: ''
    }
  },
  created() {
    this.atualizarHorario()
  },
  methods: {
    atualizarHorario() {
      // 🔄 Aqui você chamaria sua API ou comando para pegar o horário do RTC
      // Exemplo mock:
      const agora = new Date()
      this.horarioAtual = agora.toLocaleString('pt-BR', {
        hour12: false
      })
    },
    salvarHorario() {
      // 🚀 Aqui você envia a nova data/hora para o backend / Pico
      console.log('Novo horário para o RTC:', this.dataNova, this.horaNova)

      // Exemplo de feedback
      this.$q.notify({
        color: 'positive',
        message: 'Horário enviado para o alimentador!',
        icon: 'check'
      })
    }
  }
}
</script>

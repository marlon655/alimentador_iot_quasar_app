<template>
  <q-page class="q-pa-md bg-grey-1">
    <q-card class="q-pa-lg shadow-2" style="max-width: 760px; margin: auto; border-radius: 20px;">
      <q-card-section>
        <div class="text-h6 text-primary text-center q-mb-md">
          {{ editMode ? 'Editar Horário' : 'Novo Horário' }}
        </div>

        <!-- Dia da semana -->
        <q-select
          v-model="form.dia"
          :options="diasOptions"
          label="Dia da Semana"
          filled
          emit-value
          map-options
          class="q-mb-md"
        />

        <!-- Hora -->
        <q-input
          v-model="form.hora"
          label="Hora"
          filled
          mask="##"
          :rules="[val => val >= 0 && val <= 23 || '0 a 23']"
          class="q-mb-md"
        >
          <template v-slot:append>
            <q-icon name="schedule" />
          </template>
        </q-input>

        <!-- Minuto -->
        <q-input
          v-model="form.minuto"
          label="Minuto"
          filled
          mask="##"
          :rules="[val => val >= 0 && val <= 59 || '0 a 59']"
          class="q-mb-md"
        >
          <template v-slot:append>
            <q-icon name="access_time" />
          </template>
        </q-input>

        <!-- Porções -->
        <q-input
          v-model.number="form.porcoes"
          type="number"
          label="Porções"
          filled
          :rules="[val => val > 0 || 'Informe um valor']"
          class="q-mb-md"
        >
          <template v-slot:append>
            <q-icon name="pets" />
          </template>
        </q-input>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="secondary" @click="cancelar" />
        <q-btn label="Salvar" color="primary" @click="salvar" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script>
export default {
  name: 'AgendaForm',
  props: {
    editMode: Boolean, // true quando for edição
    initialData: Object // { dia, hora, minuto, porcoes }
  },
  data() {
    return {
         isEdit: false,
      diasOptions: [
        { label: 'Domingo', value: 1 },
        { label: 'Segunda', value: 2 },
        { label: 'Terça', value: 3 },
        { label: 'Quarta', value: 4 },
        { label: 'Quinta', value: 5 },
        { label: 'Sexta', value: 6 },
        { label: 'Sábado', value: 7 }
      ],
      form: {
        dia: null,
        hora: '',
        minuto: '',
        porcoes: ''
      }
    }
  },  
  created() {
    // Se a rota tiver um :id, é edição
    if (this.$route.params.id) {
      this.isEdit = true
      // Aqui você pode buscar os dados para edição
      // Exemplo:
      // this.horario = buscarHorario(this.$route.params.id)
    }
  },
  mounted() {
    if (this.initialData) {
      this.form = { ...this.initialData }
    }
  },
  methods: {
    cancelar() {
      this.$router.back()
    },
    // salvar() {
    //   if (this.isEdit) {
    //     console.log('Editar', this.$route.params.id, this.horario)
    //   } else {
    //     console.log('Criar novo', this.horario)
    //   },
    salvar() {
      // Validação simples
      if (!this.form.dia || this.form.hora === '' || this.form.minuto === '' || !this.form.porcoes) {
        this.$q.notify({ type: 'negative', message: 'Preencha todos os campos!' })
        return
      }

      // Enviar dados para o backend ou Vuex/Pinia
      console.log('Dados salvos:', this.form)

      this.$q.notify({
        type: 'positive',
        message: this.editMode ? 'Horário atualizado!' : 'Horário adicionado!'
      })

      this.$router.back()
    }
  }
}
</script>

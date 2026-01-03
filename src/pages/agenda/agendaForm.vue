<template>
  <q-page class="q-pa-md bg-grey-1">
    <q-card class="q-pa-lg shadow-2" style="max-width: 760px; margin: auto; border-radius: 20px;">
      <q-card-section>
        <div class="text-h6 text-primary text-center q-mb-md">
          {{ editMode ? 'Editar Horário' : 'Novo Horário' }}
          <h4 class="q-my-none text-primary">{{ name_day }}</h4>
        </div>

        <!-- Hora -->
        <q-input v-model="form.hour" type="number" label="Hora" filled mask="##" :loading="loading"
          :rules="[val => val >= 0 && val <= 23 || '0 a 23']" class="q-mb-md">
          <template v-slot:append>
            <q-icon name="schedule" />
          </template>
        </q-input>

        <!-- Minuto -->
        <q-input v-model="form.minute" type="number" label="Minuto" filled mask="##" :loading="loading"
          :rules="[val => val >= 0 && val <= 59 || '0 a 59']" class="q-mb-md">
          <template v-slot:append>
            <q-icon name="access_time" />
          </template>
        </q-input>


        <!-- Porções -->
        <q-input v-model.number="form.portion" type="number" label="Porções" filled :loading="loading"
          :rules="[val => val > 0 && val <= 5 || 'Valor de 1 a 5']" class="q-mb-md">
          <template v-slot:append>
            <q-icon name="pets" />
          </template>
        </q-input>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="secondary" @click="cancelar" />
        <q-btn label="Salvar" color="primary" @click="salvar" :loading="loadingSave" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script>
import { useAgendaStore } from 'src/stores/agendaStore';
import { useFeederStore } from 'src/stores/feederStore';
export default {
  name: 'AgendaForm',
  props: ['dia', 'idx'],
  data() {
    return {
      editMode: false,
      loading: true,
      loadingSave: true,
      form: {
        index: null,
        day_week: null,
        hour: '',
        minute: '',
        portion: ''
      }
    }
  },
  mounted() {
    this.editMode = this.$route.name === 'editar-agenda';
    this.feederStore.loadFromLocalStorage();
    this.agendaStore.loadAgenda(this.feederStore.currentDevice)
      .finally(() => {
        this.setupEditMode();
        this.loading = false;
        this.loadingSave = false;
      });
  },
  computed: {
    agendaStore() {
      return useAgendaStore()
    },
    feederStore() {
      return useFeederStore()
    },
    name_day() {
      const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
      return diasSemana[this.dia - 1] // pois array começa em 0
    }
  },
  methods: {
    setupEditMode() {
      this.form.day_week = this.dia
      if (this.editMode) {
        const event = this.agendaStore.days[this.dia]?.[this.idx];
        if (event) {
          this.form.index = this.idx;
          this.form.hour = event.hour;
          this.form.minute = event.minute;
          this.form.portion = event.portion;
        } else {
          this.$router.push('/agenda'); // ou dashboard
        }
      }
    },

    cancelar() {
      this.$router.back()
    },
    async salvar() {
      // Validação simples
      if (!this.dia || this.form.hour === '' || this.form.minute === '' || !this.form.portion) {
        this.$q.notify({ type: 'negative', message: 'Preencha todos os campos!' })
        return
      }

      this.loadingSave = true;

      try {
        let res;

        if (this.editMode) {
          // Editar
          res = await this.agendaStore.editAgenda(this.feederStore.currentDevice, this.form);
          if (res?.data?.loadAgenda) {
            this.loadingSave = false;
            this.$router.push('/agenda');
          }
        } else {
          res = await this.agendaStore.createAgenda(this.feederStore.currentDevice, this.form);
          if (res?.data?.loadAgenda) {
            this.loadingSave = false;
            this.$router.push('/agenda');
          }
        }

        console.log(res?.data?.loadAgenda);
      } catch (error) {
        console.log(error);
        this.loadingSave = false;
      }
    }
  }
}
</script>

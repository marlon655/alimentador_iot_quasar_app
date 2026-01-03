<template>
  <q-page class="q-pa-md bg-grey-1">

    <div class="row items-center justify-between q-pa-md bg-grey-2 dense flat round">
      <q-btn round dense flat icon="chevron_left" @click="prevDia" />

      <div class="text-primary text-subtitle1 text-weight-bold">
        {{ dias[diaAtivo - 1] }}
      </div>

      <q-btn round dense flat icon="chevron_right" @click="nextDia" />
    </div>

    <q-separator />

    <q-inner-loading :showing="loading">
      <div class="column items-center q-gutter-sm">
        <q-spinner color="primary" size="50px" />
        <div class="text-primary text-subtitle1">
          Carregando agenda...
        </div>
      </div>
    </q-inner-loading>

    <div v-show="!loading">
      <q-tab-panels v-model="diaAtivo" animated>
        <q-tab-panel v-for="(d, i) in dias" :key="i" :name="i + 1">
          <q-btn color="primary" icon="add" label="Adicionar horário" class="q-mb-md"
            @click="adicionarHorario(diaAtivo)" />
          <q-list bordered separator>
            <q-item v-for="(h, idx) in agendaStore.days[diaAtivo]" :key="idx">
              <q-item-section>
                <q-item-label class="text-body1 text-primary">{{ h.hour }}:{{ h.minute }}</q-item-label>
                <q-item-label class="text-dark">{{ h.portion }} porções</q-item-label>
              </q-item-section>


              <q-item-section side>
                <q-btn icon="edit" flat round color="primary" @click="editarHorario(diaAtivo, h.index)" />
                <q-btn icon="delete" flat round color="negative" @click="removerHorario(diaAtivo, h.index)" />
              </q-item-section>

            </q-item>
          </q-list>
        </q-tab-panel>
      </q-tab-panels>
    </div>

  </q-page>
</template>

<script>
import { useQuasar } from 'quasar';
import { useAgendaStore } from 'src/stores/agendaStore';
import { useFeederStore } from 'src/stores/feederStore';
export default {
  name: 'AgendaPage',
  setup() {
    const $q = useQuasar();
    return { $q };
  },
  data() {
    return {
      diaAtivo: 1, // começa na segunda
      dias: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
      loading: true,
    }
  },
  mounted() {
    this.feederStore.loadFromLocalStorage();
    this.agendaStore.loadAgenda(this.feederStore.currentDevice)
      .finally(() => {
        this.loading = false;
      });
  },

  computed: {
    feederStore() {
      return useFeederStore()
    },
    agendaStore() {
      return useAgendaStore()
    }
  },
  methods: {
    prevDia() {
      if (this.diaAtivo === 1) {
        this.diaAtivo = 7
      } else {
        this.diaAtivo--
      }
    },
    nextDia() {
      if (this.diaAtivo === 7) {
        this.diaAtivo = 1
      } else {
        this.diaAtivo++
      }
    },
    adicionarHorario(dia) {
      this.$router.push({
        name: 'adicionar-agenda',
        params: { dia: dia }
      })
    },
    editarHorario(dia, idx) {
      this.$router.push({
        name: 'editar-agenda',//agenda/editar/:dia/:idx
        params: { dia: dia, idx: idx }
      })
    },
    removerHorario(dia, idx) {
      this.$q.dialog({
        title: 'Excluir horário',
        message: 'Tem certeza que deseja excluir esse horário?',
        cancel: true,
        persistent: true
      }).onOk(async () => {
        this.loading = true;
        try {
          const response = await this.agendaStore.deleteAgenda(this.feederStore.currentDevice, dia, idx);
          if (response?.data?.loadAgenda) {
            console.log(this.loading);
            await this.agendaStore.loadAgenda(this.feederStore.currentDevice);
          }

        } catch (error) {

          this.$q.notify({
            type: 'negative',
            message: error.response?.data?.error || 'Erro ao remover horário.'
          });

        } finally {
          this.loading = false;
        }
      })
    }

  }
}
</script>

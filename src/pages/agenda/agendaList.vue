<template>
  <q-page class="q-pa-md bg-grey-1">
    <q-tabs v-model="diaAtivo" dense align="justify" class="my-tabs text-primary">
      <q-tab v-for="(d, i) in dias" :key="i" :name="i + 1" :label="d" />
    </q-tabs>

    <q-separator />

    <q-tab-panels v-model="diaAtivo" animated>
      <q-tab-panel v-for="(d, i) in dias" :key="i" :name="i + 1">
        <q-btn color="primary" icon="add" label="Adicionar horário" class="q-mb-md" @click="adicionarHorario(i + 1)" />

        <q-list bordered separator>
          <q-item v-for="(h, idx) in agendaStore.days[diaAtivo]" :key="idx">
            <q-item-section>
              <q-item-label class="text-body1 text-primary">{{ h.hour }}:{{ h.minute }}</q-item-label>
              <q-item-label class="text-dark">{{ h.portion }} porções</q-item-label>
            </q-item-section>


            <q-item-section side>
              <q-btn icon="edit" flat round color="primary" @click="editarHorario(i + 1, idx)" />
              <q-btn icon="delete" flat round color="negative" @click="removerHorario(i + 1, idx)" />
            </q-item-section>

          </q-item>
        </q-list>
      </q-tab-panel>
    </q-tab-panels>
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
      feederStore: useFeederStore(),
      agendaStore: useAgendaStore(),
      diaAtivo: 1, // começa no Domingo
      dias: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    }
  },
  mounted() {
    this.feederStore.loadFromLocalStorage();
    this.agendaStore.loadAgenda(this.feederStore.currentDevice);
  },
  methods: {
    adicionarHorario(dia) {
      if (this.agenda[dia].length >= 12) {
        this.$q.notify({ type: 'warning', message: 'Limite de 12 horários por dia.' })
        return
      }
      // Aqui você abriria um dialog para pegar hora/minuto/porções
      this.agenda[dia].push({ hora: 12, minuto: 0, porcoes: 1 });
    },
    editarHorario(dia, idx) {
      console.log('Editar', dia, idx);
      // Abrir dialog com os dados existentes
    },
    removerHorario(dia, idx) {
      this.agenda[dia].splice(idx, 1);
    }
  }
}
</script>

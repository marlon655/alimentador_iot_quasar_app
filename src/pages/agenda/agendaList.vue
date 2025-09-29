<template>
  <q-page class="q-pa-md bg-grey-1">
    <q-tabs
      v-model="diaAtivo"
      dense
      align="justify"
      class="my-tabs text-primary"
    >
      <q-tab v-for="(d, i) in dias" :key="i" :name="i+1" :label="d" />
    </q-tabs>

    <q-separator />

    <q-tab-panels v-model="diaAtivo" animated>
      <q-tab-panel v-for="(d, i) in dias" :key="i" :name="i+1">
        <q-btn
          color="primary"
          icon="add"
          label="Adicionar horário"
          class="q-mb-md"
          @click="adicionarHorario(i+1)"
        />

        <q-list bordered separator>
          <q-item v-for="(h, idx) in agenda[i+1]" :key="idx">
            <q-item-section>
              <q-item-label class="text-body1 text-primary">{{ h.hora }}:{{ h.minuto.toString().padStart(2,'0') }}</q-item-label>
              <q-item-label class="text-dark">{{ h.porcoes }} porções</q-item-label>
            </q-item-section>


            <q-item-section side>
              <q-btn icon="edit" flat round color="primary" @click="editarHorario(i+1, idx)" />
              <q-btn icon="delete" flat round color="negative"
                     @click="removerHorario(i+1, idx)" />
            </q-item-section>
            
          </q-item>
        </q-list>
      </q-tab-panel>
    </q-tab-panels>
  </q-page>
</template>

<script>
export default {
  name: 'AgendaPage',
  data() {
    return {
      diaAtivo: 1, // começa no Domingo
      dias: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
      agenda: {
        // Exemplo inicial (por dia)
        1: [{ hora: 8, minuto: 30, porcoes: 2 }],
        2: [],
        3: [],
        4: [],
        5: [],
        6: [],
        7: []
      }
    }
  },
  methods: {
    adicionarHorario(dia) {
      if (this.agenda[dia].length >= 12) {
        this.$q.notify({ type: 'warning', message: 'Limite de 12 horários por dia.' })
        return
      }
      // Aqui você abriria um dialog para pegar hora/minuto/porções
      this.agenda[dia].push({ hora: 12, minuto: 0, porcoes: 1 })
    },
    editarHorario(dia, idx) {
      console.log('Editar', dia, idx)
      // Abrir dialog com os dados existentes
    },
    removerHorario(dia, idx) {
      this.agenda[dia].splice(idx, 1)
    }
  }
}
</script>


<!-- <template>
  <q-page padding>
    <div class="row justify-between items-center q-mb-md">
      <h4 class="text-primary">Agenda</h4>
      <q-btn label="Novo Horário" color="primary" to="/agenda/novo" />
    </div>

    <q-table
      :rows="horarios"
      :columns="columns"
      row-key="id"
      flat
      bordered
    >
      <template v-slot:body-cell-actions="props">
        <q-td>
          <q-btn flat dense icon="edit" color="primary" :to="`/agenda/${props.row.id}/editar`" />
          <q-btn flat dense icon="delete" color="negative" @click="excluir(props.row.id)" />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script>
export default {
  data() {
    return {
      columns: [
        { name: 'dia', label: 'Dia', field: 'dia' },
        { name: 'hora', label: 'Hora', field: 'hora' },
        { name: 'minuto', label: 'Minuto', field: 'minuto' },
        { name: 'porcoes', label: 'Porções', field: 'porcoes' },
        { name: 'actions', label: 'Ações', field: 'actions', align: 'right' }
      ],
      horarios: [
        { id: 1, dia: 'Segunda', hora: '08', minuto: '30', porcoes: 2 },
        { id: 2, dia: 'Quarta', hora: '14', minuto: '00', porcoes: 1 },
      ]
    }
  },
  methods: {
    excluir(id) {
      console.log('Excluir', id)
    }
  }
}
</script> -->

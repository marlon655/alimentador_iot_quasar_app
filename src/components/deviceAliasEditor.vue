<template>
  <!-- Botão que abre o modal -->
  <q-btn class="q-mb-md" color="primary" label="Editar nome" icon="edit" clickable @click="openDialog" />

  <!-- Modal -->
  <q-dialog v-model="showDialog" persistent>
    <q-card style="min-width: 300px; max-width: 400px;">
      <q-card-section class="text-center">
        <div class="text-h6 text-primary">Editar nome</div>
      </q-card-section>

      <q-card-section>
        <q-input v-model="alias" label="Nome do alimentador" filled autofocus maxlength="50" />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="negative" v-close-popup />
        <q-btn flat label="Salvar" color="primary" :loading="loading" :disable="alias.length < 2" @click="saveAlias" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { useFeederStore } from 'src/stores/feederStore'

export default {
  name: 'DeviceAliasEditor',

  props: {
    device: {
      type: Object,
      required: true
    }
  },

  data() {
    return {
      showDialog: false,
      alias: '',
      loading: false
    }
  },

  computed: {
    feederStore() {
      return useFeederStore()
    }
  },

  methods: {
    openDialog() {
      this.alias = this.device.alias || ''
      this.showDialog = true
    },

    async saveAlias() {
      try {
        this.loading = true

        await this.feederStore.updateAlias(
          this.device.mac_device,
          this.alias.trim()
        )

        this.showDialog = false
      } finally {
        setTimeout(() => {
          this.loading = false
        }, 1000) // ⏱️ 1 segundo
      }
    }
  }
}
</script>
<template>
  <q-page padding>

    <div class="text-h5 text-primary text-center q-mb-md">
      Dashboard do Alimentador
    </div>

      <q-card class="q-mb-md">
    <q-card-section>
    <q-linear-progress
    size="20px"
    :value="nivelReservatorio/100"
    :color="corNivel"
    track-color="grey-3"
    rounded
    class="q-mt-md"
  />
  <div class="text-subtitle1 text-center" :class="`text-${corNivel}`">{{ nivelLabel }}</div>
</q-card-section>
</q-card>
  <q-card class="q-mb-md">
    <q-card-section>
    <div class="row items-center justify-between">
      <div class="subtitle-pet2 text-primary">Status de Conexão</div>

      <q-badge
        :color="wifiConectado ? 'positive' : 'negative'"
        :label="wifiConectado ? 'Conectado' : 'Desconectado'"
        class="q-px-md q-py-xs"
      >
        <q-icon
          :name="wifiConectado ? 'wifi' : 'wifi_off'"
          size="28px"
          class="q-ml-xs"
        />
      </q-badge>
    </div>
    </q-card-section>
  </q-card>

    <q-card class="q-mb-md">
    <q-card-section>
    <div class="row items-center">
      <div class="col">
        <div class="subtitle-pet2 text-primary">Bloqueio por Peso</div>
        <div class="subtitle-pet1 text-secondary ">
          Impede liberação se o prato já estiver cheio
        </div>
      </div>
      <div class="col-auto">
        <q-toggle
        class="my-toggle-on my-toggle-off my-track"
          v-model="bloqueioPeso"
          color="primary"
          checked-icon="lock"
          unchecked-icon="lock_open"
          @update:model-value="atualizarBloqueio"
        />
      </div>
    </div>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="subtitle-pet2 text-primary">Próxima refeição</div>
        <div class="subtitle-pet1 text-secondary">
          {{ proximaRefeicao || 'Nenhuma agendada' }}
        </div>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="subtitle-pet2 text-primary">Status do Sistema</div>
        <div class="q-mt-sm">
          <q-badge :color="statusOnline ? 'positive' : 'negative'">
            {{ statusOnline ? 'Online' : 'Offline' }}
          </q-badge>
        </div>
        <div class="text-caption q-mt-sm">RTC: {{ horaRTC }}</div>

      </q-card-section>
    </q-card>

    <div class="row q-col-gutter-md">
      <div class="col-6">
        <q-btn to="/agenda" color="primary" icon="event" label="Agenda" class="full-width" />
      </div>
      <div class="col-6">
        <q-btn to="/relogio" color="secondary" icon="access_time" label="Relógio" class="full-width" />
      </div>
    </div>

  <q-card class="q-mt-md q-pa-md">
    <div class="q-mb-md">
      <q-input
        v-model.number="porcoes"
        type="number"
        label="Porções para liberar"
        filled
        dense
        min="1"
        max="5"
        style="max-width: 200px"
      />
    </div>

    <q-btn
      class="q-mt-lg full-width"
      color="positive"
      icon="pets"
      :label="`Liberar ${porcoes} Porção${porcoes > 1 ? 'es' : ''} Agora`"
      @click="liberarRacao"
    />
  </q-card>

  </q-page>
</template>

<script>
import { Notify } from 'quasar'

export default {
  name: 'DashboardPage',
  data () {
    return {
      wifiConectado: false, // depois troque pelo valor real do backend/MQTT
      porcoes: 1, // quantidade padrão
      proximaRefeicao: 'Hoje às 18:30 (2 porções)',
      statusOnline: true,
      horaRTC: '--:--',
      bloqueioPeso: true,
      nivelReservatorio: 50 // pode ser 100, 50, 25 ou 0
    }
  },
  created () {
    this.atualizarRelogio(),
    // Exemplo: simular status mudando a cada 5s
    setInterval(() => {
      this.wifiConectado = !this.wifiConectado
    }, 5000)
  },

  computed: {
  nivelLabel () {
    if (this.nivelReservatorio === 100) return 'Cheio (100%)'
    if (this.nivelReservatorio === 50)  return 'Médio (50%)'
    if (this.nivelReservatorio === 25)  return 'Baixo (25%)'
    return 'Vazio (0%)'
  },
  corNivel () {
    if (this.nivelReservatorio === 100) return 'positive'
    if (this.nivelReservatorio === 50)  return 'warning'
    if (this.nivelReservatorio === 25)  return 'orange'
    return 'negative'
  }
 },

  methods: {
    atualizarRelogio () {
      const agora = new Date()
      this.horaRTC = agora.toLocaleTimeString('pt-BR', { hour12: false })
    },
    liberarRacao () {
    // Garantia extra (anti-manipulação)
      if (this.porcoes > 5) this.porcoes = 5
      if (this.porcoes < 1) this.porcoes = 1

      if (this.bloqueioPeso) {
        Notify.create({
          type: 'warning',
          message: 'Bloqueio ativo. Desative para liberar ração.'
        })
        return
      }

      Notify.create({
        type: 'positive',
        message: `Comando enviado: ${this.porcoes} porção${this.porcoes > 1 ? 'es' : ''}.`
      })
      // 👉 Enviar comando MQTT/API aqui junto com this.porcoes
    },
    atualizarBloqueio (novoValor) {
      Notify.create({
        type: 'info',
        message: `Bloqueio por peso ${novoValor ? 'ativado' : 'desativado'}.`
      })
      // -> enviar atualização ao backend/MQTT aqui
    }
  }

}
</script>

<template>
  <q-page padding>

    <div class="text-h5 text-primary text-center q-mb-md">
      Dashboard do Alimentador
    </div>

    <!-- Botão para abrir o seletor -->
    <q-btn class="q-mb-md" label="Trocar Alimentador" color="primary" icon="list" @click="abrirSelector" />

    <!-- Dialog fullscreen -->
    <q-dialog v-model="showDialog" persistent>
      <q-card class="bg-grey-1 q-pa-md" style="min-width: 300px; max-width: 400px;">
        <q-card-section class="text-center">
          <div class="text-h6">Selecione o Alimentador</div>
        </q-card-section>

        <q-card-section>
          <q-select v-model="selectedDevice" :options="feederStore.devices" option-label="alias"
            option-value="mac_device" label="Dispositivo" filled emit-value map-options :loading="loading" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="negative" v-close-popup />
          <q-btn flat label="Confirmar" color="primary" :disable="!selectedDevice" @click="confirmarSelecao" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <div v-if="loadPage" class="column items-center justify-center">
      <q-spinner color="primary" size="3em" />
      <div class="text-grey q-mt-md">Verificando conexão com o alimentador...</div>
    </div>
    <div v-else-if="wifiConection">

      <q-card class="q-mb-md">
        <q-card-section>
          <div class="subtitle-pet2 text-primary">Nivel do Reservatorio</div>
          <q-linear-progress size="20px" :value="nivel / 100" :color="corNivel" track-color="grey-3" rounded
            class="q-mt-md" />
          <div class="text-subtitle1 text-center" :class="`text-${corNivel}`">{{ nivelLabel }}</div>
        </q-card-section>
      </q-card>

      <q-card class="q-mb-md row items-center justify-between">

        <q-card-section>
          <div class="subtitle-pet2 text-primary">Status do Sistema</div>
          <div class="q-mt-sm">
            <q-badge :color="statusOnline ? 'positive' : 'negative'">
              {{ statusOnline ? 'Online' : 'Offline' }}
            </q-badge>
          </div>
          <div class="text-caption q-mt-sm">RTC: {{ horaRTC }}</div>
        </q-card-section>

        <q-card-section>
          <q-badge :color="wifiConection ? 'positive' : 'negative'"
            :label="wifiConection ? 'Conectado' : 'Desconectado'" class="q-px-md q-py-xs">
            <q-icon :name="wifiConection ? 'wifi' : 'wifi_off'" size="28px" class="q-ml-xs" />
          </q-badge>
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
              <q-toggle class="my-toggle-on my-toggle-off my-track" v-model="bloqueioPeso" color="primary"
                checked-icon="lock" unchecked-icon="lock_open" @update:model-value="atualizarBloqueio" />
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
          <q-input v-model.number="portion" type="number" label="Porções para liberar" filled min="1" max="5"
            style="max-width: 200px" input-class="text-h5 q-pa-sm" />
        </div>

        <q-btn class="full-width" color="positive" icon="pets"
          :label="`Liberar ${portion} Porç${portion > 1 ? 'ões' : 'ão'} Agora`" :loading="loading"
          @click="liberarRacao" />
      </q-card>

    </div>
    <div v-else class="column items-center justify-center q-mt-xl">
      <q-icon name="wifi_off" color="negative" size="64px" />
      <div class="text-negative text-h6 q-mt-md">Sem conexão com o alimentador</div>
      <q-btn class="q-mt-md" color="primary" label="Tentar novamente" @click="loadDashboard" />
    </div>
  </q-page>
</template>

<script>
import { useQuasar } from 'quasar';
import { api } from 'src/boot/axios'
import { useFeederStore } from 'src/stores/feederStore';
export default {
  name: 'DashboardPage',
  data() {
    return {
      feederStore: useFeederStore(),
      loading: false,
      loadPage: true,
      selectedDevice: null,
      // devices: [],
      showDialog: false,
      nivel: 0, // pode ser 100, 50, 25 ou 0,
      bloqueioPeso: false,
      wifiConection: false,

      wifiConectado: false, // depois troque pelo valor real do backend/MQTT
      portion: 1, // quantidade padrão
      proximaRefeicao: 'Hoje às 18:30 (2 porções)',
      statusOnline: true,
      horaRTC: '--:--',
      subindo: true,
    }
  },
  setup() {
    const $q = useQuasar();
    return { $q };
  },
  created() {
    this.atualizarRelogio();
    //Verificar se está conectado o dispositivo, requisitando os dados do dashboard, se conectado mostra tudo, se não
    // Exibe uma mensagem falando que nao foi possivel a conexao com o alimentador.
    // Exemplo: simular status mudando a cada 5s
    // setInterval(() => {
    //   this.wifiConectado = !this.wifiConectado
    // }, 5000)
  },

  mounted() {
    this.feederStore.loadFromLocalStorage();
    this.loadDashboard();
    if (this.feederStore.currentDevice) {
      this.selectedDevice = this.feederStore.currentDevice.mac_device
    }
    // this.simularNivel() // inicia quando a página carregar
  },

  computed: {
    nivelLabel() {
      if (this.nivel >= 100) return 'Cheio (100%)'
      if (this.nivel >= 50) return 'Médio (50%)'
      if (this.nivel >= 25) return 'Baixo (25%)'
      return 'Vazio (0%)'
    },
    corNivel() {
      if (this.nivel >= 100) return 'positive'
      if (this.nivel >= 50) return 'warning'
      if (this.nivel >= 25) return 'orange'
      return 'negative'
    }
  },

  methods: {
    async loadDashboard() {
      this.loadPage = true;
      const mac = this.feederStore.currentDevice?.mac_device || localStorage.getItem("mac_device");
      if (!mac) {
        this.$router.push("/select-device");
        return;
      }
      try {
        const res = await api.get("/dashboard", {
          params: {
            mac_device: this.feederStore.currentDevice.mac_device
          }
        });

        this.nivel = res.data.response.nivel;
        this.bloqueioPeso = res.data.response.bloqueio;
        this.wifiConection = true;
        console.log(res);
      } catch {
        this.wifiConection = false
      } finally {
        this.loadPage = false;
      }
    },

    async abrirSelector() {
      this.showDialog = true;
      this.loading = true;

      try {
        const res = await api.get("/devices");
        this.feederStore.setDevices(res.data.devices);
      } catch (err) {
        const msg =
          err.response?.data?.error ||
          "Erro ao carregar alimentadores.";
        this.$q.notify({ type: "negative", message: msg });
      } finally {
        this.loading = false;
      }
    },
    confirmarSelecao() {
      // Busca o objeto completo do device baseado no mac selecionado
      const device = this.feederStore.devices.find(
        (d) => d.mac_device === this.selectedDevice
      );

      if (!device) {
        this.$q.notify({
          type: "negative",
          message: "Erro ao selecionar o alimentador.",
        });
        return;
      }
      this.feederStore.setCurrentDevice(device);

      this.$q.notify({
        type: "positive",
        message: "Alimentador selecionado com sucesso!",
      });
      this.showDialog = false;
      this.$router.push("/dashboard");
    },

    atualizarRelogio() {
      const agora = new Date()
      this.horaRTC = agora.toLocaleTimeString('pt-BR', { hour12: false })
    },

    async liberarRacao() {
      // Garantia extra (anti-manipulação)
      if (this.portion > 5) this.portion = 5;
      if (this.portion < 1) this.portion = 1;
      this.loading = true;
      try {
        await api.post("/alimentar", { mac_device: this.feederStore.currentDevice.mac_device, portion: this.portion });

        this.$q.notify({
          type: 'positive',
          message: `Comando enviado: ${this.portion} porção${this.portion > 1 ? 'es' : ''}.`
        })
      } catch (err) {
        const msg =
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Erro ao conectar ao servidor.";
        console.log(err);
        this.$q.notify({
          type: 'negative',
          message: msg
        })
      } finally {
        this.loading = false;
      }
    },

    async atualizarBloqueio(novoValor) {
      try {
        this.bloqueioPeso = novoValor,
          await api.post("/plate-block", { mac_device: this.feederStore.currentDevice.mac_device, block: this.bloqueioPeso });
        this.$q.notify({
          type: 'info',
          message: `Bloqueio por peso ${this.bloqueioPeso ? 'ativado' : 'desativado'}.`
        })
      } catch {
        this.bloqueioPeso = !novoValor;
        this.$q.notify({
          type: 'negative',
          message: 'Não foi possivel realizar a ação. Verifique a conexão com o alimentador.'
        })
      }
    },

    // simularNivel () {
    //   setInterval(() => {
    //     if (this.subindo) {
    //       this.nivel += 5
    //       if (this.nivel >= 100) this.subindo = false
    //     } else {
    //       this.nivel -= 5
    //       if (this.nivel <= 0) this.subindo = true
    //     }
    //   }, 800) // altera a cada 0,8 segundo
    // }

  }

}
</script>

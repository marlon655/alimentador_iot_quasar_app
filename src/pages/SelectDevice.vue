<template>
  <q-page class="q-pa-md">
    <h5>Selecione um alimentador</h5>

    <!-- Mensagem de erro -->
    <div v-if="errorMessage" class="text-negative text-center q-mt-lg">
      <q-icon name="warning" size="md" color="negative" class="q-mr-sm" />
      {{ errorMessage }}
    </div>

    <q-list  v-else-if="feederStore.devices.length" bordered class="q-mt-md">
      <q-item
        v-for="device in feederStore.devices"
        :key="device.mac_device"
        clickable
        @click="selecionar(device.mac_device, device.alias)"
      >
        <q-item-section>
          <q-item-label>{{ device.alias }}</q-item-label>
          <q-item-label caption>{{ device.mac_device }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>

    <!-- Estado de carregando -->
    <div v-else class="text-center q-mt-lg">
      <q-spinner color="primary" size="2em" />
      <div class="text-grey q-mt-sm">Carregando dispositivos...</div>
    </div>

  </q-page>
</template>

<script>
import { useFeederStore } from "src/stores/feederStore";
import { api } from 'src/boot/axios';
export default {
  name: "SelectDevicePage",
  data() {
    return {
      // devices: [],
      feederStore: useFeederStore(),
      errorMessage:"",
    };
  },
  mounted(){
    this.select_device();
  },
  methods:{
    async select_device() {
      try {
        const res = await api.get("/devices");
        this.feederStore.setDevices(res.data.devices);
        this.errorMessage = null;
      } catch (err) {
        this.errorMessage = err.response?.data?.error || "Erro ao carregar dispositivos.";
        this.feederStore.clear();
      }
    },
    selecionar(mac, alias) {
      this.feederStore.setCurrentDevice({mac_device: mac, alias});
      this.$router.push("/dashboard");
    }
  }
};
</script>

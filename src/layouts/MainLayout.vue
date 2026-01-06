<template>
  <q-layout view="lHh Lpr lFf">

    <!-- Cabeçalho -->
    <q-header elevated>
      <q-toolbar>
        <!-- Botão Home/Dashboard -->
        <q-btn flat dense icon="home" label="Dashboard" @click="dashBoard" class="q-mr-sm subtitle-pet2" />

        <!-- Botão de logout -->
        <q-btn flat round icon="logout" @click="logout" color="negative" dense class="q-ml-auto" />
      </q-toolbar>
    </q-header>

    <!-- Conteúdo principal -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script>
import { Notify } from 'quasar'
import { nextTick } from 'vue'

export default {
  name: 'MainLayout',
  methods: {
    logout() {
      localStorage.clear()

      nextTick(() => {
        Notify.create({
          type: 'positive',
          message: 'Deslogado com sucesso'
        })
      })

      this.$router.replace('/login')
    },
    dashBoard() {
      this.$router.replace("/dashboard");
    }
  }
}
</script>

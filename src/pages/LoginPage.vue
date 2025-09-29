<template>
  <q-page class="flex flex-center bg-grey-1">
    <q-card class="q-pa-lg shadow-2 box-login">
      <q-card-section class="text-center">

          <h2 class="pet-title text-primary"><div class="paw-content"></div>Bulma Pet Feeder</h2>

        <div class="text-secondary q-mt-xs subtitle-pet2">Cuide do seu amigo com carinho 💚</div>
      </q-card-section>

      <q-card-section>
        <q-input filled v-model="email" label="E-mail" class="q-mb-md" />
        <q-input filled v-model="senha" type="password" label="Senha" />
      </q-card-section>

      <q-card-actions>
        <q-btn label="Entrar" color="primary" class="full-width" rounded />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script>

export default {
  name:'LoginPage',
  data() {
    return {
      email: '',
      senha: '',
    }
  },
  methods: {
    fazerLogin() {
      console.log('Email:', this.email)
      console.log('Senha:', this.senha)
    }
  }
}
</script>

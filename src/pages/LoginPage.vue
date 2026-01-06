<template>
  <q-page class="flex flex-center bg-grey-1">
    <q-card class="q-pa-lg shadow-2 box-login">
      <q-card-section class="text-center">

        <h2 class="pet-title text-primary">
          <div class="paw-content"></div>Bulma Pet Feeder
        </h2>

        <div class="text-secondary q-mt-xs subtitle-pet2">Cuide do seu amigo com carinho 💚</div>
      </q-card-section>

      <q-card-section>
        <q-input filled v-model="email" label="E-mail" class="q-mb-md" />
        <q-input filled v-model="senha" type="password" label="Senha" />
      </q-card-section>

      <q-card-actions>
        <q-btn label="Entrar" color="primary" class="full-width" rounded @click="fazerLogin" :loading="loading" />
      </q-card-actions>

      <q-btn flat dense class="q-mt-md subtitle-pet1" color="primary" label="Esqueci minha senha"
        @click="showForgot = true" />
      <ForgotPasswordDialog v-model="showForgot" />
    </q-card>

  </q-page>
</template>

<script>
import { api } from 'src/boot/axios';
import { useQuasar } from 'quasar';
import ForgotPasswordDialog from 'src/components/ForgotPasswordDialog.vue'
export default {
  name: "LoginPage",
  components: { ForgotPasswordDialog },
  data() {
    return {
      email: "",
      senha: "",
      loading: false,
      showForgot: false
    };
  },
  setup() {
    const $q = useQuasar();
    return { $q };
  },
  methods: {
    async fazerLogin() {
      this.loading = true;

      try {
        const resp = await api.post("/login", {
          email: this.email,
          password: this.senha,
        });

        const token = resp.data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("email", this.email);

        this.$router.push("/select-device");

        this.$q.notify({
          type: "positive",
          message: "Login realizado com sucesso!",
        });

      } catch (err) {
        const errorMsg =
          err.response?.data?.error || // mensagem enviada pelo backend
          err.response?.data?.message || // se o backend usar outro campo
          "Não foi possivel conectar ao servidor. Tente novamente.";

        this.$q.notify({
          type: "negative",
          message: errorMsg,
        });
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

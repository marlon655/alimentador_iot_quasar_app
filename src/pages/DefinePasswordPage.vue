<template>
    <q-page class="flex flex-center">
        <q-card style="width: 400px; max-width: 90vw;">
            <q-card-section class="text-center">
                <div class="text-h6 text-primary">Definir senha</div>
                <div class="text-subtitle2 text-grey">
                    Crie uma senha para acessar sua conta
                </div>
            </q-card-section>

            <q-card-section>
                <q-input v-model="password" type="password" label="Nova senha" filled :error="passwordError" />

                <q-input v-model="confirmPassword" type="password" label="Confirmar senha" filled class="q-mt-sm"
                    :error="confirmError" error-message="As senhas não coincidem" />
            </q-card-section>

            <q-card-actions align="right">
                <q-btn color="primary" label="Salvar senha" :loading="loading" @click="submit" />
            </q-card-actions>
        </q-card>
    </q-page>
</template>
<script>
import { Notify } from 'quasar'
import { api } from 'boot/axios'

export default {
    name: 'DefinePasswordPage',

    data() {
        return {
            token: null,
            password: '',
            confirmPassword: '',
            loading: false
        }
    },

    computed: {
        passwordError() {
            return this.password.length > 0 && this.password.length < 6
        },
        confirmError() {
            return this.confirmPassword.length > 0 &&
                this.password !== this.confirmPassword
        }
    },

    mounted() {
        const params = new URLSearchParams(window.location.search)
        this.token = params.get('token')

        if (!this.token) {
            Notify.create({
                type: 'negative',
                message: 'Link inválido'
            })
            this.$router.replace('/login')
        }
    },

    methods: {
        async submit() {
            if (this.password.length < 6) {
                Notify.create({
                    type: 'warning',
                    message: 'A senha deve ter pelo menos 6 caracteres'
                })
                return
            }

            if (this.password !== this.confirmPassword) {
                Notify.create({
                    type: 'warning',
                    message: 'As senhas não coincidem'
                })
                return
            }

            try {
                this.loading = true

                await api.post('/register-password', {
                    token: this.token,
                    password: this.password
                })

                Notify.create({
                    type: 'positive',
                    message: 'Senha definida com sucesso'
                })

                this.$router.push('/login')

            } catch (err) {
                Notify.create({
                    type: 'negative',
                    message: err.response?.data?.error || 'Erro ao definir senha'
                })
            } finally {
                this.loading = false
            }
        }
    }
}
</script>

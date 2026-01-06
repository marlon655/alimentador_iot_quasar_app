<template>
    <q-dialog v-model="open">
        <q-card style="min-width: 350px; max-width: 420px">

            <!-- Header -->
            <q-card-section class="row items-center">
                <q-icon name="lock_reset" size="28px" class="q-mr-sm text-primary" />
                <div class="text-h6">Esqueci minha senha</div>
            </q-card-section>

            <q-separator />

            <!-- Body -->
            <q-card-section>
                <q-input v-model="email" type="email" label="E-mail" filled autofocus :disable="loading"
                    :rules="[emailRule]" lazy-rules />
            </q-card-section>

            <!-- Actions -->
            <q-card-actions align="right">
                <q-btn flat label="Cancelar" color="grey" v-close-popup :disable="loading" />

                <q-btn label="Enviar link" color="primary" :loading="loading" :disable="!isEmailValid || loading"
                    @click="sendReset" />
            </q-card-actions>
        </q-card>
    </q-dialog>
</template>

<script>
import { Notify } from 'quasar'
import { api } from 'boot/axios'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default {
    name: 'ForgotPasswordDialog',

    props: {
        modelValue: {
            type: Boolean,
            required: true
        }
    },

    computed: {
        open: {
            get() {
                return this.modelValue
            },
            set(val) {
                this.$emit('update:modelValue', val)
            }
        },

        // 🔹 usado para habilitar/desabilitar o botão
        isEmailValid() {
            return emailRegex.test(this.email)
        }
    },

    data() {
        return {
            email: '',
            loading: false
        }
    },

    methods: {
        // 🔹 regra do input
        emailRule(val) {
            if (!val) return 'O e-mail é obrigatório'
            if (!emailRegex.test(val)) return 'E-mail inválido'
            return true
        },

        async sendReset() {
            if (!this.isEmailValid) return

            try {
                this.loading = true

                await api.post('/password-reset', {
                    email: this.email,
                    type: 'RESET_PASSWORD'
                })

                Notify.create({
                    type: 'positive',
                    message: 'Se o e-mail existir, um link foi enviado.'
                })

                this.email = ''
                this.open = false
            } catch {
                Notify.create({
                    type: 'negative',
                    message: 'Erro ao enviar solicitação'
                })
            } finally {
                this.loading = false
            }
        }
    }
}
</script>

<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const tab = ref<'login' | 'register'>('login')

// Login 
const loginEmail = ref('')
const loginPassword = ref('')

// Register
const registerEmail = ref('')
const registerPassword = ref('')
const extraEmails = ref<string[]>([])

const rulesAccepted = ref(false)

const auth = useAuthStore()
const router = useRouter()

const loading = ref(false)
const errorMsg = ref('')

// Add new participant field
const addExtraEmail = () => {
	extraEmails.value.push('')
}

// Handle login
const handleLogin = async () => {
	errorMsg.value = ''
	loading.value = true
	try {
		await auth.login(loginEmail.value, loginPassword.value)
		router.push('/map')
	} catch (err: any) {
		errorMsg.value = err.response?.data?.message || 'Login failed'
	} finally {
		loading.value = false
	}
}

// Handle register
const handleRegister = async () => {
	errorMsg.value = ''
	loading.value = true
	try {
		const validExtras = extraEmails.value.filter((e) => e.trim() !== '')
		await auth.register(registerEmail.value, registerPassword.value, validExtras)
		router.push('/map')
	} catch (err: any) {
		errorMsg.value = err.response?.data?.message || 'Register failed'
	} finally {
		loading.value = false
	}
}
</script>

<template>
	<v-container class="theme-dg d-flex justify-center align-center fill-height">
		<v-card class="pa-6 theme-yellow" width="400" elevation="8">
			<v-tabs v-model="tab" class="mb-4" grow>
				<v-tab value="login">Login</v-tab>
				<v-tab value="register">Register</v-tab>
			</v-tabs>

			<v-alert v-if="errorMsg" type="error" dense outlined class="mb-3">
				{{ errorMsg }}
			</v-alert>

			<!-- Forms -->
			<v-window v-model="tab">
				<!-- Login -->
				<v-window-item value="login">
					<v-card-text>
						<v-text-field
							v-model="loginEmail"
							label="Email"
							type="email"
							outlined
							clearable
							required
						/>
						<v-text-field
							v-model="loginPassword"
							label="Password"
							type="password"
							outlined
							clearable
							required
						/>
					</v-card-text>
					<v-card-actions>
						<v-btn
							color="primary"
							:loading="loading"
							:disabled="!loginEmail || !loginPassword"
							block
							@click="handleLogin"
						>
							Login
						</v-btn>
					</v-card-actions>
				</v-window-item>

				<!-- Register -->
				<v-window-item value="register">
					<v-container>
						<v-text-field
							v-model="registerEmail"
							label="Primary Email"
							type="email"
							outlined
							clearable
							required
						/>
						<v-text-field
							v-model="registerPassword"
							label="Password"
							type="password"
							outlined
							clearable
							required
						/>

						<div class="mb-2">
							<v-btn small color="secondary" @click="addExtraEmail">
								+ Add Participant Email
							</v-btn>
						</div>
						<div v-for="(email, i) in extraEmails" :key="i" class="mb-2">
							<v-text-field
								v-model="extraEmails[i]"
								label="Participant Email"
								type="email"
								outlined
								clearable
							/>
						</div>

						<!-- Rules -->
						<div class="mt-6">
							<h4 class="mb-2">Competition Rules</h4>
							<v-list density="compact" class="border rounded">
								<v-list-item> Respect other people and patricipants </v-list-item>
								<v-list-item> No cheating or outside help </v-list-item>
								<v-list-item> No attacking Infrastructure </v-list-item>
								<v-list-item>
									Decisions made by the organizer are final
								</v-list-item>
								<v-list-item>
									Ethical responsibility to report any unintendend exploits
								</v-list-item>
							</v-list>
						</div>
						<v-checkbox
							v-model="rulesAccepted"
							label="I agree to the competition rules"
							class="mt-2"
						></v-checkbox>
					</v-container>
					<v-card-actions>
						<v-btn
							color="success"
							:loading="loading"
							:disabled="!registerEmail || !registerPassword || !rulesAccepted"
							block
							@click="handleRegister"
						>
							Register
						</v-btn>
					</v-card-actions>
				</v-window-item>
			</v-window>
		</v-card>
	</v-container>
</template>

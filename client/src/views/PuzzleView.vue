<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/plugins/axios'
import { marked } from 'marked'

const route = useRoute()
const puzzleId = route.params.roomId as string

const title = ref('')
const description = ref('')
const clue = ref<string | null>(null)
const solved = ref(false)
const loading = ref(true)
const error = ref<string | null>(null)

const answer = ref('')
const submitting = ref(false)
const successMessage = ref<string | null>(null)
const errorMessage = ref<string | null>(null)

// Fetch puzzle details
const fetchPuzzle = async () => {
	try {
		const res = await api.get(`/api/puzzle/${puzzleId}`)
		error.value = res.data.errorMessage || null
		if (error.value !== null) return
		title.value = res.data.title
		description.value = await marked(res.data.description)
		solved.value = res.data.solved || false
		clue.value = res.data.solved ? res.data.clue || null : null

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		error.value = err.response?.data?.message || 'Failed to load puzzle.'
	} finally {
		loading.value = false
	}
}

const submitAnswer = async () => {
	if (!answer.value) {
		errorMessage.value = 'Please enter an answer.'
		return
	}
	submitting.value = true
	successMessage.value = null
	errorMessage.value = null

	try {
		const res = await api.post(`/api/puzzle/${puzzleId}`, {
			answer: answer.value,
		})

		if (res.data.solved) {
			solved.value = true
			clue.value = res.data.clue || null
			successMessage.value = res.data.message || 'Correct answer!'
		} else {
			// server returns solved=false with message
			errorMessage.value = res.data.message || 'Incorrect answer.'
		}
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	} catch (err: any) {
		errorMessage.value = err.response?.data?.message || 'Submission failed.'
	} finally {
		submitting.value = false
	}
}

onMounted(fetchPuzzle)
</script>

<template>
	<v-container class="theme-dg d-flex h-screen justify-center align-center">
		<v-card class="pa-6">
			<template v-if="loading">
				<v-progress-circular indeterminate color="primary" />
			</template>

			<template v-else-if="error">
				<v-alert color="#F6AE2D" icon="$error" type="error" border="start" prominent>
					{{ error }}
				</v-alert>
			</template>

			<template v-else>
				<v-card-title>{{ title }}</v-card-title>
				<v-card-text class="mb-4">
					<div v-html="description"></div>
				</v-card-text>

				<div v-if="clue" class="mb-4">
					<v-alert color="#4BB3FD " type="info" border="start" prominent>
						{{ clue }}
					</v-alert>
				</div>

				<div v-if="solved" class="mb-4">
					<v-alert type="success" border="start" prominent> Puzzle Solved! </v-alert>
				</div>

				<v-text-field
					v-if="!solved"
					v-model="answer"
					label="Your Answer"
					outlined
					clearable
					:disabled="submitting"
				/>

				<v-btn v-if="!solved" color="primary" :loading="submitting" @click="submitAnswer">
					Submit Answer
				</v-btn>

				<v-alert v-if="successMessage" type="success" class="mt-4" border="start">
					{{ successMessage }}
				</v-alert>

				<v-alert v-if="errorMessage" type="error" class="mt-4" border="start">
					{{ errorMessage }}
				</v-alert>
			</template>
		</v-card>
	</v-container>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/game'
import { useRouter } from 'vue-router'
import { useTypewriter } from '@/composables/typewriter'

const game = useGameStore()
const router = useRouter()

const { displayText } = useTypewriter(() => game.currentRoom.description, 35)

const goToPuzzle = () => {
	router.push(`/puzzle/${game.currentRoom.id}`)
}
</script>

<template>
	<v-container class="theme-dg h-screen d-flex flex-column pa-0 ma-0">
		<v-row class="w-100" style="flex: 0 0 60%">
			<v-col class="pa-6">
				<v-card color="#1C0221" class="ma-4 pa-4 h-100 w-100 d-flex align-start">
					<v-card-text class="w-100 text-h6 text-left">
						<pre style="white-space: pre-wrap; color: #91cb3e; margin: 0"
							>{{ displayText }}
            </pre
						>
					</v-card-text>
				</v-card>
			</v-col>
		</v-row>

		<v-row class="d-flex align-center justify-center" style="flex: 0 0 40%">
			<v-col class="d-flex flex-column align-center">
				<v-btn variant="outlined" color="#F6AE2D" class="mb-2" @click="game.move('up')"
					>NORTH</v-btn
				>

				<div class="d-flex align-center">
					<v-btn
						variant="outlined"
						color="#F6AE2D"
						class="mr-2"
						@click="game.move('left')"
						>WEST</v-btn
					>

					<v-card color="#F6AE2D" class="pa-2 ma-2 text-center" @click="goToPuzzle">
						<v-card-title>{{ game.currentRoom.name }}</v-card-title>
						<v-card-subtitle>(Click to enter puzzle)</v-card-subtitle>
					</v-card>

					<v-btn
						variant="outlined"
						color="#F6AE2D"
						class="ml-2"
						@click="game.move('right')"
						>EAST</v-btn
					>
				</div>

				<v-btn variant="outlined" color="#F6AE2D" class="mt-2" @click="game.move('down')"
					>SOUTH</v-btn
				>
			</v-col>
		</v-row>
	</v-container>
</template>

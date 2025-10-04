// src/stores/auth.ts
import { defineStore } from 'pinia'
import api from '@/plugins/axios'

interface User {
	email: string
	token: string
}

const STORAGE_KEY = 'auth'

export const useAuthStore = defineStore('auth', {
	state: () => {
		// Try to load from localStorage
		const saved = localStorage.getItem(STORAGE_KEY)
		const parsed = saved ? JSON.parse(saved) : null

		return {
			user: parsed?.user as User | null,
			participants: parsed?.participants || [] as string[],
			isLoggedIn: !!parsed?.user,
		}
	},

	actions: {
		async login(email: string, password: string) {
			const res = await api.post('/api/login', { email, password })
			this.user = {
				email: res.data.email,
				token: res.data.token,
			}
			this.isLoggedIn = true
			this.saveToStorage()
		},

		async register(email: string, password: string, participants: string[]) {
			const res = await api.post('/api/register', {
				email,
				password,
				participants,
			})
			this.user = {
				email: res.data.email,
				token: res.data.token,
			}
			this.participants = participants
			this.isLoggedIn = true
			this.saveToStorage()
		},

		logout() {
			this.user = null
			this.participants = []
			this.isLoggedIn = false
			localStorage.removeItem(STORAGE_KEY)
		},

		saveToStorage() {
			localStorage.setItem(
				STORAGE_KEY,
				JSON.stringify({
					user: this.user,
					participants: this.participants,
				}),
			)
		},
	},
})

// src/plugins/axios.ts
import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

// Create axios instance
const api = axios.create({
	baseURL: 'https://gdgkryptex-quest-server.vercel.app/', // change this to your server
	withCredentials: true,
})

// Add Authorization header automatically
api.interceptors.request.use((config) => {
	const auth = useAuthStore()
	if (auth.user?.token) {
		config.headers.Authorization = `Bearer ${auth.user.token}`
	}
	return config
})

export default api

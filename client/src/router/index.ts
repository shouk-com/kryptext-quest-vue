import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import MapView from '@/views/MapView.vue'
import PuzzleView from '@/views/PuzzleView.vue'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
	{ path: '/', name: 'Landing', component: HomeView },
	{ path: '/login', name: 'Login', component: LoginView },
	{ path: '/map', name: 'Map', component: MapView, meta: { requiresAuth: true } },
	{
		path: '/puzzle/:roomId',
		name: 'Puzzle',
		component: PuzzleView,
		meta: { requiresAuth: true },
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach((to, _from, next) => {
	const auth = useAuthStore()
	if (to.meta.requiresAuth && !auth.isLoggedIn) {
		next('/login')
	} else {
		next()
	}
})

export default router

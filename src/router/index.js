import { createRouter, createWebHistory } from 'vue-router'

// Simple auth helpers using localStorage for guards. Will be unified with Pinia store.
function getToken() {
	return localStorage.getItem('token') || null
}

function getUserRole() {
	try {
		const userJson = localStorage.getItem('user')
		if (!userJson) return null
		const user = JSON.parse(userJson)
		return user?.role || null
	} catch {
		return null
	}
}

const routes = [
	{ path: '/', redirect: '/challenge' },
	{ path: '/login', name: 'login', component: () => import('../components/auth/Login.vue'), meta: { public: true } },
	{ path: '/register', name: 'register', component: () => import('../components/auth/Register.vue'), meta: { public: true } },
	{ path: '/challenge', name: 'challenge', component: () => import('../views/Challenge.vue'), meta: { requiresAuth: true } },
	{ path: '/profile', name: 'profile', component: () => import('../views/Profile.vue'), meta: { requiresAuth: true } },
	{ path: '/admin', name: 'admin', component: () => import('../views/Admin.vue'), meta: { requiresAuth: true, requiresAdmin: true } },
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach((to) => {
	if (to.meta.public) return true
	const token = getToken()
	if (to.meta.requiresAuth && !token) {
		return { name: 'login', query: { redirect: to.fullPath } }
	}
	if (to.meta.requiresAdmin) {
		const role = getUserRole()
		if (role !== 'admin') {
			return { name: 'challenge' }
		}
	}
	return true
})

export default router


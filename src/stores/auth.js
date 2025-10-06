import { defineStore } from 'pinia'
import { api, saveAuth, clearAuth } from '../utils/api'

export const useAuthStore = defineStore('auth', {
	state: () => ({
		user: null,
		token: null,
		refreshToken: null,
		loading: false,
		error: null,
	}),
	getters: {
		isAuthenticated: (state) => Boolean(state.token),
		isAdmin: (state) => state?.user?.role === 'admin',
	},
	actions: {
		initializeFromStorage() {
			const token = localStorage.getItem('token')
			const refreshToken = localStorage.getItem('refreshToken')
			const userJson = localStorage.getItem('user')
			this.token = token
			this.refreshToken = refreshToken
			this.user = userJson ? JSON.parse(userJson) : null
		},
		async login(credentials) {
			this.loading = true
			this.error = null
			try {
				const { data } = await api.auth.login(credentials)
				this.token = data.token
				this.refreshToken = data.refreshToken
				this.user = data.user
				saveAuth(data.token, data.refreshToken, data.user)
				return true
			} catch (e) {
				this.error = e?.response?.data?.message || '登录失败'
				return false
			} finally {
				this.loading = false
			}
		},
		async register(userData) {
			this.loading = true
			this.error = null
			try {
				const { data } = await api.auth.register(userData)
				this.token = data.token
				this.refreshToken = data.refreshToken
				this.user = data.user
				saveAuth(data.token, data.refreshToken, data.user)
				return true
			} catch (e) {
				this.error = e?.response?.data?.message || '注册失败'
				return false
			} finally {
				this.loading = false
			}
		},
		logout() {
			this.user = null
			this.token = null
			this.refreshToken = null
			clearAuth()
		},
	},
})


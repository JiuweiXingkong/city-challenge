import { defineStore } from 'pinia'
import { api } from '../utils/api'

export const useProgressStore = defineStore('progress', {
	state: () => ({
		history: [],
		stats: { total: 0, correctRate: 0 },
		loading: false,
		error: null,
	}),
	actions: {
		async fetchHistory() {
			this.loading = true
			this.error = null
			try {
				const { data } = await api.progress.getHistory()
				this.history = data?.items || []
				this.stats = data?.stats || { total: this.history.length, correctRate: 0 }
			} catch (e) {
				this.error = e?.response?.data?.message || '加载历史失败'
			} finally {
				this.loading = false
			}
		},
	},
})


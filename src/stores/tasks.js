import { defineStore } from 'pinia'
import { api } from '../utils/api'

export const useTasksStore = defineStore('tasks', {
	state: () => ({
		currentTask: null,
		loading: false,
		hints: [],
		answerStatus: null, // 'correct' | 'incorrect' | null
		error: null,
	}),
	actions: {
		async fetchCurrentTask() {
			this.loading = true
			this.error = null
			try {
				const { data } = await api.tasks.getCurrent()
				this.currentTask = data
			} catch (e) {
				this.error = e?.response?.data?.message || '加载任务失败'
			} finally {
				this.loading = false
			}
		},
		async submitAnswer(payload) {
			this.answerStatus = null
			try {
				const { data } = await api.tasks.verifyAnswer(payload)
				this.answerStatus = data?.correct ? 'correct' : 'incorrect'
				return data
			} catch (e) {
				this.answerStatus = 'incorrect'
				throw e
			}
		},
		async requestHint(payload) {
			try {
				const { data } = await api.tasks.requestHint(payload)
				this.hints.push(data)
				return data
			} catch (e) {
				this.error = e?.response?.data?.message || '获取提示失败'
				throw e
			}
		},
	},
})


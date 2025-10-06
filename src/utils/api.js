import axios from 'axios'

const apiBaseURL = '/api'

export const apiClient = axios.create({
	baseURL: apiBaseURL,
	timeout: 10000,
})

apiClient.interceptors.request.use((config) => {
	const token = localStorage.getItem('token')
	if (token) {
		config.headers = config.headers || {}
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})

let isRefreshing = false
let pendingQueue = []

function processQueue(error, token = null) {
	pendingQueue.forEach(({ resolve, reject, config }) => {
		if (error) {
			reject(error)
		} else {
			if (token) {
				config.headers.Authorization = `Bearer ${token}`
			}
			resolve(apiClient(config))
		}
	})
	pendingQueue = []
}

async function refreshToken() {
	const refresh = localStorage.getItem('refreshToken')
	if (!refresh) throw new Error('NO_REFRESH_TOKEN')
	const { data } = await axios.post(`${apiBaseURL}/refresh-token`, { refreshToken: refresh })
	localStorage.setItem('token', data.token)
	return data.token
}

apiClient.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalConfig = error.config || {}
		if (error.response && error.response.status === 401 && !originalConfig._retry) {
			if (isRefreshing) {
				return new Promise((resolve, reject) => {
					pendingQueue.push({ resolve, reject, config: originalConfig })
				})
			}
			originalConfig._retry = true
			isRefreshing = true
			try {
				const newToken = await refreshToken()
				processQueue(null, newToken)
				return apiClient(originalConfig)
			} catch (err) {
				processQueue(err, null)
				localStorage.removeItem('token')
				localStorage.removeItem('refreshToken')
				return Promise.reject(err)
			} finally {
				isRefreshing = false
			}
		}
		return Promise.reject(error)
	}
)

export const api = {
	auth: {
		login: (credentials) => apiClient.post('/login', credentials),
		register: (userData) => apiClient.post('/register', userData),
	},
	tasks: {
		getCurrent: () => apiClient.get('/current-task'),
		verifyAnswer: (data) => apiClient.post('/verify-answer', data),
		requestHint: (data) => apiClient.post('/request-hint', data),
	},
	progress: {
		getHistory: () => apiClient.get('/completed-tasks'),
	},
	admin: {
		getTasks: () => apiClient.get('/admin/tasks'),
		createTask: (taskData) => apiClient.post('/admin/tasks', taskData),
	},
}

export function saveAuth(token, refreshToken, user) {
	if (token) localStorage.setItem('token', token)
	if (refreshToken) localStorage.setItem('refreshToken', refreshToken)
	if (user) localStorage.setItem('user', JSON.stringify(user))
}

export function clearAuth() {
	localStorage.removeItem('token')
	localStorage.removeItem('refreshToken')
	localStorage.removeItem('user')
}


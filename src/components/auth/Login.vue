<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const showPwd = ref(false)

async function onSubmit() {
	const ok = await auth.login({ username: username.value, password: password.value })
	if (ok) {
		const redirect = route.query.redirect || '/challenge'
		router.replace(String(redirect))
	}
}
</script>

<template>
	<div class="auth-wrap">
		<div class="auth-card">
		<h2>欢迎回来</h2>
		<p class="subtitle">使用账号登录继续挑战</p>
		<form @submit.prevent="onSubmit">
			<label>
				<span>账号</span>
				<input v-model="username" type="text" required placeholder="输入账号" />
			</label>
			<label>
				<span>密码</span>
				<div class="pwd">
					<input :type="showPwd ? 'text' : 'password'" v-model="password" required placeholder="••••••••" />
					<button class="text" type="button" @click="showPwd=!showPwd">{{ showPwd ? '隐藏' : '显示' }}</button>
				</div>
			</label>
			<button class="primary" :disabled="auth.loading">{{ auth.loading ? '登录中...' : '登录' }}</button>
			<p v-if="auth.error" class="error">{{ auth.error }}</p>
		</form>
		<p class="muted">还没有账号？<router-link to="/register">去注册</router-link></p>
		</div>
	</div>
</template>

<style scoped>
.auth-wrap { min-height: calc(100vh - 80px); display: grid; place-items: center; padding: 24px; }
.auth-card { width: 100%; max-width: 420px; margin: 0 auto; background: var(--card-bg); border-radius: 16px; padding: 28px; box-shadow: var(--elevation-2); }
h2 { margin: 0 0 8px; font-weight: 700; }
.subtitle { color: var(--text-2); margin: 0 0 20px; }
label { display: block; margin-bottom: 14px; }
label span { display: inline-block; margin-bottom: 8px; color: var(--text-2); }
input { width: 100%; padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--input-bg); color: var(--text-1); outline: none; }
.pwd { display: flex; align-items: center; gap: 8px; }
button.primary { width: 100%; margin-top: 8px; padding: 12px 14px; border: none; border-radius: 12px; background: var(--brand); color: white; font-weight: 600; cursor: pointer; transition: transform .05s ease; }
button.primary:active { transform: translateY(1px); }
button.text { background: transparent; border: none; color: var(--text-2); cursor: pointer; }
.error { color: #d33; margin-top: 10px; }
.muted { margin-top: 14px; color: var(--text-2); text-align: center; }
</style>


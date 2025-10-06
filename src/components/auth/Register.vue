<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')

async function onSubmit() {
const ok = await auth.register({ username: username.value, password: password.value })
	if (ok) router.replace('/challenge')
}
</script>

<template>
	<div class="auth-wrap">
		<div class="auth-card">
		<h2>创建账号</h2>
		<p class="subtitle">加入挑战，开始你的旅程</p>
		<form @submit.prevent="onSubmit">
			<label>
				<span>账号</span>
				<input v-model="username" type="text" required placeholder="设置账号" />
			</label>
			<label>
				<span>密码</span>
				<input v-model="password" type="password" required placeholder="至少 8 位" />
			</label>
			<button class="primary" :disabled="auth.loading">{{ auth.loading ? '注册中...' : '注册' }}</button>
			<p class="muted">已有账号？<router-link to="/login">去登录</router-link></p>
			<p v-if="auth.error" class="error">{{ auth.error }}</p>
		</form>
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
button.primary { width: 100%; margin-top: 8px; padding: 12px 14px; border: none; border-radius: 12px; background: var(--brand); color: white; font-weight: 600; cursor: pointer; transition: transform .05s ease; }
.error { color: #d33; margin-top: 10px; }
.muted { margin-top: 14px; color: var(--text-2); text-align: center; }
</style>


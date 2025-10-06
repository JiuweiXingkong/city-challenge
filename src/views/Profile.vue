<script setup>
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const { user } = storeToRefs(auth)
</script>

<template>
	<div class="page">
		<div class="card">
			<h2>用户档案</h2>
			<p><strong>用户名：</strong> {{ user?.username || '未登录' }}</p>
			<p><strong>角色：</strong> {{ user?.role || '-' }}</p>
		</div>
	</div>
</template>

<style scoped>
.page { max-width: 800px; margin: 0 auto; padding: 24px; }
.card { background: var(--card-bg); border-radius: 16px; padding: 24px; box-shadow: var(--elevation-2); }
h2 { margin: 0 0 12px; }
</style>


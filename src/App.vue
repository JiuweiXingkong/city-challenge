<script setup>
import { ref, onMounted, watch } from 'vue'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const theme = ref(localStorage.getItem('theme') || 'light')
function toggleTheme() {
	theme.value = theme.value === 'light' ? 'dark' : 'light'
	localStorage.setItem('theme', theme.value)
}
onMounted(() => {
	document.documentElement.dataset.theme = theme.value
	auth.initializeFromStorage()
})

watch(theme, (val) => {
	document.documentElement.dataset.theme = val
})
</script>

<template>
  <div class="layout">
    <nav class="topbar">
      <div class="brand">Challenge</div>
      <div class="spacer" />
      <router-link to="/challenge">挑战</router-link>
      <router-link to="/profile">档案</router-link>
      <router-link v-if="auth.isAdmin" to="/admin">管理</router-link>
      <button class="text" @click="toggleTheme">{{ theme==='light' ? '🌙' : '🌞' }}</button>
      <router-link v-if="!auth.isAuthenticated" to="/login" class="primary">登录</router-link>
      <router-link v-if="!auth.isAuthenticated" to="/register">注册</router-link>
      <button v-else class="text" @click="auth.logout()">退出</button>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
  <transition name="page" />
  <div id="toasts" />
</template>

<style>
:root {
  --brand: #6366f1;
  --bg: #0b0c10;
  --surface: #111318;
  --card-bg: #151821;
  --input-bg: #0f1116;
  --text-1: #e6e7ee;
  --text-2: #b3b7c6;
  --text-3: #8b90a3;
  --chip-bg: #1e2230;
  --chip-text: #cfd3e6;
  --border: #24293a;
  --skeleton-1: #151821;
  --skeleton-2: #1b1f2c;
  --elevation-1: 0 2px 10px rgba(0,0,0,.25);
  --elevation-2: 0 10px 30px rgba(0,0,0,.35);
}
[data-theme="light"] {
  --bg: #f7f8fb;
  --surface: #ffffff;
  --card-bg: #ffffff;
  --input-bg: #ffffff;
  --text-1: #0f1222;
  --text-2: #464b5b;
  --text-3: #707789;
  --chip-bg: #eef0f6;
  --chip-text: #31364a;
  --border: #e2e6f0;
  --skeleton-1: #eef0f6;
  --skeleton-2: #f5f6fa;
  --elevation-1: 0 2px 10px rgba(16,24,40,.06);
  --elevation-2: 0 12px 30px rgba(16,24,40,.08);
}
body { background: var(--bg); color: var(--text-1); }
a { color: inherit; text-decoration: none; }
.layout { min-height: 100vh; display: grid; grid-template-rows: auto 1fr; }
.topbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 16px; padding: 12px 20px; backdrop-filter: blur(8px); background: color-mix(in srgb, var(--bg) 80%, transparent); border-bottom: 1px solid var(--border); }
.brand { font-weight: 800; letter-spacing: .2px; }
.spacer { flex: 1; }
.topbar a { padding: 8px 10px; border-radius: 10px; }
.topbar a.router-link-active { background: var(--chip-bg); }
.topbar .primary { background: var(--brand); color: white; padding: 8px 12px; border-radius: 10px; }
button.text { background: transparent; border: none; color: var(--text-2); cursor: pointer; }
main { padding: 20px; }
.page-enter-active, .page-leave-active { transition: opacity .2s ease, transform .2s ease; }
.page-enter-from, .page-leave-to { opacity: 0; transform: translateY(6px); }
</style>

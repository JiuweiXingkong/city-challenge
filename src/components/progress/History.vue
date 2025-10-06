<script setup>
import { onMounted } from 'vue'
import { useProgressStore } from '../../stores/progress'

const progress = useProgressStore()
onMounted(() => { void progress.fetchHistory() })
</script>

<template>
	<div class="history">
		<h3>已完成任务</h3>
		<div class="grid">
			<div v-for="item in progress.history" :key="item.id" class="tile">
				<div class="title">{{ item.title }}</div>
				<div class="meta">{{ item.completedAt }}</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
.history { margin-top: 20px; }
.grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
.tile { background: var(--card-bg); border-radius: 14px; padding: 14px; box-shadow: var(--elevation-1); }
.title { font-weight: 600; }
.meta { color: var(--text-3); font-size: 12px; margin-top: 6px; }
</style>


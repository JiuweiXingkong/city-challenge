<script setup>
import { computed } from 'vue'
import { useProgressStore } from '../../stores/progress'

const progress = useProgressStore()
const total = computed(() => progress.stats.total || progress.history.length)
const rate = computed(() => Math.round((progress.stats.correctRate || 0) * 100))
</script>

<template>
	<div class="stats">
		<div class="stat">
			<div class="num">{{ total }}</div>
			<div class="label">完成任务</div>
		</div>
		<div class="stat">
			<div class="num">{{ rate }}%</div>
			<div class="label">正确率</div>
		</div>
	</div>
</template>

<style scoped>
.stats { display:flex; gap: 12px; }
.stat { flex: 1; background: var(--card-bg); border-radius: 16px; padding: 16px; text-align: center; box-shadow: var(--elevation-1); }
.num { font-size: 28px; font-weight: 800; }
.label { color: var(--text-2); }
</style>


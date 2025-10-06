<script setup>
import { ref, watch } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import AnswerForm from './AnswerForm.vue'
import HintSystem from './HintSystem.vue'

const props = defineProps({ task: Object, loading: Boolean })
const tasks = useTasksStore()
const key = ref(0)
watch(() => props.task?.id, () => { key.value++ })
</script>

<template>
	<div class="card" v-if="task">
		<div class="header">
			<h2>{{ task.title }}</h2>
			<span class="badge">{{ task.level || '普通' }}</span>
		</div>
		<p class="desc">{{ task.description }}</p>
		<div class="actions">
			<HintSystem :task-id="task.id" />
		</div>
		<AnswerForm :key="key" :task-id="task.id" />
		<transition name="fade">
			<div v-if="tasks.answerStatus==='correct'" class="success">🎉 恭喜，回答正确！</div>
		</transition>
	</div>
	<div v-else class="card placeholder">
		<div class="shimmer" />
	</div>
</template>

<style scoped>
.card { background: var(--card-bg); border-radius: 18px; padding: 20px; box-shadow: var(--elevation-2); margin-bottom: 20px; }
.placeholder { height: 220px; display: flex; align-items: center; justify-content: center; }
.shimmer { width: 100%; height: 160px; border-radius: 12px; background: linear-gradient(90deg, var(--skeleton-1), var(--skeleton-2), var(--skeleton-1)); background-size: 200% 100%; animation: shimmer 1.4s infinite; }
@keyframes shimmer { 0%{background-position:0 0} 100%{background-position: -200% 0} }
.header { display:flex; justify-content: space-between; align-items: center; gap: 12px; }
.badge { background: var(--chip-bg); color: var(--chip-text); border-radius: 999px; padding: 6px 10px; font-size: 12px; }
.desc { color: var(--text-2); margin: 8px 0 16px; }
.actions { display:flex; justify-content: flex-end; }
.success { margin-top: 12px; padding: 12px; border-radius: 12px; background: #16a34a20; color: #16a34a; font-weight: 600; }
.fade-enter-active,.fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from,.fade-leave-to { opacity: 0; }
</style>


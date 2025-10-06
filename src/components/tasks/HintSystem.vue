<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

const props = defineProps({ taskId: [String, Number] })
const tasks = useTasksStore()
const requesting = ref(false)

async function request() {
	requesting.value = true
	try {
		await tasks.requestHint({ taskId: props.taskId })
	} finally {
		requesting.value = false
	}
}
</script>

<template>
	<div class="hints">
		<button class="text" :disabled="requesting" @click="request">{{ requesting ? '获取中...' : '请求提示' }}</button>
		<ul v-if="tasks.hints.length">
			<li v-for="(h, i) in tasks.hints" :key="i">💡 {{ h.text || h }}</li>
		</ul>
	</div>
</template>

<style scoped>
.hints { display:flex; flex-direction: column; align-items: flex-end; gap: 8px; margin-bottom: 12px; }
button.text { background: transparent; border: 1px dashed var(--border); color: var(--text-2); padding: 8px 10px; border-radius: 10px; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; width: 100%; }
li { background: var(--chip-bg); color: var(--chip-text); border-radius: 10px; padding: 8px 10px; margin-top: 6px; }
</style>


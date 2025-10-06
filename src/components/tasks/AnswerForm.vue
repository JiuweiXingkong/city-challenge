<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

const props = defineProps({ taskId: [String, Number] })
const tasks = useTasksStore()
const answer = ref('')

async function onSubmit() {
	await tasks.submitAnswer({ taskId: props.taskId, answer: answer.value })
}
</script>

<template>
	<form class="answer" @submit.prevent="onSubmit">
		<input v-model="answer" placeholder="输入你的答案..." required />
		<button class="primary">提交</button>
	</form>
</template>

<style scoped>
.answer { display:flex; gap: 10px; }
input { flex: 1; padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--input-bg); color: var(--text-1); }
button.primary { padding: 12px 16px; border: none; border-radius: 12px; background: var(--brand); color: white; font-weight: 600; cursor: pointer; }
</style>


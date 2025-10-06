<script setup>
import { onMounted } from 'vue'
import { useTasksStore } from '../stores/tasks'
import TaskCard from '../components/tasks/TaskCard.vue'
import History from '../components/progress/History.vue'

const tasks = useTasksStore()
onMounted(() => {
	void tasks.fetchCurrentTask()
})
</script>

<template>
	<div class="page">
		<TaskCard :task="tasks.currentTask" :loading="tasks.loading" />
		<History />
	</div>
</template>

<style scoped>
.page {
	max-width: 1040px;
	margin: 0 auto;
	padding: 24px;
}
</style>


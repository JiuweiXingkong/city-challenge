<script setup>
import TaskManager from './TaskManager.vue'
import Statistics from '../progress/Statistics.vue'
</script>

<template>
	<div class="dash">
		<div class="top">
			<Statistics />
		</div>
		<TaskManager />
	</div>
</template>

<style scoped>
.dash { display: grid; gap: 16px; }
.top { display:flex; justify-content: flex-start; }
</style>


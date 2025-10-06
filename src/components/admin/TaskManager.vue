<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../../utils/api'

const tasks = ref([])
const title = ref('')
const description = ref('')
const level = ref('普通')

async function load() {
	const { data } = await api.admin.getTasks()
	tasks.value = data || []
}

async function createTask() {
	const { data } = await api.admin.createTask({ title: title.value, description: description.value, level: level.value })
	tasks.value.unshift(data)
	title.value = ''
	description.value = ''
	level.value = '普通'
}

onMounted(() => { void load() })
</script>

<template>
	<div class="manager">
		<h3>任务管理</h3>
		<form class="form" @submit.prevent="createTask">
			<input v-model="title" placeholder="标题" required />
			<textarea v-model="description" placeholder="描述" rows="3" required />
			<select v-model="level">
				<option>普通</option>
				<option>进阶</option>
				<option>困难</option>
			</select>
			<button class="primary">创建任务</button>
		</form>
		<div class="list">
			<div class="item" v-for="t in tasks" :key="t.id">
				<div class="title">{{ t.title }}</div>
				<div class="desc">{{ t.description }}</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
.manager { background: var(--card-bg); border-radius: 16px; padding: 16px; box-shadow: var(--elevation-2); }
.form { display:grid; grid-template-columns: 1fr; gap: 10px; margin-bottom: 16px; }
input, textarea, select { padding: 10px 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--input-bg); color: var(--text-1); }
.list { display:grid; gap: 10px; }
.item { padding: 12px; border-radius: 12px; background: var(--surface); }
.title { font-weight: 700; }
.desc { color: var(--text-2); margin-top: 4px; }
button.primary { justify-self: start; padding: 10px 14px; border: none; border-radius: 12px; background: var(--brand); color: white; font-weight: 600; cursor: pointer; }
</style>


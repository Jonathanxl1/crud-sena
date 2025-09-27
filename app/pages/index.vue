<template>
  <v-container class="py-6" max-width="960">
    <h1 class="text-h4 text-sm-h3 font-weight-bold mb-6">Task dashboard</h1>

    <TodoForm :loading="todoStore.submitting" @submit="handleCreate" />

    <v-alert
      v-if="todoStore.error"
      type="error"
      variant="tonal"
      border="start"
      class="mb-4"
    >
      {{ todoStore.error }}
    </v-alert>

    <TodoList
      :items="todoStore.items"
      :loading="todoStore.loading"
      @toggle="handleToggle"
      @delete="handleDelete"
      @update="handleUpdate"
    />
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import TodoForm from "~/components/todo/TodoForm.vue";
import TodoList from "~/components/todo/TodoList.vue";
import type { CreateTodoDto, UpdateTodoDto } from "~~/dto/todo.dto";
import { useTodoStore } from "~/stores/todo";

const todoStore = useTodoStore();

const handleCreate = async (payload: CreateTodoDto) => {
  await todoStore.createTodo(payload);
};

const handleUpdate = async ({ id, data }: { id: string; data: UpdateTodoDto }) => {
  await todoStore.updateTodo(id, data);
};

const handleToggle = async (todoId: string) => {
  await todoStore.toggleTodo(todoId);
};

const handleDelete = async (todoId: string) => {
  if (process.client) {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (!confirmed) {
      return;
    }
  }
  await todoStore.deleteTodo(todoId);
};

onMounted(async () => {
  if (!todoStore.items.length) {
    await todoStore.fetchTodos();
  }
});
</script>

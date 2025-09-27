<template>
  <v-list-item :class="todo.completed ? 'text-medium-emphasis' : ''">
    <template #prepend>
      <v-checkbox-btn :model-value="todo.completed" @update:model-value="handleToggle" />
    </template>

    <div class="d-flex flex-column">
      <span :class="todo.completed ? 'text-decoration-line-through' : ''">
        {{ todo.title }}
      </span>
      <small v-if="todo.description" class="text-body-2 text-medium-emphasis">
        {{ todo.description }}
      </small>
      <small class="text-caption text-disabled">
        Updated: {{ formattedDate }}
      </small>
    </div>

    <template #append>
      <v-btn
        icon="mdi-pencil"
        size="small"
        variant="text"
        color="primary"
        @click="emit('edit', todo)"
      />
      <v-btn
        icon="mdi-delete"
        size="small"
        variant="text"
        color="error"
        @click="emit('delete', todo.id)"
      />
    </template>
  </v-list-item>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { TodoDto } from "~~/dto/todo.dto";

const props = defineProps<{ todo: TodoDto }>();
const emit = defineEmits<{
  (event: "toggle", todoId: string): void;
  (event: "delete", todoId: string): void;
  (event: "edit", todo: TodoDto): void;
}>();

const formattedDate = computed(() =>
  new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    day: "2-digit",
  }).format(new Date(props.todo.updatedAt))
);

const handleToggle = () => {
  emit("toggle", props.todo.id);
};
</script>

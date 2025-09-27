<template>
  <v-card elevation="3">
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h6">Your Tasks</span>
      <v-chip color="primary" variant="flat" size="small">
        {{ items.length }}
      </v-chip>
    </v-card-title>

    <v-progress-linear
      v-if="loading"
      color="primary"
      indeterminate
    />

    <v-card-text>
      <template v-if="items.length">
        <v-list density="comfortable">
          <TodoItem
            v-for="todo in sortedItems"
            :key="todo.id"
            :todo="todo"
            @toggle="emit('toggle', $event)"
            @delete="emit('delete', $event)"
            @edit="openEditDialog"
          />
        </v-list>
      </template>
      <v-alert v-else type="info" variant="tonal" border="start">
        You're all caught up! Add a new task to get started.
      </v-alert>
    </v-card-text>
  </v-card>

  <v-dialog v-model="editDialog" max-width="480">
    <v-card>
      <v-card-title class="text-h6">Edit Task</v-card-title>
      <v-card-text>
        <v-form ref="editFormRef" @submit.prevent="handleSubmitEdit">
          <v-text-field
            v-model="editForm.title"
            label="Task title"
            :rules="[rules.required]"
            variant="outlined"
            density="comfortable"
          />
          <v-textarea
            v-model="editForm.description"
            label="Description"
            variant="outlined"
            density="comfortable"
            auto-grow
            rows="2"
          />
          <v-switch
            v-model="editForm.completed"
            inset
            label="Completed"
            color="primary"
          />
        </v-form>
      </v-card-text>
      <v-card-actions class="justify-end">
        <v-btn variant="text" @click="closeEdit">Cancel</v-btn>
        <v-btn color="primary" @click="handleSubmitEdit">Save changes</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import type { VForm } from "vuetify/components";
import type { TodoDto, UpdateTodoDto } from "~~/dto/todo.dto";
import TodoItem from "~/components/todo/TodoItem.vue";

const props = defineProps<{ items: TodoDto[]; loading?: boolean }>();
const emit = defineEmits<{
  (event: "toggle", todoId: string): void;
  (event: "delete", todoId: string): void;
  (event: "update", payload: { id: string; data: UpdateTodoDto }): void;
}>();

const editDialog = ref(false);
const editFormRef = ref<VForm>();
const editForm = reactive({
  id: "",
  title: "",
  description: "",
  completed: false,
});

const rules = {
  required: (value: string) => Boolean(value?.trim()) || "Title is required",
};

const sortedItems = computed(() =>
  [...props.items].sort((a, b) => Number(a.completed) - Number(b.completed))
);

const openEditDialog = (todo: TodoDto) => {
  editForm.id = todo.id;
  editForm.title = todo.title;
  editForm.description = todo.description ?? "";
  editForm.completed = todo.completed;
  editDialog.value = true;
};

const closeEdit = () => {
  editDialog.value = false;
  editForm.id = "";
  editFormRef.value?.resetValidation();
};

const handleSubmitEdit = async () => {
  const result = await editFormRef.value?.validate();
  if (!result?.valid) {
    return;
  }

  emit("update", {
    id: editForm.id,
    data: {
      title: editForm.title.trim(),
      description: editForm.description?.trim() || undefined,
      completed: editForm.completed,
    },
  });

  closeEdit();
};

const loading = computed(() => props.loading ?? false);
</script>

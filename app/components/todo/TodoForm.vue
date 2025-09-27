<template>
  <v-card class="mb-4" elevation="3">
    <v-card-text>
      <v-form ref="formRef" @submit.prevent="handleSubmit">
        <v-text-field
          v-model="form.title"
          label="Task title"
          density="comfortable"
          variant="outlined"
          :rules="[rules.required]"
          :disabled="loading"
          prepend-inner-icon="mdi-format-list-bulleted"
        />
        <v-textarea
          v-model="form.description"
          label="Description"
          auto-grow
          rows="2"
          density="comfortable"
          variant="outlined"
          :disabled="loading"
          prepend-inner-icon="mdi-text"
        />
        <div class="d-flex justify-end">
          <v-btn
            color="primary"
            type="submit"
            :loading="loading"
            :disabled="loading"
            prepend-icon="mdi-plus-circle"
          >
            Add Task
          </v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import type { VForm } from "vuetify/components";
import type { CreateTodoDto } from "~~/dto/todo.dto";

const props = defineProps<{ loading?: boolean }>();
const emit = defineEmits<{ (event: "submit", payload: CreateTodoDto): void }>();

const formRef = ref<VForm>();
const form = reactive<CreateTodoDto>({
  title: "",
  description: "",
});

const rules = {
  required: (value: string) => Boolean(value?.trim()) || "Title is required",
};

const resetForm = () => {
  form.title = "";
  form.description = "";
  formRef.value?.resetValidation();
};

const handleSubmit = async () => {
  const result = await formRef.value?.validate();

  if (!result?.valid) {
    return;
  }

  emit("submit", {
    title: form.title.trim(),
    description: form.description?.trim() || undefined,
  });

  resetForm();
};

const loading = computed(() => props.loading ?? false);
</script>

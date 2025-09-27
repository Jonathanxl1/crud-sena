import { defineStore } from "pinia";
import type {
  CreateTodoDto,
  TodoDto,
  TodoListResponse,
  UpdateTodoDto,
} from "~~/dto/todo.dto";

interface TodoState {
  items: TodoDto[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
}

export const useTodoStore = defineStore("todo", {
  state: (): TodoState => ({
    items: [],
    loading: false,
    submitting: false,
    error: null,
  }),
  getters: {
    pendingTodos: (state) => state.items.filter((todo) => !todo.completed),
    completedTodos: (state) => state.items.filter((todo) => todo.completed),
    hasTodos: (state) => state.items.length > 0,
  },
  actions: {
    async fetchTodos() {
      this.loading = true;
      this.error = null;
      try {
        const response = await $fetch<TodoListResponse>("/api/todos");
        this.items = response.items;
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async createTodo(payload: CreateTodoDto) {
      this.submitting = true;
      this.error = null;
      try {
        const response = await $fetch<{ todo: TodoDto }>("/api/todos", {
          method: "POST",
          body: payload,
        });
        this.items = [response.todo, ...this.items];
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async updateTodo(id: string, payload: UpdateTodoDto) {
      this.error = null;
      try {
        const response = await $fetch<{ todo: TodoDto }>(`/api/todos/${id}`, {
          method: "PUT",
          body: payload,
        });
        this.items = this.items.map((todo) =>
          todo.id === id ? response.todo : todo
        );
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      }
    },
    async toggleTodo(id: string) {
      const target = this.items.find((todo) => todo.id === id);
      if (!target) {
        return;
      }

      await this.updateTodo(id, { completed: !target.completed });
    },
    async deleteTodo(id: string) {
      this.error = null;
      try {
        await $fetch(`/api/todos/${id}`, { method: "DELETE" });
        this.items = this.items.filter((todo) => todo.id !== id);
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      }
    },
    clearStore() {
      this.items = [];
      this.error = null;
      this.loading = false;
      this.submitting = false;
    },
  },
});

function extractErrorMessage(error: unknown) {
  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object" && "data" in error) {
    const data = (error as { data?: { message?: string; statusMessage?: string } }).data;
    if (data?.message) {
      return data.message;
    }
    if (data?.statusMessage) {
      return data.statusMessage;
    }
  }

  return "Unable to process request";
}

import { defineStore } from "pinia";
import type {
  LoginRequestDto,
  LoginResponseDto,
  RegisterRequestDto,
  RegisterResponseDto,
  UserDto,
} from "~~/dto/auth.dto";

interface AuthState {
  user: UserDto | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    user: null,
    loading: false,
    error: null,
    initialized: false,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
  },
  actions: {
    async login(payload: LoginRequestDto) {
      this.loading = true;
      this.error = null;

      try {
        const response = await $fetch<LoginResponseDto>("/api/auth/login", {
          method: "POST",
          body: payload,
        });

        this.user = response.user;
        this.initialized = true;
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async register(payload: RegisterRequestDto) {
      this.loading = true;
      this.error = null;

      try {
        const response = await $fetch<RegisterResponseDto>("/api/auth/register", {
          method: "POST",
          body: payload,
        });

        this.user = response.user;
        this.initialized = true;
      } catch (error: unknown) {
        this.error = extractErrorMessage(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async fetchProfile() {
      if (this.initialized && !this.user) {
        return;
      }

      try {
        const response = await $fetch<{ user: UserDto }>("/api/auth/profile");
        this.user = response.user;
      } catch (error: unknown) {
        this.user = null;
      } finally {
        this.initialized = true;
      }
    },
    async ensureProfile() {
      if (this.initialized) {
        return;
      }
      await this.fetchProfile();
    },
    async logout() {
      await $fetch("/api/auth/logout", { method: "POST" });
      this.user = null;
      this.error = null;
      this.initialized = false;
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

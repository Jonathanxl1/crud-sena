<template>
  <v-container class="login-container" fluid>
    <v-row class="fill-height" align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4" xl="3">
        <v-card class="pa-6" elevation="10">
          <v-card-title class="text-h5 text-md-h4 font-weight-bold justify-center">
            Welcome Back
          </v-card-title>
          <v-card-subtitle class="text-center mt-1 mb-4">
            Sign in to manage your tasks efficiently.
          </v-card-subtitle>

          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mb-4"
            border="start"
            prominent
          >
            {{ error }}
          </v-alert>

          <v-form ref="formRef" @submit.prevent="handleSubmit">
            <v-text-field
              v-model="credentials.email"
              label="Email"
              prepend-inner-icon="mdi-email"
              type="email"
              autocomplete="email"
              :rules="[rules.required, rules.email]"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              :disabled="loading"
            />

            <v-text-field
              v-model="credentials.password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="togglePassword"
              autocomplete="current-password"
              :rules="[rules.required, rules.password]"
              variant="outlined"
              density="comfortable"
              class="mb-2"
              :disabled="loading"
            />

            <div class="d-flex align-center justify-space-between mb-4">
              <v-checkbox
                v-model="credentials.remember"
                label="Remember me"
                density="comfortable"
                hide-details
                :disabled="loading"
              />
              <NuxtLink class="text-body-2 text-medium-emphasis" to="/forgot-password">
                Forgot password?
              </NuxtLink>
            </div>

            <v-btn
              block
              color="primary"
              size="large"
              type="submit"
              :loading="loading"
              :disabled="loading"
            >
              Sign In
            </v-btn>

            <v-btn block variant="text" class="mt-2" to="/register">
              Create account
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { VForm } from "vuetify/components";
import type { LoginRequestDto } from "~~/dto/auth.dto";
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const formRef = ref<VForm>();
const showPassword = ref(false);
const credentials = reactive<LoginRequestDto>({
  email: "",
  password: "",
  remember: false,
});

const loading = computed(() => auth.loading);
const error = computed(() => auth.error);

const rules = {
  required: (value: string) => Boolean(value?.trim()) || "This field is required",
  email: (value: string) =>
    /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(value) || "Enter a valid email",
  password: (value: string) =>
    value.length >= 6 || "Password must be at least 6 characters",
};

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const handleSubmit = async () => {
  const result = await formRef.value?.validate();
  if (!result?.valid) {
    return;
  }

  try {
    await auth.login({
      email: credentials.email,
      password: credentials.password,
      remember: credentials.remember,
    });

    const redirect = typeof route.query.redirect === "string" && route.query.redirect.startsWith("/")
      ? route.query.redirect
      : "/";

    await router.push(redirect);
  } catch (error) {
    // Error handled by store; no-op to keep UX responsive.
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding-top: 64px;
  padding-bottom: 64px;
}
</style>

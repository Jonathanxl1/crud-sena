<template>
  <v-container class="register-container" fluid>
    <v-row class="fill-height" align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4" xl="3">
        <v-card class="pa-6" elevation="10">
          <v-card-title
            class="text-h5 text-md-h4 font-weight-bold justify-center"
          >
            Create Account
          </v-card-title>
          <v-card-subtitle class="text-center mt-1 mb-4">
            Join Sena crud to keep track of all your Todos.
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
              v-model="form.name"
              label="Full name"
              prepend-inner-icon="mdi-account"
              :rules="[rules.required]"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              :disabled="loading"
            />

            <v-text-field
              v-model="form.email"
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
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="togglePassword"
              autocomplete="new-password"
              :rules="[rules.required, rules.password]"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              :disabled="loading"
            />

            <v-text-field
              v-model="form.passwordConfirm"
              :type="showPassword ? 'text' : 'password'"
              label="Confirm password"
              prepend-inner-icon="mdi-lock-check"
              :rules="[rules.required, rules.matchesPassword]"
              variant="outlined"
              density="comfortable"
              class="mb-4"
              :disabled="loading"
            />

            <v-btn
              block
              color="primary"
              size="large"
              type="submit"
              :loading="loading"
              :disabled="loading"
              prepend-icon="mdi-account-plus"
            >
              Sign Up
            </v-btn>

            <div class="text-center mt-4">
              <span class="text-body-2">Already have an account?</span>
              <v-btn variant="text" to="/login">Sign in</v-btn>
            </div>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import type { VForm } from "vuetify/components";
import type { RegisterRequestDto } from "~~/dto/auth.dto";
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore();
const router = useRouter();

const formRef = ref<VForm>();
const showPassword = ref(false);
const form = reactive<RegisterRequestDto & { passwordConfirm: string }>({
  name: "",
  email: "",
  password: "",
  passwordConfirm: "",
});

const loading = computed(() => auth.loading);
const error = computed(() => auth.error);

const rules = {
  required: (value: string) =>
    Boolean(value?.trim()) || "This field is required",
  email: (value: string) =>
    /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(value) || "Enter a valid email",
  password: (value: string) =>
    value.length >= 6 || "Password must be at least 6 characters",
  matchesPassword: (value: string) =>
    value === form.password || "Passwords must match",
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
    await auth.register({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    await router.push("/");
  } catch (error) {
    // error handled in store, no-op to keep UX responsive
  }
};
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding-top: 64px;
  padding-bottom: 64px;
}
</style>

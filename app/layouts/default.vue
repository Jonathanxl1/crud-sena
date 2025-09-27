<template>
  <v-app>
    <v-app-bar flat height="64">
      <v-app-bar-nav-icon @click="drawer = !drawer" />

      <v-app-bar-title
        class="text-primary link"
        @click="router.push(`/`)"
        style="cursor: pointer"
      >
        Sena Todo
      </v-app-bar-title>

      <v-spacer />

      <div v-if="auth.isAuthenticated" class="d-flex align-center ga-2">
        <v-chip color="primary" variant="flat" size="small">
          {{ auth.user?.name }}
        </v-chip>
        <v-btn variant="text" prepend-icon="mdi-logout" @click="handleLogout">
          Logout
        </v-btn>
      </div>
      <div v-else class="d-flex align-center ga-2">
        <v-btn
          color="primary"
          variant="flat"
          to="/login"
          prepend-icon="mdi-login"
        >
          Sign in
        </v-btn>
        <v-btn
          color="primary"
          variant="tonal"
          to="/register"
          prepend-icon="mdi-account-plus"
        >
          Register
        </v-btn>
      </div>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-navigation-drawer v-model="drawer" v-if="drawer" app>
        <v-list density="comfortable">
          <v-list-item
            prepend-icon="mdi-view-dashboard"
            title="Dashboard"
            to="/"
            @click="closeDrawer"
          />
          <v-list-item
            v-if="!auth.isAuthenticated"
            prepend-icon="mdi-login"
            title="Login"
            to="/login"
            @click="closeDrawer"
          />
          <v-list-item
            v-if="!auth.isAuthenticated"
            prepend-icon="mdi-account-plus"
            title="Register"
            to="/register"
            @click="closeDrawer"
          />
        </v-list>
      </v-navigation-drawer>
      <v-container class="py-8" fluid>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "~/stores/auth";
import { useTodoStore } from "~/stores/todo";

const drawer = ref(false);
const auth = useAuthStore();
const todoStore = useTodoStore();
const router = useRouter();

const closeDrawer = () => {
  drawer.value = false;
};

const handleLogout = async () => {
  await auth.logout();
  todoStore.clearStore();
  closeDrawer();
  router.push("/login");
};
</script>
<style lang="css" scoped></style>

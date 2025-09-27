import { useAuthStore } from "~/stores/auth";

const publicRoutes = new Set(["/login", "/register", "/forgot-password"]);

export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore();

  if (!auth.initialized) {
    await auth.ensureProfile();
  }

  if (!auth.isAuthenticated && !publicRoutes.has(to.path)) {
    return navigateTo({ path: "/login", query: { redirect: to.fullPath } });
  }

  if (auth.isAuthenticated && to.path === "/login") {
    const redirect = to.query.redirect;
    if (typeof redirect === "string" && redirect.startsWith("/")) {
      return navigateTo(redirect);
    }
    return navigateTo("/");
  }
});

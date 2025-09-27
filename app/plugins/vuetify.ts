import { defineNuxtPlugin } from "#app";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { aliases, mdi } from "vuetify/iconsets/mdi";

import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

export default defineNuxtPlugin((nuxtApp) => {
  const senaLightTheme = {
    dark: true,
    colors: {
      background: "#f4f6fb",
      surface: "#ffffff",
      primary: "#1e5535ff",
      "primary-darken-1": "#0f59b6",
      secondary: "#ffb300",
      "secondary-darken-1": "#c68400",
      info: "#33b5e5",
      success: "#00c853",
      warning: "#ff9800",
      error: "#d32f2f",
      accent: "#673ab7",
      "base-color": "#1e5535ff",
    },
  } as const;

  const vuetify = createVuetify({
    components,
    directives,
    icons: {
      defaultSet: "mdi",
      aliases,
      sets: {
        mdi,
      },
    },
    theme: {
      defaultTheme: "senaLightTheme",
      themes: {
        senaLightTheme,
      },
    },
  });

  nuxtApp.vueApp.use(vuetify);
});

import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
export default defineNuxtConfig({
  app: {
    head: {
      title: "Sena crud",
    },
  },

  build: {
    transpile: ["vuetify"],
  },

  modules: [
    "@pinia/nuxt",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
    "@prisma/nuxt",
  ],

  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },

  plugins: ["~/plugins/vuetify"],

  devtools: {
    enabled: true,
  },

  // nitro: {
  //   externals: {
  //     inline: [],
  //     external: ["@prisma/client", ".prisma/client"],
  //   },
  // },
});

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    proxy: {
      "/jeecg-boot": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});

// import { defineConfig } from "vite";
// import vue from "@vitejs/plugin-vue";
// import tsconfigPaths from "vite-tsconfig-paths";

// export default defineConfig({
//   plugins: [vue(), tsconfigPaths({ loose: true })],
// });

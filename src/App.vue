<script setup lang="ts">
  import { theme } from "ant-design-vue";
  import Header from "@/components/common/Header.vue";
  import { isDark } from "./config/useTheme";
  // import StudentRegistration from "./views/StudentRegistration.vue";

  const themeConfig = {
    algorithm: isDark.value ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      borderRadius: 4,
      colorPrimary: "#aa3bff",
    },
  };
</script>

<template>
  <a-config-provider :theme="themeConfig">
    <div class="app-wrapper">
      <Header />

      <main class="content-area">
        <!-- <StudentRegistration /> -->
        <router-view />
      </main>
    </div>
  </a-config-provider>
</template>

<style scoped>
  .app-wrapper {
    width: 100%;
    overflow-x: hidden;
    min-height: 100vh;
    background-color: var(--bg);
    color: var(--text);
    transition:
      background-color 0.25s ease,
      color 0.25s ease;
  }

  .content-area {
    padding: 32px 24px;
    max-width: 1200px;
    margin: 0 auto;
  }
</style>

<!-- <script setup lang="ts">
  import StudentRegistration from "./views/StudentRegistration.vue";
</script>

<template>
  <StudentRegistration />
</template> -->

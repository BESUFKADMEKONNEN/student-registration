<script setup lang="ts">
  import { CONSTANTS } from "@/config/constants";
  import ThemeToggle from "@/components/common/ThemeToggle.vue";
</script>

<template>
  <header class="admin-header">
    <div class="header-brand">
      <span class="logo-text">{{ CONSTANTS.UNIVERSITY_SHORT_NAME }} Admin</span>
      <span class="app-version"
        >{{ CONSTANTS.SYSTEM_SHORT }} v{{ CONSTANTS.VERSION }}</span
      >
    </div>

    <ThemeToggle show-label />
  </header>
</template>

<style scoped>
  .admin-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 24px;
    height: 64px;
    background-color: var(--bg);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 1000;
    transition: background-color 0.25s ease;
  }

  .header-brand {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }

  .logo-text {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--text-h);
    letter-spacing: -0.5px;
  }

  .app-version {
    font-size: 0.75rem;
    color: var(--accent);
    font-weight: 600;
    opacity: 0.8;
  }

  @media (max-width: 768px) {
    .app-version {
      display: none;
    }
    .admin-header {
      padding: 0 16px;
    }
  }
</style>

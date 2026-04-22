<script setup lang="ts">
  import { isDark, toggleDark } from "@/stores/theme/useTheme";

  interface Props {
    size?: "default" | "small";
  }

  withDefaults(defineProps<Props>(), {
    size: "default",
  });
</script>

<template>
  <button
    class="theme-btn"
    :class="size"
    @click="() => toggleDark()"
    aria-label="Toggle Theme"
  >
    <div class="icon-wrapper">
      <span v-if="isDark" class="icon">🌙</span>
      <span v-else class="icon">☀️</span>
    </div>
  </button>
</template>

<style scoped>
  .theme-btn {
    background: var(--accent-bg);
    border: 1px solid var(--accent-border);
    border-radius: 8px;
    cursor: pointer;
    padding: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }

  .theme-btn:hover {
    background: var(--accent-border);
    transform: translateY(-1px);
  }

  .theme-btn.small {
    width: 32px;
    height: 32px;
    font-size: 0.8rem;
  }

  .icon {
    font-size: 1.2rem;
  }

  /* Ensure consistent look with Ant Design */
  .theme-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
</style>

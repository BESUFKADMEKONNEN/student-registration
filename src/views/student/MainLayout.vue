<template>
  <div class="portal-layout">
    <PortalHeader @toggle-sidebar="toggleSidebar" />

    <div class="portal-body">
      <PortalSidebar :is-collapsed="isCollapsed" @toggle="toggleSidebar" />

      <main class="portal-content">
        <div class="content-view-wrapper">
          <template v-if="authStore.isAuthenticated">
            <router-view v-slot="{ Component }">
              <transition name="page-fade" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
          </template>

          <div v-else class="auth-loading-state">
            <SettingOutlined spin class="loading-icon" />
            <p class="loading-text">Verifying Academic Session...</p>
          </div>
        </div>
      </main>

      <div
        v-if="!isCollapsed"
        class="mobile-overlay"
        @click="isCollapsed = true"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from "vue";
  import { SettingOutlined } from "@ant-design/icons-vue";
  import { useAuthStore } from "@/stores/auth";
  import PortalHeader from "@/components/common/PortalHeader.vue";
  import PortalSidebar from "@/components/common/PortalSidebar.vue";

  const authStore = useAuthStore();

  // Logic: Auto-collapse on smaller screens (Ivy League standard is 1024px)
  const isCollapsed = ref(window.innerWidth <= 1024);

  const toggleSidebar = () => {
    isCollapsed.value = !isCollapsed.value;
  };

  const handleResize = () => {
    if (window.innerWidth <= 1024) {
      isCollapsed.value = true;
    }
  };

  onMounted(() => window.addEventListener("resize", handleResize));
  onUnmounted(() => window.removeEventListener("resize", handleResize));
</script>

<style scoped>
  /* VIEWPORT LOCKING */
  .portal-layout {
    display: flex;
    flex-direction: column;
    height: 100vh; /* Exactly screen height */
    overflow: hidden; /* Prevents body scroll */
    background-color: var(--bg);
    color: var(--text);
  }

  .portal-body {
    display: flex;
    flex: 1;
    position: relative;
    overflow: hidden; /* Separates sidebar scroll from content scroll */
  }

  /* CONTENT SCROLLING */
  .portal-content {
    flex: 1;
    background-color: var(--bg-alt, var(--bg));
    overflow-y: auto; /* Independent scrollbar */
    transition: all 0.25s ease;
    scroll-behavior: smooth;
  }

  .content-view-wrapper {
    padding: clamp(20px, 4vw, 40px);
    max-width: 1600px;
    margin: 0 auto;
    width: 100%;
  }

  /* AUTH LOADING UI */
  .auth-loading-state {
    height: 70vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }

  .loading-icon {
    font-size: 56px;
    color: var(--accent);
  }

  .loading-text {
    font-family: var(--mono);
    letter-spacing: 1px;
    color: var(--text);
    opacity: 0.8;
  }

  /* MOBILE OVERLAY */
  @media (max-width: 1024px) {
    .mobile-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(4px);
      z-index: 998;
    }
  }

  /* ADVANCED TRANSITIONS */
  .page-fade-enter-active,
  .page-fade-leave-active {
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
  }
  .page-fade-enter-from {
    opacity: 0;
    transform: translateY(12px);
  }
  .page-fade-leave-to {
    opacity: 0;
    transform: translateY(-12px);
  }
</style>

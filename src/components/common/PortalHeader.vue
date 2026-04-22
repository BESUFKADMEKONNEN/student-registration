<template>
  <header class="admin-header">
    <div class="header-brand">
      <div class="mobile-toggle" @click="$emit('toggle-sidebar')">
        <MenuOutlined />
      </div>
      <span class="logo-text"
        >{{ CONSTANTS.UNIVERSITY_SHORT_NAME }} Portal</span
      >
    </div>

    <div class="header-right">
      <ThemeToggle show-label />

      <a-dropdown :trigger="['click']">
        <div class="user-profile">
          <a-avatar class="user-avatar" :style="{ backgroundColor: '#1890ff' }">
            {{ userInitials }}
          </a-avatar>
          <span class="user-name">{{ authStore.studentId }}</span>
          <DownOutlined class="drop-icon" />
        </div>
        <template #overlay>
          <a-menu @click="handleMenuClick">
            <a-menu-item key="profile">My Profile</a-menu-item>
            <a-menu-divider />
            <a-menu-item key="logout" danger>Logout</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useRouter } from "vue-router";
  import { useAuthStore } from "@/stores/auth";
  import { CONSTANTS } from "@/config/constants";
  import { DownOutlined, MenuOutlined } from "@ant-design/icons-vue";
  import ThemeToggle from "@/components/common/ThemeToggle.vue";

  const authStore = useAuthStore();
  const router = useRouter();

  const userInitials = computed(() => {
    return authStore.studentId?.substring(0, 2).toUpperCase() || "ST";
  });

  const handleMenuClick = ({ key }: { key: string }) => {
    if (key === "logout") {
      authStore.logout(); // Clears JWT and session
      router.push("/auth/login");
    }
  };
</script>

<style scoped lang="less">
  .admin-header {
    display: flex;
    justify-content: space-between;
    padding: 0 24px;
    height: 64px;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 1001;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .user-profile {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    transition: background 0.3s;

    &:hover {
      background: var(--hover-bg, rgba(0, 0, 0, 0.05));
    }
  }

  .user-name {
    font-weight: 600;
    @media (max-width: 576px) {
      display: none;
    }
  }

  .mobile-toggle {
    display: none;
    font-size: 1.2rem;
    margin-right: 12px;
    @media (max-width: 768px) {
      display: block;
    }
  }
</style>

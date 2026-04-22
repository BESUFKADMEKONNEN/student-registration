<template>
  <aside :class="['portal-sidebar', { collapsed: isCollapsed }]">
    <div class="menu-container">
      <div class="sidebar-menu">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="menu-item"
          active-class="active"
        >
          <component :is="item.icon" class="menu-icon" />
          <span class="menu-label">{{ item.label }}</span>
        </router-link>
      </div>
    </div>

    <div class="sidebar-footer" @click="$emit('toggle')">
      <MenuFoldOutlined v-if="!isCollapsed" />
      <MenuUnfoldOutlined v-else />
    </div>
  </aside>
</template>

<script setup lang="ts">
  import {
    DashboardOutlined,
    UserOutlined,
    BookOutlined,
    CalendarOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
  } from "@ant-design/icons-vue";

  defineProps<{ isCollapsed: boolean }>();
  defineEmits(["toggle"]);

  const menuItems = [
    { label: "Dashboard", path: "/student/dashboard", icon: DashboardOutlined },
    { label: "Academic Record", path: "/student/records", icon: BookOutlined },
    { label: "Exam Schedule", path: "/student/exams", icon: CalendarOutlined },
    { label: "Profile", path: "/student/profile", icon: UserOutlined },
  ];
</script>

<style scoped lang="less">
  .portal-sidebar {
    width: 280px;
    background: var(--bg);
    height: 100%;
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--border);
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    flex-shrink: 0; /* Prevents sidebar from being crushed by wide content */
    z-index: 999;

    &.collapsed {
      width: 84px;
      .menu-label {
        opacity: 0;
        width: 0;
        display: inline-block;
        overflow: hidden;
      }
    }
  }

  .menu-container {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 20px 0;

    /* Custom subtle scrollbar */
    &::-webkit-scrollbar {
      width: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: var(--border);
      border-radius: 10px;
    }
  }

  .menu-item {
    display: flex;
    align-items: center;
    padding: 14px 28px;
    color: var(--text);
    text-decoration: none;
    gap: 16px;
    transition: all 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
    margin: 4px 12px;
    border-radius: 12px;
    font-weight: 500;

    .menu-icon {
      font-size: 20px;
      min-width: 20px;
    }

    &:hover {
      background: var(--accent-bg);
      color: var(--accent);
    }

    &.active {
      background: var(--accent);
      color: var(--bg); /* High contrast against active background */
      box-shadow: 0 4px 12px var(--accent-border);

      .menu-icon {
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
      }
    }
  }

  .sidebar-footer {
    padding: 24px;
    cursor: pointer;
    border-top: 1px solid var(--border);
    color: var(--text);
    text-align: center;
    font-size: 20px;
    background: var(--bg);
    transition: all 0.3s;

    &:hover {
      color: var(--accent);
      background: var(--accent-bg);
    }
  }

  /* MOBILE RESPONSIVE DRAWER */
  @media (max-width: 1024px) {
    .portal-sidebar {
      position: fixed;
      top: 64px;
      left: 0;
      height: calc(100vh - 64px);
      transform: translateX(-100%);
      box-shadow: 10px 0 30px rgba(0, 0, 0, 0.1);

      &.collapsed {
        transform: translateX(-100%);
      }

      &:not(.collapsed) {
        transform: translateX(0);
        width: 280px;
      }
    }
  }
</style>

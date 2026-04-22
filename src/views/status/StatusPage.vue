<template>
  <div class="status-container">
    <div class="status-content">
      <a-result
        :status="
          type === 'info' || type === 'warning' ? undefined : (type as any)
        "
        :title="statusConfig.title"
        :sub-title="statusConfig.subTitle"
        class="custom-result"
      >
        <template v-if="type === 'info'" #icon>
          <div class="animated-icon-wrapper">
            <SettingOutlined spin class="gear-icon" />
            <div class="pulse-ring"></div>
          </div>
        </template>

        <template v-if="type === 'warning'" #icon>
          <WarningOutlined class="warning-icon" />
        </template>

        <template #extra>
          <div class="action-buttons">
            <a-button
              type="primary"
              size="large"
              block
              @click="goHome"
              class="wide-btn"
            >
              Back to Portal
            </a-button>
            <a-button
              v-if="type === '500'"
              size="large"
              block
              @click="refreshPage"
            >
              Retry Connection
            </a-button>
          </div>
        </template>
      </a-result>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useRouter } from "vue-router";
  import { SettingOutlined, WarningOutlined } from "@ant-design/icons-vue";

  type StatusType = "404" | "403" | "500" | "info" | "warning";

  interface StatusDetail {
    title: string;
    subTitle: string;
  }

  const props = defineProps<{
    type: StatusType;
  }>();

  const router = useRouter();

  const statusConfig = computed(() => {
    const configs: Record<StatusType, StatusDetail> = {
      "404": {
        title: "404",
        subTitle:
          "The academic resource you're looking for moved or doesn't exist.",
      },
      "403": {
        title: "403",
        subTitle:
          "Strict Access: You don't have permission to view this department module.",
      },
      "500": {
        title: "500",
        subTitle:
          "Our servers are currently under heavy load. Please try again.",
      },
      info: {
        title: "Coming Soon",
        subTitle:
          "This module is being optimized for the current AASTU academic year.",
      },
      warning: {
        title: "Action Restricted",
        subTitle:
          "This feature is temporarily disabled during the registration window.",
      },
    };
    return configs[props.type];
  });

  const goHome = () => router.push("/");
  const refreshPage = () => window.location.reload();
</script>

<style scoped lang="less">
  .status-container {
    min-height: calc(100vh - 120px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: var(--bg);
    transition: all 0.3s ease;
  }

  .status-content {
    width: 100%;
    max-width: 600px;
    animation: slideUp 0.5s ease-out;
  }

  .animated-icon-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    margin-bottom: 20px;

    .gear-icon {
      font-size: clamp(60px, 15vw, 100px);
      color: var(--accent);
      z-index: 2;
    }

    .pulse-ring {
      position: absolute;
      width: 100px;
      height: 100px;
      border: 4px solid var(--accent);
      border-radius: 50%;
      animation: pulse 2s infinite;
      opacity: 0;
    }
  }

  .warning-icon {
    font-size: clamp(60px, 15vw, 100px);
    color: #faad14;
  }

  .action-buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
    width: 100%;

    @media (max-width: 576px) {
      flex-direction: column;
    }
  }

  .wide-btn {
    min-width: 160px;
  }

  :deep(.ant-result-title) {
    font-size: clamp(1.5rem, 5vw, 2.5rem) !important;
    color: var(--text-h);
  }

  :deep(.ant-result-subtitle) {
    font-size: clamp(0.9rem, 2vw, 1.1rem) !important;
    padding: 0 10%;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(0.6);
      opacity: 0.5;
    }
    100% {
      transform: scale(1.4);
      opacity: 0;
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(0.8);
      opacity: 0.5;
    }
    100% {
      transform: scale(1.5);
      opacity: 0;
    }
  }
</style>

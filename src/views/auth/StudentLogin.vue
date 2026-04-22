<template>
  <div class="login-page">
    <div class="header-actions">
      <ThemeToggle />
    </div>

    <div class="login-wrapper">
      <div class="brand-side">
        <div class="brand-overlay"></div>
        <div class="brand-content">
          <img
            :src="assets.images.logo"
            class="university-logo"
            :alt="CONSTANTS.UNIVERSITY_SHORT_NAME"
          />
          <h1 class="brand-title">{{ CONSTANTS.UNIVERSITY_SHORT_NAME }}</h1>
          <p class="brand-subtitle">{{ CONSTANTS.SYSTEM_NAME }}</p>

          <div class="brand-features">
            <div class="feature-item">
              <SafetyCertificateOutlined /> <span>Secure Academic Records</span>
            </div>
            <div class="feature-item">
              <BookOutlined />
              <span>{{ new Date().getFullYear() }} Registration Portal</span>
            </div>
          </div>
        </div>
        <div class="brand-footer">
          {{ CONSTANTS.COPYRIGHT }}
        </div>
      </div>

      <div class="form-side">
        <div class="form-container">
          <div class="mobile-logo">
            <img :src="assets.images.logo" alt="Logo" />
            <h3>{{ CONSTANTS.UNIVERSITY_SHORT_NAME }}</h3>
          </div>

          <header class="form-header">
            <h2 class="welcome-text">Student Login</h2>
            <p class="instruction-text">
              Enter your credentials to access the
              {{ CONSTANTS.APP_SHORT_NAME }} portal.
            </p>
          </header>

          <a-form layout="vertical" :model="form" @finish="handleLogin">
            <a-form-item
              label="Student ID"
              name="username"
              :rules="[
                { required: true, message: 'Please input your Student ID' },
              ]"
            >
              <a-input
                v-model:value="form.username"
                size="large"
                placeholder="U-ID / Reference No."
              >
                <template #prefix
                  ><UserOutlined style="color: rgba(0, 0, 0, 0.25)"
                /></template>
              </a-input>
            </a-form-item>

            <a-form-item
              label="Password"
              name="password"
              :rules="[
                { required: true, message: 'Please input your password' },
              ]"
            >
              <a-input-password
                v-model:value="form.password"
                size="large"
                placeholder="••••••••"
              >
                <template #prefix
                  ><LockOutlined style="color: rgba(0, 0, 0, 0.25)"
                /></template>
              </a-input-password>
            </a-form-item>

            <div class="form-options">
              <a-checkbox v-model:checked="form.remember"
                >Remember me</a-checkbox
              >
              <a class="forgot-link">Forgot Password?</a>
            </div>

            <a-button
              type="primary"
              block
              size="large"
              html-type="submit"
              :loading="loading"
              class="login-button"
            >
              Sign In
            </a-button>

            <div class="security-notice">
              <InfoCircleOutlined /> Authorized access only. Your session is
              monitored.
            </div>
          </a-form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted } from "vue";
  import { useRouter } from "vue-router";
  import {
    UserOutlined,
    LockOutlined,
    SafetyCertificateOutlined,
    BookOutlined,
    InfoCircleOutlined,
  } from "@ant-design/icons-vue";
  import { assets } from "@/config/assets";
  import { CONSTANTS } from "@/config/constants";
  import { useAuthStore } from "@/stores/auth";
  import ThemeToggle from "@/components/common/ThemeToggle.vue";

  const router = useRouter();
  const authStore = useAuthStore();
  const loading = ref(false);

  const form = reactive({
    username: "",
    password: "",
    remember: true,
  });

  onMounted(() => {
    if (authStore.isRememberMe && authStore.studentId) {
      form.username = authStore.studentId;
      form.remember = true;
    }
  });

  const handleLogin = async () => {
    loading.value = true;
    try {
      const mockStudent = {
        id: "STU-001",
        username: "besufkad",
        fullName: "Besufkad Mekonnen",
        email: "besu12mack@gmail.com",
        department: "Software Engineering",
      };
      const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";

      authStore.setAuth(mockToken, mockStudent.id, form.remember);

      localStorage.setItem("STUDENT_INFO", JSON.stringify(mockStudent));

      console.log("Authenticated successfully:", mockStudent);

      router.push("/student/dashboard");

      // authStore.setAuth(mockToken, form.username, form.remember);
      // console.log("Authenticated successfully");
      // router.push("/");
    } catch (e) {
      console.error("Login failed", e);
    } finally {
      loading.value = false;
    }
  };
</script>

<style lang="less" scoped>
  .login-page {
    height: 100vh;
    width: 100%;
    display: flex;
    background-color: var(--bg);
    overflow: hidden;
    transition: background-color 0.3s ease;
  }

  .header-actions {
    position: absolute;
    top: 24px;
    right: 24px;
    z-index: 100;
  }

  .login-wrapper {
    display: flex;
    width: 100%;
    height: 100%;
  }

  .brand-side {
    flex: 1;
    position: relative;
    background: #001529;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 5vw;
    color: white;

    @media (min-width: 1200px) {
      flex: 1.4;
      padding: 80px;
    }
    @media (max-width: 992px) {
      display: none;
    }
  }

  .brand-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(0, 33, 64, 0.95) 0%,
      rgba(0, 21, 41, 0.85) 100%
    );
  }

  .brand-content {
    position: relative;
    z-index: 2;

    .university-logo {
      width: clamp(60px, 8vw, 90px);
      margin-bottom: 24px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    }

    .brand-title {
      color: white;
      font-size: clamp(2rem, 4vw, 3.5rem);
      font-weight: 800;
      margin: 0;
      letter-spacing: -1px;
      line-height: 1.1;
    }

    .brand-subtitle {
      font-size: clamp(1rem, 1.2vw, 1.25rem);
      opacity: 0.8;
      margin: 16px 0 48px;
    }
  }

  .brand-features {
    display: flex;
    flex-direction: column;
    gap: 24px;
    .feature-item {
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 1.1rem;
      span {
        opacity: 0.9;
      }
    }
  }

  .brand-footer {
    position: absolute;
    bottom: 40px;
    left: 5vw;
    opacity: 0.5;
    font-size: 0.85rem;
  }

  // (300px - 1400px)
  .form-side {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background-color: var(--bg);

    @media (max-width: 480px) {
      padding: 16px;
      align-items: flex-start;
      padding-top: 60px;
    }
  }

  .form-container {
    width: 100%;
    max-width: 400px;
    min-width: 280px;
    animation: fadeIn 0.6s ease-out;

    .mobile-logo {
      display: none;
      flex-direction: column;
      align-items: center;
      margin-bottom: 32px;

      img {
        width: 60px;
        margin-bottom: 12px;
      }
      h3 {
        font-weight: 700;
        color: var(--text-h);
      }

      @media (max-width: 992px) {
        display: flex;
      }
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .form-header {
    margin-bottom: 32px;
    @media (max-width: 576px) {
      text-align: center;
    }

    .welcome-text {
      font-size: clamp(1.5rem, 3vw, 2.2rem);
      font-weight: 700;
      color: var(--text-h);
      margin-bottom: 8px;
    }
    .instruction-text {
      color: var(--text);
      opacity: 0.7;
      font-size: 0.95rem;
    }
  }

  .form-options {
    display: flex;
    justify-content: space-between;
    margin-bottom: 24px;
    font-size: 0.9rem;

    @media (max-width: 360px) {
      flex-direction: column;
      gap: 12px;
      align-items: flex-start;
    }
  }

  .login-button {
    height: 50px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 8px;
  }

  .security-notice {
    margin-top: 32px;
    padding: 14px;
    background: var(--accent-bg);
    border-radius: 8px;
    font-size: 0.8rem;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid var(--accent-border);
  }
</style>

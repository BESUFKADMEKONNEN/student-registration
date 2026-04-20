<template>
  <a-config-provider :theme="currentTheme">
    <a-layout class="layout min-h-screen">
      <!-- HEADER -->
      <a-layout-header class="header">
        <div class="header-content">
          <a
            href="https://www.aastu.edu.et/"
            target="_blank"
            class="logo-section"
          >
            <img :src="assets.images.logo" alt="AASTU" class="logo" />
            <span class="logo-text">AASTU</span>
          </a>

          <!-- Desktop Navigation -->
          <a-menu mode="horizontal" class="desktop-menu" :selected-keys="[]">
            <a-menu-item key="home">Home</a-menu-item>
            <a-menu-item key="about">About Us</a-menu-item>
            <a-menu-item key="academics">Academics</a-menu-item>
            <a-menu-item key="research">Research</a-menu-item>
            <a-menu-item key="student">Student</a-menu-item>
            <a-menu-item key="admission">Admission</a-menu-item>
            <a-menu-item key="offices">Offices</a-menu-item>
          </a-menu>

          <div class="header-right">
            <a-switch
              v-model:checked="isDarkMode"
              checked-children="🌙"
              un-checked-children="☀️"
            />
            <a-button
              type="primary"
              size="large"
              class="register-btn desktop-btn"
              @click="startRegistration"
            >
              Start Registration
            </a-button>

            <!-- Mobile Hamburger -->
            <a-button
              type="text"
              class="mobile-hamburger"
              @click="showMobileMenu = true"
            >
              <MenuOutlined />
            </a-button>
          </div>
        </div>
      </a-layout-header>

      <!-- HERO -->
      <a-layout-content>
        <div class="hero">
          <a-row :gutter="48" align="middle" class="hero-row">
            <a-col :xs="24" :md="13">
              <h1 class="hero-title">
                Welcome to<br />
                <span class="highlight"
                  >Addis Ababa Science and Technology University</span
                >
              </h1>
              <p class="hero-subtitle">
                Secure • Simple • Instant Student Registration
              </p>

              <a-button
                type="primary"
                size="large"
                class="hero-btn"
                @click="startRegistration"
              >
                Start Registration Now
                <ArrowRightOutlined class="ml-2" />
              </a-button>
            </a-col>

            <a-col :xs="24" :md="11" class="hero-image-col">
              <img :src="assets.images.logo" alt="AASTU" class="hero-image" />
            </a-col>
          </a-row>
        </div>
      </a-layout-content>

      <!-- FOOTER (Official AASTU Content) -->
      <a-layout-footer class="footer">
        <div class="footer-content">
          <a-row :gutter="[32, 32]">
            <!-- Quick Links -->
            <a-col :xs="24" :sm="12" :md="6">
              <h4>Quick Links</h4>
              <a href="https://www.aastu.edu.et/" target="_blank">E-Learning</a
              ><br />
              <a href="https://www.aastu.edu.et/" target="_blank">AASTU Mail</a
              ><br />
              <a href="https://www.aastu.edu.et/" target="_blank"
                >ICT HelpDesk</a
              ><br />
              <a href="https://www.aastu.edu.et/" target="_blank">Library</a
              ><br />
              <a href="https://www.aastu.edu.et/" target="_blank"
                >Staff Profile</a
              >
            </a-col>

            <!-- Vision & Mission -->
            <a-col :xs="24" :sm="12" :md="6">
              <h4>Our Vision</h4>
              <p class="vision-text">
                To be an internationally recognized Ethiopian Hub of science and
                technology with significant continental impact and strong
                national commitment.
              </p>
              <h4 class="mt-6">Our Mission</h4>
              <ul class="mission-list">
                <li>
                  Delivering world-class education in science and technology
                </li>
                <li>Conducting problem-solving applied research</li>
                <li>Knowledge and technological innovation transfer</li>
              </ul>
            </a-col>

            <!-- Core Values -->
            <a-col :xs="24" :sm="12" :md="6">
              <h4>Core Values</h4>
              <a-row :gutter="[8, 4]">
                <a-col :span="12">Professionalism</a-col>
                <a-col :span="12">Excellence</a-col>
                <a-col :span="12">Academic Freedom</a-col>
                <a-col :span="12">Integrity</a-col>
                <a-col :span="12">Commitment</a-col>
                <a-col :span="12">Collaboration</a-col>
                <a-col :span="12">Transparency</a-col>
                <a-col :span="12">Inclusiveness</a-col>
                <a-col :span="12">Innovativeness</a-col>
              </a-row>
            </a-col>

            <!-- Connect -->
            <a-col :xs="24" :sm="12" :md="6">
              <h4>Connect with us</h4>
              <div class="social-icons">
                <a
                  href="https://www.facebook.com/aastu.edu.et/"
                  target="_blank"
                  title="Facebook"
                >
                  <FacebookOutlined class="social-icon" />
                </a>
                <a
                  href="https://et.linkedin.com/school/addis-ababa-science-and-technology-university/"
                  target="_blank"
                  title="LinkedIn"
                >
                  <LinkedinOutlined class="social-icon" />
                </a>
                <a
                  href="https://www.youtube.com/channel/UCUpgXuqDCiLfgLPK_FxS-6g"
                  target="_blank"
                  title="YouTube"
                >
                  <YoutubeOutlined class="social-icon" />
                </a>
                <a href="https://t.me/pir2011" target="_blank" title="Telegram">
                  <SendOutlined class="social-icon" />
                </a>
              </div>

              <div class="mt-8">
                <a
                  href="https://www.aastu.edu.et/"
                  target="_blank"
                  class="official-link"
                >
                  Visit Official Website →
                </a>
              </div>
            </a-col>
          </a-row>

          <div class="copyright">
            © 2025 AASTU | Addis Ababa Science and Technology University<br />
            ISO 9001:2015 certified organization by ECAE CD
          </div>
        </div>
      </a-layout-footer>

      <!-- Mobile Drawer -->
      <a-drawer
        v-model:open="showMobileMenu"
        placement="right"
        :width="280"
        title="AASTU Menu"
      >
        <a-menu mode="vertical" :selected-keys="[]">
          <a-menu-item key="home">Home</a-menu-item>
          <a-menu-item key="about">About Us</a-menu-item>
          <a-menu-item key="academics">Academics</a-menu-item>
          <a-menu-item key="research">Research</a-menu-item>
          <a-menu-item key="student">Student</a-menu-item>
          <a-menu-item key="admission">Admission</a-menu-item>
          <a-menu-item key="offices">Offices</a-menu-item>
        </a-menu>
        <a-button
          type="primary"
          block
          size="large"
          class="mt-8"
          @click="startRegistration"
        >
          Start Registration
        </a-button>
      </a-drawer>
    </a-layout>
  </a-config-provider>
</template>

<script setup lang="ts">
  import { ref, computed } from "vue";
  import { theme } from "ant-design-vue";
  import { assets } from "@/config/assets";

  // Icons
  import {
    MenuOutlined,
    ArrowRightOutlined,
    FacebookOutlined,
    LinkedinOutlined,
    YoutubeOutlined,
    SendOutlined,
  } from "@ant-design/icons-vue";

  const isDarkMode = ref(false);
  const showMobileMenu = ref(false);

  const currentTheme = computed(() => ({
    algorithm: isDarkMode.value ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: { colorPrimary: "#1890ff" },
  }));

  const startRegistration = () => {
    // Replace this alert later with router.push('/register') or your form
    alert("🎉 AASTU Student Registration Started!");
  };
</script>

<style scoped>
  /* ===== All styling here (no Tailwind) ===== */
  .layout {
    background: #fff;
  }
  .dark .layout {
    background: #171717;
  }

  .header {
    background: white;
    border-bottom: 1px solid #e5e7eb;
    padding: 0 24px;
    position: sticky;
    top: 0;
    z-index: 50;
  }
  .dark .header {
    background: #171717;
    border-bottom-color: #374151;
  }

  .header-content {
    max-width: 1280px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 72px;
  }

  .logo-section {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
  }

  .logo {
    height: 48px;
  }
  .logo-text {
    font-size: 26px;
    font-weight: 700;
    color: #111827;
  }
  .dark .logo-text {
    color: white;
  }

  .desktop-menu {
    background: transparent;
    border: none;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .mobile-hamburger {
    font-size: 28px;
  }
  .desktop-btn {
    display: none;
  }
  @media (min-width: 768px) {
    .mobile-hamburger {
      display: none;
    }
    .desktop-btn {
      display: block;
    }
  }

  /* Hero */
  .hero {
    max-width: 1280px;
    margin: 0 auto;
    padding: 80px 24px 100px;
  }
  .hero-title {
    font-size: 42px;
    line-height: 1.1;
    font-weight: 700;
    margin-bottom: 20px;
  }
  @media (min-width: 768px) {
    .hero-title {
      font-size: 58px;
    }
  }

  .highlight {
    color: #1890ff;
  }

  .hero-subtitle {
    font-size: 22px;
    color: #4b5563;
    margin-bottom: 32px;
  }
  .dark .hero-subtitle {
    color: #9ca3af;
  }

  .hero-btn {
    height: 56px;
    font-size: 18px;
    padding: 0 40px;
  }

  .hero-image {
    max-width: 100%;
    border-radius: 20px;
    box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  }

  /* Footer */
  .footer {
    background: #f8f9fa;
    padding: 60px 24px 40px;
    color: #374151;
  }
  .dark .footer {
    background: #1f2937;
    color: #9ca3af;
  }

  .footer-content {
    max-width: 1280px;
    margin: 0 auto;
  }

  .footer h4 {
    font-size: 18px;
    margin-bottom: 20px;
    font-weight: 600;
  }

  .footer a {
    color: inherit;
    text-decoration: none;
    line-height: 2;
  }
  .footer a:hover {
    color: #1890ff;
  }

  .vision-text {
    font-size: 15px;
    line-height: 1.6;
  }

  .mission-list {
    padding-left: 18px;
    line-height: 1.8;
  }

  .social-icons {
    display: flex;
    gap: 20px;
    font-size: 28px;
  }
  .social-icon {
    color: inherit;
  }
  .social-icon:hover {
    color: #1890ff;
  }

  .official-link {
    color: #1890ff;
    font-weight: 500;
  }

  .copyright {
    margin-top: 60px;
    padding-top: 20px;
    border-top: 1px solid #e5e7eb;
    text-align: center;
    font-size: 14px;
  }
  .dark .copyright {
    border-top-color: #374151;
  }
</style>

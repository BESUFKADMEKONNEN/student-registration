<template>
  <div class="home-view">
    <Header />

    <section class="hero-section">
      <div class="container">
        <a-row
          :gutter="[48, 48]"
          align="middle"
          justify="center"
          class="hero-row"
        >
          <a-col :xs="24" :md="14" :lg="14" class="hero-content-col">
            <div class="hero-text-wrapper">
              <h1 class="hero-title">
                Welcome to <br />
                <span class="highlight">{{ CONSTANTS.UNIVERSITY_NAME }}</span>
              </h1>
              <p class="hero-subtitle">
                {{ CONSTANTS.APP_NAME }} — Secure • Simple • Instant
              </p>
              <div class="cta-wrapper">
                <a-button
                  type="primary"
                  size="large"
                  class="hero-cta"
                  @click="handleStart"
                >
                  Sign In to Continue
                  <template #icon><ArrowRightOutlined /></template>
                </a-button>
              </div>
            </div>
          </a-col>

          <a-col :xs="24" :md="10" :lg="10" class="hero-image-col">
            <div class="illustration-container">
              <div class="logo-glow-backdrop"></div>
              <img
                :src="assets.images.logoBgRemoved"
                class="hero-illustration"
                alt="AASTU Logo"
              />
            </div>
          </a-col>
        </a-row>
      </div>
    </section>

    <section class="stats-section">
      <div class="container">
        <a-row :gutter="[24, 24]" justify="center">
          <a-col
            v-for="item in pillars"
            :key="item.title"
            :xs="24"
            :sm="12"
            :md="8"
          >
            <div class="glass-card">
              <div class="icon-circle">
                <component :is="item.icon" class="pillar-icon" />
              </div>
              <h3 class="pillar-title">{{ item.title }}</h3>
              <p class="pillar-desc">{{ item.desc }}</p>
            </div>
          </a-col>
        </a-row>
      </div>
    </section>

    <section class="mission-section">
      <div class="container">
        <a-row :gutter="[64, 48]" align="middle">
          <a-col :xs="24" :lg="12" class="mission-text-col">
            <h2 class="section-heading">Excellence in Innovation</h2>
            <p class="section-text">
              As a premier <strong>Science & Technology</strong> hub, AASTU is
              committed to advancing research that solves continental
              challenges. Our digital transformation starts here, with you.
            </p>
            <a-divider />
            <div class="link-grid">
              <a
                :href="CONSTANTS.UNIVERSITY_OFFICIAL_SITE"
                rel="noopener noreferrer"
                target="_blank"
                class="site-link"
              >
                Official Website <ExportOutlined />
              </a>
            </div>
          </a-col>
          <a-col :xs="24" :lg="12">
            <div class="info-box">
              <div class="info-item">
                <span class="label">Location</span>
                <span class="value">Kilinto, Addis Ababa, Ethiopia</span>
              </div>
              <div class="info-item">
                <span class="label">Accreditation</span>
                <span class="value">ISO 9001:2015 Certified</span>
              </div>
            </div>
          </a-col>
        </a-row>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import {
    ArrowRightOutlined,
    RocketOutlined,
    SafetyCertificateOutlined,
    GlobalOutlined,
    ExportOutlined,
  } from "@ant-design/icons-vue";
  import { assets } from "@/config/assets";
  import { CONSTANTS } from "@/config/constants";
  import { useRouter } from "vue-router";

  const router = useRouter();
  const emit = defineEmits(["start"]);
  const handleStart = () => {
    router.push("/auth/login");
    emit("start");
  };

  const pillars = [
    {
      icon: RocketOutlined,
      title: "Technology",
      desc: "Access cutting-edge labs and digital resources.",
    },
    {
      icon: SafetyCertificateOutlined,
      title: "Quality",
      desc: "Education backed by ISO 9001:2015 standards.",
    },
    {
      icon: GlobalOutlined,
      title: "Global Impact",
      desc: "Join an alumni network spanning the globe.",
    },
  ];
</script>

<style scoped>
  .home-view {
    width: 100%;
    overflow-x: hidden;
    background-color: var(--bg);
  }

  .container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 24px;
    width: 100%;
  }

  .hero-section {
    min-height: 85vh;
    display: flex;
    align-items: center;
    padding: clamp(40px, 8vh, 100px) 0;
    position: relative;
  }

  .hero-row {
    width: 100%;
  }

  .hero-text-wrapper {
    max-width: 700px;
  }

  .hero-title {
    font-size: clamp(2.4rem, 5vw, 4.2rem);
    font-weight: 850;
    color: var(--text-h);
    line-height: 1.05;
    margin-bottom: 24px;
    letter-spacing: -0.02em;
  }

  .highlight {
    color: var(--accent);
  }

  .hero-subtitle {
    font-size: clamp(1.1rem, 2vw, 1.4rem);
    color: var(--text);
    margin-bottom: 40px;
    line-height: 1.6;
  }

  .hero-image-col {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .illustration-container {
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 20px;
  }

  .logo-glow-backdrop {
    position: absolute;
    width: 300px;
    height: 300px;
    background: var(--accent);
    filter: blur(120px);
    opacity: 0.15;
    border-radius: 50%;
    z-index: 0;
  }

  .hero-illustration {
    width: 100%;
    max-width: 480px;
    height: auto;
    object-fit: contain;
    z-index: 1;
    filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.2))
      drop-shadow(0 0 2px rgba(255, 255, 255, 0.1));
    animation: float 6s ease-in-out infinite;
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-20px);
    }
  }

  .stats-section {
    padding: 80px 0;
  }

  .glass-card {
    padding: 48px 32px;
    background: var(--bg-container);
    border: 1px solid var(--border);
    border-radius: 24px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  .glass-card:hover {
    transform: translateY(-10px);
    border-color: var(--accent);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }

  .icon-circle {
    width: 64px;
    height: 64px;
    background: var(--accent-bg);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  }

  .pillar-icon {
    font-size: 30px;
    color: var(--accent);
  }

  .pillar-title {
    color: var(--text-h);
    font-size: 1.5rem;
    font-weight: 750;
    margin-bottom: 12px;
  }

  .mission-section {
    padding: clamp(80px, 12vh, 120px) 0;
    background: var(--accent-bg);
    border-top: 1px solid var(--border);
  }

  .section-heading {
    font-size: clamp(1.8rem, 3.5vw, 2.6rem);
    font-weight: 800;
    color: var(--text-h);
    margin-bottom: 24px;
  }

  .info-box {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 32px;
    padding: clamp(30px, 5vw, 50px);
    box-shadow: var(--shadow);
  }

  .meta-item:not(:last-child) {
    margin-bottom: 24px;
  }

  .label {
    display: block;
    font-size: 0.8rem;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 800;
    letter-spacing: 1.5px;
    margin-bottom: 4px;
  }

  .value {
    font-size: 1.3rem;
    color: var(--text-h);
    font-weight: 600;
  }

  @media (max-width: 1024px) {
    .hero-illustration {
      max-width: 380px;
    }
  }

  @media (max-width: 767px) {
    .hero-content-col {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .cta-wrapper {
      justify-content: center;
    }

    .hero-image-col {
      order: 2;
      margin-top: 40px;
    }

    .logo-glow-backdrop {
      width: 220px;
      height: 220px;
    }

    .section-heading {
      text-align: center;
    }
  }
</style>

<template>
  <div class="home-view">
    <section class="hero-section">
      <div class="container">
        <a-row :gutter="[48, 48]" align="middle">
          <a-col :xs="24" :md="14">
            <!-- <div class="version-badge">v{{ CONSTANTS.VERSION }}</div> -->
            <h1 class="hero-title">
              Welcome to <br />
              <span class="highlight">{{ CONSTANTS.UNIVERSITY_NAME }}</span>
            </h1>
            <p class="hero-subtitle">
              {{ CONSTANTS.APP_NAME }} — Secure • Simple • Instant
            </p>
            <a-button
              type="primary"
              size="large"
              class="hero-cta"
              @click="handleStart"
            >
              Start Registration Now
              <template #icon><ArrowRightOutlined /></template>
            </a-button>
          </a-col>
          <a-col :xs="0" :md="10" class="flex-center">
            <img
              :src="assets.images.logo"
              class="hero-illustration"
              alt="AASTU Logo"
            />
          </a-col>
        </a-row>
      </div>
    </section>

    <section class="stats-section">
      <div class="container">
        <a-row :gutter="[24, 24]">
          <a-col :xs="24" :md="8" v-for="item in pillars" :key="item.title">
            <div class="glass-card">
              <component :is="item.icon" class="pillar-icon" />
              <h3 class="pillar-title">{{ item.title }}</h3>
              <p class="pillar-desc">{{ item.desc }}</p>
            </div>
          </a-col>
        </a-row>
      </div>
    </section>

    <section class="mission-section">
      <div class="container">
        <a-row :gutter="[64, 64]" align="middle">
          <a-col :xs="24" :lg="12">
            <h2 class="section-heading">Excellence in Innovation</h2>
            <p class="section-text">
              As a premier <strong>Science & Technology</strong> hub, AASTU is
              committed to advancing research that solves continental
              challenges. Our digital transformation starts here, with you.
            </p>
            <a-divider />
            <div class="link-grid">
              <a
                href="https://www.aastu.edu.et/"
                target="_blank"
                class="site-link"
                >Official Website <ExportOutlined
              /></a>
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
    router.push("/orientation");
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
    background-color: var(--bg);
    transition: background 0.3s ease;
  }

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
    box-sizing: border-box;
    box-sizing: border-box;
  }

  /* =========================
   HERO FIX FOR LARGE SCREENS
========================= */

  .hero-section {
    min-height: 80vh;
    display: flex;
    align-items: center;
  }

  .hero-section .container {
    width: 100%;
  }

  /* Prevent grid collapse */
  .hero-section :deep(.ant-row) {
    width: 100%;
  }

  /* Image container fix */
  .hero-image-col {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  /* VERY IMPORTANT: image scaling */
  .hero-illustration {
    max-width: 100%;
    height: auto;
    max-height: 420px;
    object-fit: contain;
    display: block;
  }

  /* Prevent weird overflow on large screens */
  .home-view {
    width: 100%;
    overflow-x: hidden;
  }

  /* Make sure row doesn't collapse on ultrawide screens */
  .hero-section :deep(.ant-col) {
    min-width: 0;
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    color: var(--text-h);
    line-height: 1.1;
  }

  .highlight {
    color: var(--accent);
  }

  .hero-subtitle {
    font-size: 1.25rem;
    color: var(--text);
    margin: 20px 0 40px;
  }

  /* PILLARS - UX FIX */
  .glass-card {
    padding: 32px;
    background: var(--bg-container); /* AntD variable or your custom one */
    border: 1px solid var(--border);
    border-radius: 12px;
    height: 100%;
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  .glass-card:hover {
    transform: translateY(-5px);
    border-color: var(--accent);
  }

  .pillar-icon {
    font-size: 32px;
    color: var(--accent);
    margin-bottom: 20px;
  }

  .pillar-title {
    color: var(--text-h);
    font-size: 1.25rem;
    font-weight: 700;
  }

  .pillar-desc {
    color: var(--text);
    margin: 0;
  }

  /* MISSION SECTION */
  .mission-section {
    margin-top: 40px;
    padding: 100px 0;
    background: var(--accent-bg); /* Very subtle tint for section depth */
  }

  .section-heading {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-h);
  }

  .section-text {
    font-size: 1.1rem;
    line-height: 1.8;
    color: var(--text);
  }

  .info-box {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 40px;
  }

  .info-item {
    display: flex;
    flex-direction: column;
    margin-bottom: 24px;
  }

  .info-item:last-child {
    margin-bottom: 0;
  }

  .label {
    font-size: 0.8rem;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 700;
    letter-spacing: 1px;
  }

  .value {
    font-size: 1.2rem;
    color: var(--text-h);
    font-weight: 500;
  }

  .site-link {
    color: var(--accent);
    font-weight: 600;
    margin-right: 24px;
    text-decoration: none;
  }

  .site-link:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    .hero-section {
      text-align: center;
      padding: 60px 0;
    }
    .section-heading {
      text-align: center;
    }
  }
</style>

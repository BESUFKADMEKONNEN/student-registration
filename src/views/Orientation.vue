<template>
  <div class="orientation-container">
    <div class="focus-card">
      <header class="orientation-header">
        <div class="brand-line"></div>
        <h1 class="page-title">{{ content.header.title }}</h1>
        <p class="page-subtitle">{{ content.header.subtitle }}</p>
      </header>

      <a-divider class="themed-divider" />

      <a-alert
        :message="content.alerts.liability.title"
        :description="content.alerts.liability.desc"
        type="error"
        show-icon
        class="critical-alert"
      />

      <div class="guidance-grid">
        <div
          v-for="section in content.guidelines"
          :key="section.id"
          class="guidance-block"
        >
          <div class="block-header">
            <component
              :is="iconMap[section.icon as keyof typeof iconMap]"
              class="icon"
            />
            <div class="header-titles">
              <h3 class="block-title">{{ section.title }}</h3>
              <span class="block-tagline">{{ section.description }}</span>
            </div>
          </div>

          <ul v-if="section.list" class="doc-list">
            <li v-for="item in section.list" :key="item">
              <div class="list-bullet"></div>
              <span class="list-text">{{ item }}</span>
            </li>
          </ul>

          <p v-else class="block-text">{{ section.content }}</p>
        </div>
      </div>

      <a-divider class="themed-divider" />

      <div class="consent-area">
        <div class="consent-text-scroll">
          <p>
            I understand that the University serves as the official custodian of
            records assigned by the National Educational Placement Bureau. By
            proceeding, I accept that the University assumes no liability for
            data entry errors or technical disruptions occurring on the
            applicant's terminal. I acknowledge that any falsification of
            documents discovered during the registrar's verification window will
            lead to the immediate revocation of my institutional placement.
          </p>
        </div>

        <a-checkbox v-model:checked="hasAgreed" class="footer-checkbox">
          {{ content.footer.consentLabel }}
        </a-checkbox>

        <div class="action-buttons">
          <a-button size="large" class="btn-cancel" @click="goBack">
            {{ content.footer.cancelBtn }}
          </a-button>
          <a-button
            type="primary"
            size="large"
            :disabled="!hasAgreed"
            class="btn-proceed"
            @click="proceedToRegistration"
          >
            {{ content.footer.proceedBtn }} <ArrowRightOutlined />
          </a-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from "vue";
  import { useRouter } from "vue-router";
  import {
    FileProtectOutlined,
    SolutionOutlined,
    SafetyCertificateOutlined,
    CloudServerOutlined,
    ArrowRightOutlined,
    GlobalOutlined,
    AuditOutlined,
  } from "@ant-design/icons-vue";

  const router = useRouter();
  const hasAgreed = ref(false);

  const iconMap = {
    FileProtectOutlined,
    SolutionOutlined,
    SafetyCertificateOutlined,
    CloudServerOutlined,
    GlobalOutlined,
    AuditOutlined,
  };

  const content = {
    header: {
      title: "University Admission Orientation",
      subtitle: "Official Student Registration Portal — Academic Year 2026/27",
    },
    alerts: {
      liability: {
        title: "Data Accuracy & Indemnity Notice",
        desc: "Final placement is contingent upon the verification of your government-assigned credentials. The University is not responsible for data inconsistencies or local technical failures. All submissions are final and cannot be modified once submitted.",
      },
    },
    guidelines: [
      {
        id: "academic-integrity",
        title: "Academic Integrity",
        icon: "SafetyCertificateOutlined",
        description: "Code of Conduct",
        content:
          "All assigned students must uphold the highest standards of academic honesty. Misrepresentation of identity or academic history is a violation of institutional statutes and may lead to legal action.",
      },
      {
        id: "doc-spec",
        title: "Required Credentials",
        icon: "FileProtectOutlined",
        description: "Document Checklist",
        list: [
          "Official Digital Identification (3x4 Photograph)",
          "National Examination Result Certificate",
          "Official Grade 9-12 Transcripts",
          "National ID / Passport Color Scan",
        ],
      },
      {
        id: "system-resilience",
        title: "Digital Compliance",
        icon: "CloudServerOutlined",
        description: "Technical Responsibility",
        content:
          "Applicants are responsible for terminal stability. No remediation is provided for session timeouts or browser crashes. Ensure your digital files are ready before beginning.",
      },
      {
        id: "verification",
        title: "Verification Process",
        icon: "SolutionOutlined",
        description: "Record Validation",
        content:
          "The Office of the Registrar will audit all submissions against national databases. Admission remains provisional until credentials have been fully cleared.",
      },
    ],
    footer: {
      consentLabel:
        "I certify that I am the assigned student and accept full responsibility for this record.",
      cancelBtn: "Cancel",
      proceedBtn: "Begin Registration",
    },
  };

  const goBack = () => router.back();
  const proceedToRegistration = () => router.push("/program-selection");
</script>

<style scoped>
  .orientation-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: clamp(2rem, 5vw, 5rem) 2rem;
    background-color: var(--bg);
  }

  .focus-card {
    width: 100%;
    max-width: 1400px;
    background-color: var(--bg-container);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: clamp(2rem, 5vw, 4rem);
    position: relative;
    box-shadow: 0 10px 40px var(--shadow);
  }

  .brand-line {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 6px;
    background: var(--accent);
  }

  .orientation-header {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .page-title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 850;
    color: var(--text-h);
    line-height: 1.2;
    margin-bottom: 0.5rem;
    display: block;
  }

  .page-subtitle {
    font-size: 1.1rem;
    color: var(--text);
    opacity: 0.7;
    margin-top: 0.5rem;
    line-height: 1.5;
    display: block;
  }

  .guidance-grid {
    display: grid;
    text-align: left;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr));
    column-gap: 5rem;
    row-gap: 3rem;
    margin: 3rem 0;
  }

  .block-header {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    margin-bottom: 1.5rem;
  }

  .icon {
    font-size: 28px;
    color: var(--accent);
    flex-shrink: 0;
  }

  .block-title {
    font-size: 1.4rem;
    font-weight: 750;
    color: var(--text-h);
    margin: 0;
  }

  .block-tagline {
    font-size: 0.75rem;
    color: var(--accent);
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.2px;
  }

  .doc-list {
    list-style: none;
    padding: 0;
  }

  .doc-list li {
    color: var(--text);
    padding: 8px 0;
    display: flex;
    align-items: flex-start;
    gap: 14px;
    font-size: 1.1rem;
  }

  .list-bullet {
    width: 7px;
    height: 7px;
    background: var(--accent);
    border-radius: 50%;
    margin-top: 10px;
    flex-shrink: 0;
  }

  .block-text {
    color: var(--text);
    line-height: 1.8;
    font-size: 1.1rem;
    opacity: 0.85;
  }

  .critical-alert {
    margin: 2.5rem 0;
    padding: 1.5rem;
    border-radius: 8px;
    background-color: var(--error-light) !important;
    border: 1px solid var(--error-medium);
  }

  .consent-area {
    margin-top: 3rem;
    padding: 2.5rem;
    background-color: var(--bg-layout);
    border: 1px solid var(--border);
    border-radius: 12px;
  }

  .consent-text-scroll {
    font-size: 1.05rem;
    color: var(--text);
    margin-bottom: 2rem;
    line-height: 1.7;
    border-left: 4px solid var(--accent);
    padding-left: 24px;
  }

  .footer-checkbox {
    color: var(--text-h);
    font-weight: 600;
    font-size: 1.1rem;
    display: flex !important;
    align-items: flex-start !important;
    gap: 12px;
    line-height: 1.5 !important;
    margin-top: 24px;
  }

  :deep(.ant-checkbox) {
    align-self: flex-start;
    top: 0 !important;
    margin-top: 4px;
  }

  :deep(.ant-checkbox + span) {
    padding-inline-start: 0 !important;
    padding-top: 0 !important;
    display: block;
    line-height: 1.5;
  }

  :deep(.ant-checkbox-wrapper) {
    display: flex;
    align-items: flex-start;
  }
  .action-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 1.5rem;
    margin-top: 3rem;
  }

  .btn-proceed {
    height: 54px !important;
    padding: 0 40px !important;
    font-weight: 700 !important;
    border-radius: 10px !important;
    font-size: 1rem !important;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    background-color: var(--accent) !important;
    border: none !important;
    color: #ffffff !important;
  }

  .btn-proceed:hover:not(:disabled) {
    transform: translateY(-2px);
    filter: brightness(1.1);
    box-shadow: 0 8px 24px rgba(var(--accent-rgb, 24, 144, 255), 0.3);
  }

  .btn-proceed:disabled {
    background-color: var(--border) !important;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .btn-cancel {
    height: 54px !important;
    padding: 0 32px !important;
    border-radius: 10px !important;
    border: 1px solid var(--border) !important;
    background: transparent !important;
    color: var(--text-h) !important;
  }

  .btn-cancel:hover {
    background: var(--bg-layout) !important;
    border-color: var(--error-medium) !important;
    color: var(--error-dark) !important;
  }

  @media (max-width: 1024px) {
    .guidance-grid {
      column-gap: 2rem;
    }
  }

  @media (max-width: 768px) {
    .orientation-container {
      padding: 1rem;
    }
    .focus-card {
      padding: 1.5rem;
    }
    .action-buttons {
      flex-direction: column-reverse;
    }
    .action-buttons button {
      width: 100% !important;
    }
  }
</style>

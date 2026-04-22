<template>
  <div class="orientation-container">
    <div class="focus-card">
      <header class="orientation-header">
        <div class="brand-line"></div>
        <h1 class="page-title">{{ content.header.title }}</h1>
        <p class="page-subtitle">{{ content.header.subtitle }}</p>
      </header>

      <a-divider />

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
            <div>
              <h3 class="block-title">{{ section.title }}</h3>
              <span class="block-tagline">{{ section.description }}</span>
            </div>
          </div>

          <ul v-if="section.list" class="doc-list">
            <li v-for="item in section.list" :key="item">
              <div class="list-bullet"></div>
              {{ item }}
            </li>
          </ul>

          <p v-else class="block-text">{{ section.content }}</p>
        </div>
      </div>

      <a-divider />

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

        <a-checkbox v-model:checked="hasAgreed" class="enterprise-checkbox">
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

  // Fixed TS indexing error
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
          "Any supplemental documents specifically requested by the Office of the Registrar or the respective Academic Department",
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
        id: "placement-governance",
        title: "Placement Governance",
        icon: "AuditOutlined",
        description: "Official Assignment",
        content:
          "Registration is based on official government placement. All records are subject to thorough registrar auditing to ensure compliance with the National Education Bureau standards.",
      },
      {
        id: "data-privacy",
        title: "Information Security",
        icon: "GlobalOutlined",
        description: "PII Governance",
        content:
          "Your data is encrypted and managed within the University infrastructure. Access is restricted to authorized registrar personnel for the purpose of academic record creation.",
      },
      {
        id: "verification",
        title: "Verification Process",
        icon: "SolutionOutlined",
        description: "Record Validation",
        content:
          "The Office of the Registrar will audit all submissions against national databases. Admission remains provisional until all physical and digital credentials have been fully cleared.",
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
  const proceedToRegistration = () => router.push("/registration-form");
</script>

<style scoped>
  .orientation-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: clamp(20px, 5vw, 80px) 24px;
    background-color: var(--bg);
    transition: background 0.3s ease;
  }

  .focus-card {
    width: 100%;
    max-width: 1100px;
    background-color: var(--bg-container);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: clamp(24px, 5vw, 60px);
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 20px var(--shadow);
  }

  .brand-line {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--accent);
  }

  .page-title {
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    font-weight: 800;
    color: var(--text-h);
    line-height: 1.1;
  }

  .page-subtitle {
    font-size: 1rem;
    color: var(--text);
    opacity: 0.6;
    margin-top: 8px;
  }

  .critical-alert {
    margin-bottom: 40px;
    border-radius: 4px;

    /* Apply the variables based on current theme */
    background-color: var(--error-light) !important;
    border: 1px solid var(--error-medium);
  }

  /* Force the alert's internal message to respect theme text colors */
  :deep(.ant-alert-message) {
    color: var(--error-dark) !important;
    font-weight: 700;
  }

  :deep(.ant-alert-description) {
    color: var(--text-h);
    opacity: 0.9;
  }

  .guidance-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 40px;
    margin-bottom: 40px;
  }

  .block-header {
    display: flex;
    gap: 12px;
    margin-bottom: 12px;
  }

  .icon {
    font-size: 20px;
    color: var(--accent);
    flex-shrink: 0;
  }

  .block-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-h);
    margin: 0;
  }

  .block-tagline {
    font-size: 0.7rem;
    color: var(--accent);
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .doc-list {
    list-style: none;
    padding: 0;
  }

  .doc-list li {
    color: var(--text);
    text-align: left;
    padding: 6px 0;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 0.95rem;
  }

  .list-bullet {
    width: 5px;
    height: 5px;
    background: var(--accent);
    border-radius: 50%;
    margin-top: 7px;
    flex-shrink: 0;
  }

  .block-text {
    color: var(--text);
    line-height: 1.7;
    font-size: 0.95rem;
    opacity: 0.8;
  }

  .consent-area {
    margin-top: 40px;
    padding: clamp(20px, 4vw, 40px);
    background-color: var(--bg-layout);
    border: 1px solid var(--border);
    border-radius: 4px;
  }

  .consent-text-scroll {
    font-size: 0.85rem;
    color: var(--text);
    opacity: 0.7;
    margin-bottom: 24px;
    line-height: 1.6;
    border-left: 3px solid var(--accent);
    padding-left: 16px;
  }

  .enterprise-checkbox {
    color: var(--text-h);
    font-weight: 600;
  }

  .action-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    margin-top: 32px;
  }

  .btn-proceed {
    font-weight: 700;
    height: 50px;
    padding: 0 40px;
    background-color: var(--accent-bg);
    border-radius: 10px;
    color: var(--text-h);
  }

  .btn-cancel {
    height: 50px;
    color: var(--text-h);
    background-color: var(--error-medium);
    border-radius: 10px;
  }

  @media (max-width: 640px) {
    .action-buttons {
      flex-direction: column-reverse;
    }
    .action-buttons button {
      width: 100%;
    }
    .focus-card {
      padding: 24px;
      border: none;
    }
  }
</style>

<script setup lang="ts">
  import SearchSelect from "@/components/dict/SearchSelect.vue";
  import { ref, computed } from "vue";
  import { useRouter } from "vue-router";

  const router = useRouter();

  // Step control
  const currentStep = ref(0);

  // Form state
  const form = ref({
    programType: null as string | null,
    sponsorship: null as string | null,
  });

  // Validation
  const isValid = computed(() => {
    return !!form.value.programType && !!form.value.sponsorship;
  });

  // Next step
  const nextStep = () => {
    if (!isValid.value) return;

    // Save temporarily (later replace with Pinia)
    localStorage.setItem("registration_init", JSON.stringify(form.value));

    router.push("/registration/orientation");
  };
</script>

<template>
  <div class="program-selection">
    <!-- Stepper -->
    <div class="stepper-wrapper">
      <a-steps :current="currentStep" responsive>
        <a-step title="Program" />
        <a-step title="Orientation" />
        <a-step title="Registration" />
      </a-steps>
    </div>

    <!-- Card Container -->
    <div class="card">
      <h2 class="title">Select Your Program</h2>
      <p class="subtitle">
        Choose your study level and sponsorship type to continue
      </p>

      <!-- Form -->
      <div class="form-grid">
        <!-- Program Type -->
        <div class="field">
          <label>Program Level</label>
          <SearchSelect
            v-model="form.programType"
            dict="program_type"
            placeholder="BSc, MSc, PhD"
          />
        </div>

        <!-- Sponsorship -->
        <div class="field">
          <label>Sponsorship</label>
          <SearchSelect
            v-model="form.sponsorship"
            dict="sponsorship_type"
            placeholder="Government / Self"
          />
        </div>
      </div>

      <!-- Actions -->
      <div class="actions">
        <a-button
          type="primary"
          size="large"
          :disabled="!isValid"
          @click="nextStep"
          class="next-btn"
        >
          Continue
        </a-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
  /* =========================
   ROOT LAYOUT
========================= */
  .program-selection {
    width: 100%;
    padding: 24px 16px;
    box-sizing: border-box;
  }

  /* =========================
   STEPPER
========================= */
  .stepper-wrapper {
    max-width: 900px;
    margin: 0 auto 32px;
    padding: 0 8px;
  }

  /* =========================
   CARD CONTAINER
========================= */
  .card {
    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    background: var(--bg-container);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 40px;
    box-sizing: border-box;
    transition: all 0.25s ease;
  }

  /* =========================
   TYPOGRAPHY
========================= */
  .title {
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    font-weight: 700;
    color: var(--text-h);
    margin-bottom: 8px;
  }

  .subtitle {
    color: var(--text);
    margin-bottom: 32px;
    font-size: 0.95rem;
  }

  /* =========================
   FORM GRID
========================= */
  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  /* =========================
   FIELD
========================= */
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field label {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--text-h);
  }

  /* =========================
   ACTIONS
========================= */
  .actions {
    margin-top: 40px;
    display: flex;
    justify-content: flex-end;
  }

  .next-btn {
    min-width: 140px;
    font-weight: 600;
  }

  /* =========================
   RESPONSIVE
========================= */

  /* Tablets */
  @media (max-width: 1024px) {
    .card {
      padding: 32px;
    }
  }

  /* Mobile */
  @media (max-width: 768px) {
    .form-grid {
      grid-template-columns: 1fr;
    }

    .actions {
      justify-content: center;
    }

    .next-btn {
      width: 100%;
    }
  }

  /* Small devices */
  @media (max-width: 480px) {
    .program-selection {
      padding: 16px 12px;
    }

    .card {
      padding: 24px 16px;
      border-radius: 12px;
    }

    .subtitle {
      font-size: 0.85rem;
    }
  }

  /* Ultra small (300px range) */
  @media (max-width: 360px) {
    .title {
      font-size: 1.3rem;
    }

    .card {
      padding: 20px 12px;
    }
  }

  /* Large screens (1400px+) */
  @media (min-width: 1400px) {
    .card {
      max-width: 1000px;
    }

    .stepper-wrapper {
      max-width: 1000px;
    }
  }
</style>

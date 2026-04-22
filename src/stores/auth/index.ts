import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAuthStore = defineStore(
  "auth",
  () => {
    const token = ref<string | null>(null);
    const studentId = ref<string | null>(null);
    const isRememberMe = ref(false);

    const isAuthenticated = computed(() => !!token.value);

    function setAuth(newToken: string, id: string, remember: boolean) {
      token.value = newToken;
      studentId.value = id;
      isRememberMe.value = remember;
    }

    function logout() {
      token.value = null;
      if (!isRememberMe.value) {
        studentId.value = null;
      }
    }

    return {
      token,
      studentId,
      isRememberMe,
      isAuthenticated,
      setAuth,
      logout,
    };
  },
  {
    persist: true,
  },
);

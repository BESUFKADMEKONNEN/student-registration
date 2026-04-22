// stores/student/useStudentStore.ts
import { defineStore } from "pinia";
import { studentLogin, getStudentInfo } from "@/api/auth/studentAuth";
import { setAuthCache, getAuthCache } from "@/utils/storeUtil/authCache";

const TOKEN_KEY = "STUDENT_TOKEN";
const USER_KEY = "STUDENT_INFO";

export const useStudentStore = defineStore("student", {
  state: () => ({
    token: getAuthCache(TOKEN_KEY) || "",
    user: getAuthCache(USER_KEY) || null,
  }),

  actions: {
    setToken(token: string) {
      this.token = token;
      setAuthCache(TOKEN_KEY, token);
    },

    setUser(user: any) {
      this.user = user;
      setAuthCache(USER_KEY, user);
    },

    async login(payload: { username: string; password: string }) {
      const res = await studentLogin(payload);

      this.setToken(res.data.token);

      const me = await getStudentInfo();
      this.setUser(me.data);

      return me.data;
    },

    logout() {
      this.token = "";
      this.user = null;
      localStorage.clear();
    },
  },
});

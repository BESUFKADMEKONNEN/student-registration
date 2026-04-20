import { createRouter, createWebHistory } from "vue-router";
import StudentRegistration from "@/views/StudentRegistration.vue";

const routes = [
  {
    path: "/",
    name: "StudentRegistration",
    component: StudentRegistration,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

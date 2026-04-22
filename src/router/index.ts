import { createRouter, createWebHistory } from "vue-router";

import StudentRegistration from "@/views/StudentRegistration.vue";
import Orientation from "@/views/Orientation.vue";

const routes = [
  {
    path: "/",
    name: "StudentRegistration",
    component: StudentRegistration,
  },
  {
    path: "/orientation",
    name: "Orientation",
    component: Orientation,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

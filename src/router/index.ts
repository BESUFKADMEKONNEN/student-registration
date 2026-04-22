import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/Home.vue"),
    meta: { guestOnly: false },
  },

  {
    path: "/auth/login",
    name: "Login",
    component: () => import("@/views/auth/StudentLogin.vue"),
    meta: { guestOnly: true },
  },

  {
    path: "/student",
    component: () => import("@/views/student/MainLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        redirect: { name: "StudentDashboard" },
      },
      {
        path: "dashboard",
        name: "StudentDashboard",
        component: () => import("@/views/student/Dashboard.vue"),
      },
      {
        path: "profile",
        name: "StudentProfile",
        component: () => import("@/views/student/Profile.vue"),
      },
      // FEATURE UNDER DEVELOPMENT EXAMPLE
      {
        path: "grades",
        name: "ComingSoon",
        component: () => import("@/views/status/StatusPage.vue"),
        props: { type: "info" }, // This triggers your gear animation
      },
    ],
  },

  // catch-all for unknown URLs
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/status/StatusPage.vue"),
    props: { type: "404" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();
  const token = authStore.token;

  if (to.meta.guestOnly && token) {
    return next({ name: "StudentDashboard" });
  }

  if (to.meta.requiresAuth && !token) {
    // If they aren't logged in, they go to login
    return next({ name: "Login" });
  }

  next();
});

export default router;

// import { createRouter, createWebHistory } from "vue-router";
// import Dashboard from "@/views/dashboard/Dashboard.vue";
// import Orientation from "@/views/Orientation.vue";
// import ProgramSelection from "@/views/ProgramSelection.vue";
// import StudentLogin from "@/views/auth/StudentLogin.vue";

// const routes = [
//   {
//     path: "/",
//     name: "Dashboard",
//     component: Dashboard,
//   },
//   {
//     path: "/auth/login",
//     name: "Login",
//     component: StudentLogin,
//   },
//   {
//     path: "/orientation",
//     name: "Orientation",
//     component: Orientation,
//   },
//   {
//     path: "/program-selection",
//     name: "ProgramSelection",
//     component: ProgramSelection,
//   },
// ];

// const router = createRouter({
//   history: createWebHistory(),
//   routes,
// });

// export default router;

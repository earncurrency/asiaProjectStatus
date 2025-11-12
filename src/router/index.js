import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 };
    },
    routes: [
        {
            path: "/login",
            name: "login",
            component: () => import("../views/login.vue"),
        },
        {
            path: "/",
            name: "home",
            component: () => import("../views/home.vue"),
        },
        {
            path: "/isueSubmit",
            name: "isueSubmit",
            component: () => import("../views/isueSubmit.vue"),
        },
        {
            path: "/history",
            name: "history",
            component: () => import("../views/history.vue"),
        },
    ],
});

// ตรวจสิทธิ์ก่อนเข้าแต่ละหน้า
router.beforeEach((to, from, next) => {
    const storedHash = localStorage.getItem("asiaProjectStatusHash");

    // หน้าที่ไม่ต้อง login
    if (to.name === "login" || to.name === "home") {
        return next();
    }

    if (!storedHash) {
        return next("/login");
    }

    next();
});

export default router;

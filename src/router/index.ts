import { createMemoryHistory, createRouter } from "vue-router";

const routes = [
  { path: "", redirect: "/home" },
  { path: "/home", component: () => import("../views/Home/Home.vue") },
  { path: "/bookmark", component: () => import("../views/Bookmark/Bookmark.vue") },
  { path: "/playList/:id", component: () => import("../views/PlayList/PlayList.vue") },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;

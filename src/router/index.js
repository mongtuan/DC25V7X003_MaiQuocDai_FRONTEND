import { createRouter, createWebHistory } from "vue-router";
import ContactBook from "@/views/ContactBook.vue";
const router = createRouter({ history: createWebHistory(), routes: [
  { path: "/", name: "contactbook", component: ContactBook },
  { path: "/contacts/new", name: "contact.add", component: () => import("@/views/ContactEdit.vue"), props: { mode: "create" } },
  { path: "/contacts/:id", name: "contact.edit", component: () => import("@/views/ContactEdit.vue"), props: true },
  { path: "/:pathMatch(.*)*", name: "notfound", component: () => import("@/views/NotFound.vue") },
] });
export default router;

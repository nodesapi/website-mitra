import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Packages from '../views/Packages.vue';
import PackageDetail from '../views/PackageDetail.vue';
import Contact from '../views/Contact.vue';
import Blog from '../views/Blog.vue';
import BlogDetail from '../views/BlogDetail.vue';
import Gallery from '../views/Gallery.vue';
import NotFound from '../views/NotFound.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/paket',
    name: 'Packages',
    component: Packages,
  },
  {
    path: '/paket/:slug',
    name: 'PackageDetail',
    component: PackageDetail,
  },
  {
    path: '/galeri',
    name: 'Gallery',
    component: Gallery,
  },
  {
    path: '/blog',
    name: 'Blog',
    component: Blog,
  },
  {
    path: '/blog/:slug',
    name: 'BlogDetail',
    component: BlogDetail,
  },
  {
    path: '/kontak',
    name: 'Contact',
    component: Contact,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;

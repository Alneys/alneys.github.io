import { createRouter, createWebHistory } from 'vue-router';

import NProgress from 'nprogress';

import LayoutIndex from '@/views/layout/LayoutIndex.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'LayoutIndex',
      component: LayoutIndex,
      children: [
        {
          path: '',
          name: 'home',
          alias: 'home',
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: '/gakuen-imas/rank-calc',
          name: 'gakuen-imas-rank-calc',
          component: () => import('@/views/gakuen/GakuenRankCalc.vue'),
        },
        {
          path: '/cgss',
          children: [
            {
              path: 'unit-viewer',
              name: 'cgss-unit-viewer',
              component: () => import('@/views/cgss/CgssUnitViewer.vue'),
            },
          ],
        },
        {
          path: '/mltd',
          children: [
            {
              path: 'anniversary-calc',
              name: 'mltd-anniversary-calc',
              component: () => import('@/views/mltd/MltdAnniversaryCalc.vue'),
            },
            {
              path: 'event-parking',
              name: 'mltd-event-parking',
              component: () => import('@/views/mltd/MltdEventParking.vue'),
            },
          ],
        },
        {
          path: '/endfield',
          children: [
            {
              path: 'gasha',
              redirect: '/endfield/gacha',
            },
            {
              path: 'gacha',
              name: 'endfield-gacha',
              component: () => import('@/views/endfield/EndfieldGachaChart.vue'),
            },
            {
              path: 'trial-of-swordmancy',
              name: 'endfield-trial-of-swordmancy',
              component: () => import('@/views/endfield/EndfieldTrialOfSwordmancy.vue'),
            },
          ],
        },
        {
          path: '/tools',
          children: [
            {
              path: '',
              name: 'tools',
              component: () => import('@/views/tools/ToolsIndex.vue'),
            },
            {
              path: 'password-generator',
              name: 'tools-password-generator',
              component: () => import('@/views/tools/PasswordGenerator.vue'),
            },
            {
              path: 'uuid-generator',
              name: 'tools-uuid-generator',
              component: () => import('@/views/tools/UuidGenerator.vue'),
            },
            {
              path: 'hash-calculator',
              name: 'tools-hash-calculator',
              component: () => import('@/views/tools/HashCalculator.vue'),
            },
            {
              path: 'hmac-calculator',
              name: 'tools-hmac-calculator',
              component: () => import('@/views/tools/HmacCalculator.vue'),
            },
            {
              path: 'key-generator',
              name: 'tools-key-generator',
              component: () => import('@/views/tools/KeyGenerator.vue'),
            },
          ],
        },
        {
          path: '/dsh-plugins',
          name: 'dsh-plugins',
          component: () => import('@/views/dsh-plugins/DshPluginsIndex.vue'),
        },
        {
          path: '/about',
          name: 'about',
          component: () => import('@/views/about/AboutView.vue'),
        },
        {
          path: '/404',
          name: 'NotFound',
          component: () => import('@/views/NotFoundView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)',
      redirect: '/404',
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
  ],
});

router.beforeEach(() => {
  // Clear error class from previous failed navigation
  document.getElementById('nprogress')?.classList.remove('is-error');
  NProgress.start();
  // Move progress bar into header so it sits at the bottom of the header
  const el = document.getElementById('nprogress');
  const header = document.getElementById('layout-header');
  if (el && header && el.parentElement !== header) {
    header.appendChild(el);
  }
});

router.afterEach(() => {
  NProgress.done();
});

router.onError(() => {
  document.getElementById('nprogress')?.classList.add('is-error');
});

export default router;

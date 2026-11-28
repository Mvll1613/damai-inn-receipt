import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '@/pages/LandingPage.vue'
import KwitansiManagementLayout from '@/layout/KwitansiManagementLayout.vue'
import AddEditKwitansiPage from '@/pages/AddEditKwitansiPage.vue'
import KwitansiListPage from '@/pages/KwitansiListPage.vue'

const routes = [
  {
    path: '/',
    name: 'LandingPage',
    component: LandingPage
  },
  {
    path: '/kwitansi',
    component: KwitansiManagementLayout,
    children: [
      {
        path: 'add',
        name: 'AddEditKwitansiPage',
        component: AddEditKwitansiPage,
        meta: { mode: 'add' }
      },
      {
        path: 'correct/:id',
        name: 'CorrectKwitansiPage',
        component: AddEditKwitansiPage,
        meta: { mode: 'correct' }
      },
      {
        path: 'detail/:id',
        name: 'KwitansiDetailPage',
        component: AddEditKwitansiPage,
        meta: { mode: 'view' }
      },
      {
        path: 'list',
        name: 'KwitansiListPage',
        component: KwitansiListPage,
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

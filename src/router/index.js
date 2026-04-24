import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import EventsPage from '../pages/EventsPage.vue'
import EventDetailPage from '../pages/EventDetailPage.vue'
import TicketsPage from '../pages/TicketsPage.vue'
import SpeakersPage from '../pages/SpeakersPage.vue'
import ProgrammePage from '../pages/ProgrammePage.vue'
import GalleryPage from '../pages/GalleryPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import AboutPage from '../pages/AboutPage.vue'
import LegalPage from '../pages/LegalPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/evenements', name: 'events', component: EventsPage },
  { path: '/evenements/:id', name: 'event-detail', component: EventDetailPage },
  { path: '/billetterie', name: 'tickets', component: TicketsPage },
  { path: '/speakers', name: 'speakers', component: SpeakersPage },
  { path: '/programme', name: 'programme', component: ProgrammePage },
  { path: '/galerie', name: 'gallery', component: GalleryPage },
  { path: '/contact', name: 'contact', component: ContactPage },
  { path: '/a-propos', name: 'about', component: AboutPage },
  { path: '/mentions-legales', name: 'legal', component: LegalPage, meta: { key: 'mentions-legales' } },
  { path: '/cgv', name: 'cgv', component: LegalPage, meta: { key: 'cgv' } },
  { path: '/confidentialite', name: 'privacy', component: LegalPage, meta: { key: 'confidentialite' } },
  { path: '/cookies', name: 'cookies', component: LegalPage, meta: { key: 'cookies' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router

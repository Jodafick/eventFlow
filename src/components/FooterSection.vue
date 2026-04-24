<script setup>
import { ref } from 'vue'
import { GROUPE_PRESTIGE } from '../data/event.js'

const email = ref('')
const subscribed = ref(false)

function subscribe() {
  if (!email.value || !email.value.includes('@')) return
  subscribed.value = true
  email.value = ''
  setTimeout(() => { subscribed.value = false }, 4000)
}

const links = {
  'Festival': [
    { label: 'Événements', to: '/evenements' },
    { label: 'Programme', to: '/programme' },
    { label: 'Artistes', to: '/speakers' },
    { label: 'Billetterie', to: '/billetterie' },
  ],
  'Découvrir': [
    { label: 'À propos', to: '/a-propos' },
    { label: 'Galerie', to: '/galerie' },
    { label: 'Contact', to: '/contact' },
    { label: 'FAQ', to: '/contact' },
  ],
  'Légal': [
    { label: 'Mentions légales', to: '/mentions-legales' },
    { label: 'CGV', to: '/cgv' },
    { label: 'Confidentialité', to: '/confidentialite' },
    { label: 'Cookies', to: '/cookies' },
  ],
}

const socials = [
  { name: 'Instagram', url: '#' },
  { name: 'Twitter', url: '#' },
  { name: 'TikTok', url: '#' },
  { name: 'YouTube', url: '#' },
]
</script>

<template>
  <footer class="bg-surface-2 border-t border-border">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10 py-20">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <router-link to="/" class="flex items-center gap-3 mb-6">
            <div class="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
            </div>
            <span class="font-bold text-lg text-txt">EventFlow</span>
          </router-link>
          <p class="text-txt-3 text-sm leading-relaxed max-w-sm mb-6">
            Le festival tech & culture qui rassemble créateurs, innovateurs et rêveurs d'Afrique de l'Ouest depuis 2026. Abidjan, Novembre 2026.
          </p>
          <form @submit.prevent="subscribe" class="flex max-w-sm mb-3">
            <input v-model="email" type="email" required placeholder="ton@email.com" class="flex-1 px-4 py-3 bg-surface-3 border border-border rounded-l-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
            <button type="submit" class="px-5 py-3 bg-accent text-white text-sm font-semibold rounded-r-lg hover:bg-accent-dark transition-colors">OK</button>
          </form>
          <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-200" leave-to-class="opacity-0">
            <p v-if="subscribed" class="text-accent text-xs font-medium mb-6 flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
              Inscription confirmée !
            </p>
          </Transition>
          <!-- Social links -->
          <div class="flex gap-2">
            <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer" :aria-label="s.name" class="w-9 h-9 bg-surface-3 border border-border rounded-lg flex items-center justify-center text-txt-3 hover:text-accent hover:border-accent/30 transition-all text-[10px] font-bold">
              {{ s.name[0] }}
            </a>
          </div>
        </div>

        <!-- Links -->
        <div v-for="(items, title) in links" :key="title">
          <h4 class="font-semibold text-xs uppercase tracking-widest text-txt-3 mb-5">{{ title }}</h4>
          <ul class="space-y-3">
            <li v-for="link in items" :key="link.label">
              <router-link :to="link.to" class="text-txt-2 text-sm hover:text-accent transition-colors">{{ link.label }}</router-link>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Groupe Prestige bar -->
    <div class="border-t border-border bg-surface">
      <div class="max-w-[1400px] mx-auto px-6 lg:px-10 py-6">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <span class="text-accent text-sm font-black">GP</span>
            </div>
            <div>
              <p class="text-txt text-sm font-semibold">Un projet {{ GROUPE_PRESTIGE.name }}</p>
              <p class="text-txt-3 text-xs">Développé à Abidjan en {{ GROUPE_PRESTIGE.eventflowYear }} · Basé sur {{ GROUPE_PRESTIGE.founded }} d'expérience événementielle</p>
            </div>
          </div>
          <router-link to="/a-propos" class="text-accent text-sm font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
            En savoir plus <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="border-t border-border">
      <div class="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-txt-3 text-xs">&copy; 2026 EventFlow par {{ GROUPE_PRESTIGE.name }}. Tous droits réservés.</p>
        <div class="flex gap-6 text-xs text-txt-3">
          <router-link to="/confidentialite" class="hover:text-txt transition-colors">Confidentialité</router-link>
          <router-link to="/cgv" class="hover:text-txt transition-colors">CGV</router-link>
          <router-link to="/cookies" class="hover:text-txt transition-colors">Cookies</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { EVENTS_LIST, STATS } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const cat = ref('all')
const cats = ['all', 'festival', 'soirée', 'hackathon', 'exposition', 'conférence']
const filtered = computed(() => cat.value === 'all' ? EVENTS_LIST : EVENTS_LIST.filter(e => e.category === cat.value))

const featured = EVENTS_LIST.find(e => e.id === 1)

const newsletterEmail = ref('')
const newsletterDone = ref(false)
function subscribeNewsletter() {
  if (!newsletterEmail.value || !newsletterEmail.value.includes('@')) return
  newsletterDone.value = true
  newsletterEmail.value = ''
  setTimeout(() => { newsletterDone.value = false }, 4000)
}
</script>

<template>
  <!-- HERO -->
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Calendrier</p>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">Tous nos<br/><span class="text-gradient">événements</span>.</h1>
      <p class="text-txt-2 text-lg max-w-xl mb-10">Festivals, conférences, hackathons, soirées, expositions. Il y en a pour tous les goûts et tous les profils. Trouve ton prochain rendez-vous.</p>
      <div class="flex flex-wrap gap-6 text-sm text-txt-3">
        <span v-for="s in STATS" :key="s.label" class="flex items-center gap-2"><span class="text-accent font-bold">{{ s.value }}</span> {{ s.label }}</span>
      </div>
    </div>
  </section>

  <!-- FEATURED EVENT -->
  <section class="pb-16 bg-surface">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <router-link :to="`/evenements/${featured.id}`" class="group block bg-surface-card border border-border rounded-2xl overflow-hidden hover:border-accent/20 transition-all hover-lift">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <div class="h-64 lg:h-auto bg-accent/5 relative overflow-hidden">
            <img :src="featured.image" :alt="featured.title" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div class="absolute top-6 left-6 flex gap-2">
              <span class="px-3 py-1 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-wider">Featured</span>
              <span class="px-3 py-1 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full text-white text-[10px] font-medium uppercase tracking-wider">{{ featured.category }}</span>
            </div>
          </div>
          <div class="p-8 lg:p-10 flex flex-col justify-center">
            <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-3 group-hover:text-accent transition-colors">{{ featured.title }}</h2>
            <p class="text-txt-2 text-lg mb-2">{{ featured.subtitle }}</p>
            <p class="text-txt-3 text-sm leading-relaxed mb-6">{{ featured.description }}</p>
            <div class="flex flex-wrap gap-4 text-[11px] text-txt-3 mb-6">
              <span>{{ featured.date }}</span>
              <span class="w-1 h-1 bg-txt-3 rounded-full self-center"></span>
              <span>{{ featured.location }}</span>
              <span class="w-1 h-1 bg-txt-3 rounded-full self-center"></span>
              <span>{{ featured.attendees.toLocaleString() }} attendus</span>
            </div>
            <div class="flex flex-wrap gap-1.5 mb-6">
              <span v-for="tag in featured.tags" :key="tag" class="px-3 py-1 bg-accent/5 text-accent text-[10px] font-medium rounded border border-accent/10">{{ tag }}</span>
            </div>
            <div class="flex items-center gap-4">
              <span class="text-accent font-bold text-lg">{{ featured.price }}</span>
              <span class="text-accent text-sm font-medium group-hover:gap-3 inline-flex items-center gap-2 transition-all">Voir les détails <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></span>
            </div>
          </div>
        </div>
      </router-link>
    </div>
  </section>

  <!-- ALL EVENTS -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r2" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex items-end justify-between mb-10">
        <h2 class="text-3xl font-black text-txt tracking-tight">Tous les événements</h2>
        <p class="text-txt-3 text-sm hidden sm:block">{{ EVENTS_LIST.length }} événements</p>
      </div>

      <div class="flex flex-wrap gap-2 mb-10 border-b border-border pb-6">
        <button v-for="c in cats" :key="c" @click="cat = c" :class="['px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all', cat === c ? 'bg-accent text-white' : 'text-txt-3 hover:text-txt hover:bg-surface-hover']">
          {{ c === 'all' ? 'Tous' : c }}
        </button>
      </div>

      <TransitionGroup tag="div" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" enter-active-class="transition-all duration-400" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition-all duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0 scale-95">
        <router-link v-for="ev in filtered" :key="ev.id" :to="`/evenements/${ev.id}`" class="group bg-surface-card border border-border rounded-2xl overflow-hidden hover:border-accent/20 transition-all duration-500 hover-lift">
          <div class="h-48 bg-accent/5 relative overflow-hidden">
            <img :src="ev.image" :alt="ev.title" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="px-3 py-1 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full text-white text-[10px] font-medium uppercase tracking-wider">{{ ev.category }}</span>
              <span v-if="ev.featured" class="px-3 py-1 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-wider">Featured</span>
            </div>
            <div class="absolute bottom-4 right-4 text-[11px] text-white font-semibold bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">{{ ev.price }}</div>
          </div>
          <div class="p-6">
            <h3 class="text-txt font-bold text-lg mb-1 group-hover:text-accent transition-colors">{{ ev.title }}</h3>
            <p class="text-txt-3 text-sm mb-3">{{ ev.subtitle }}</p>
            <p class="text-txt-2 text-sm mb-4 line-clamp-2">{{ ev.description }}</p>
            <div class="flex items-center justify-between pt-4 border-t border-border">
              <div class="flex flex-col gap-1">
                <span class="text-[11px] text-txt-3">{{ ev.date }}</span>
                <span class="text-[11px] text-txt-3">{{ ev.location }}</span>
              </div>
              <span class="text-[11px] text-txt-3">{{ ev.attendees.toLocaleString() }} pers.</span>
            </div>
            <div class="flex flex-wrap gap-1.5 mt-4">
              <span v-for="tag in ev.tags" :key="tag" class="px-2 py-0.5 bg-surface-hover text-txt-3 text-[10px] rounded font-medium">{{ tag }}</span>
            </div>
          </div>
        </router-link>
      </TransitionGroup>
    </div>
  </section>

  <!-- NEWSLETTER -->
  <section class="py-20 bg-accent">
    <div ref="r3" :class="['max-w-3xl mx-auto px-6 lg:px-10 text-center transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">Ne rate rien.</h2>
      <p class="text-white/70 mb-8">Inscris-toi pour recevoir les annonces de nouveaux événements avant tout le monde.</p>
      <form @submit.prevent="subscribeNewsletter" class="flex max-w-md mx-auto">
        <input v-model="newsletterEmail" type="email" required placeholder="ton@email.com" class="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-l-lg text-white text-sm placeholder-white/40 focus:outline-none focus:border-white/40" />
        <button type="submit" class="px-6 py-3.5 bg-white text-accent font-bold text-sm rounded-r-lg hover:bg-white/90 transition-colors">S'inscrire</button>
      </form>
      <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <p v-if="newsletterDone" class="text-white text-sm font-medium mt-4 inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
          Tu es bien inscrit·e !
        </p>
      </Transition>
    </div>
  </section>
</template>

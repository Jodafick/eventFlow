<script setup>
import { EVENT, PLATFORM, PLATFORM_STATS, SPEAKERS, EVENTS_LIST, TESTIMONIALS, SPONSORS, GROUPE_PRESTIGE } from '../data/event.js'
import { useCountdown } from '../composables/useCountdown.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'
import { useTheme } from '../composables/useTheme.js'

useTheme()

// Countdown for NEXT event (the flagship, first in the list)
const nextEvent = EVENTS_LIST[0]
const { days, hours, minutes, seconds } = useCountdown(EVENT.date)
const cd = [
  { get v() { return days.value }, l: 'Jours' },
  { get v() { return hours.value }, l: 'Heures' },
  { get v() { return minutes.value }, l: 'Min' },
  { get v() { return seconds.value }, l: 'Sec' },
]

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const { target: r4, isVisible: v4 } = useIntersectionObserver()
const { target: r5, isVisible: v5 } = useIntersectionObserver()
const { target: r6, isVisible: v6 } = useIntersectionObserver()

// Icons for platform pillars
const pillarIcons = {
  star: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
  mic: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  music: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3',
  art: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
  shield: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
}

// Sort events: upcoming first
const upcoming = [...EVENTS_LIST]
</script>

<template>
  <!-- HERO -->
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface">
    <img :src="EVENT.heroImage" alt="" class="absolute inset-0 w-full h-full object-cover opacity-15" />
    <div class="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/80 to-surface"></div>
    <div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(circle, currentColor 1px, transparent 1px); background-size: 24px 24px;"></div>
    <div class="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]"></div>
    <div class="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[120px]"></div>

    <div class="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 text-center pt-32 pb-20">
      <p class="text-txt-3 text-sm tracking-[0.3em] uppercase mb-8 animate-in">Depuis 2026 · par Groupe Prestige</p>

      <h1 class="text-[clamp(3rem,10vw,9rem)] font-black leading-[0.9] tracking-tighter mb-8 animate-in animate-in-delay-1">
        <span class="text-txt">Event</span><span class="text-gradient">Flow</span>
      </h1>

      <p class="text-accent text-xl sm:text-2xl font-semibold mb-4 animate-in animate-in-delay-2">{{ PLATFORM.tagline }}</p>
      <p class="text-txt-2 text-base sm:text-lg max-w-3xl mx-auto mb-12 animate-in animate-in-delay-2 leading-relaxed">
        {{ PLATFORM.description }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in animate-in-delay-3">
        <router-link to="/evenements" class="px-8 py-4 bg-accent text-white font-semibold text-sm tracking-wide uppercase rounded-lg hover:bg-accent-dark transition-all duration-300 hover-lift">
          Voir tous les événements
        </router-link>
        <router-link to="/a-propos" class="px-8 py-4 border border-border text-txt-2 font-medium text-sm tracking-wide uppercase rounded-lg hover:border-accent/40 hover:text-accent transition-all duration-300">
          Qui sommes-nous
        </router-link>
      </div>

      <!-- Platform stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto animate-in animate-in-delay-4">
        <div v-for="s in PLATFORM_STATS" :key="s.label">
          <div class="text-2xl sm:text-3xl font-bold text-accent">{{ s.value }}</div>
          <div class="text-xs text-txt-3 mt-1">{{ s.label }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- NEXT EVENT BANNER -->
  <section class="py-12 bg-accent border-t border-accent">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
        <div class="text-center lg:text-left">
          <p class="text-white/70 text-xs font-bold tracking-[0.3em] uppercase mb-2">Prochain événement</p>
          <h2 class="text-white text-2xl sm:text-3xl font-black tracking-tight">{{ nextEvent.title }}</h2>
          <p class="text-white/80 text-sm mt-1">{{ nextEvent.date }} · {{ nextEvent.location }}</p>
        </div>
        <div class="flex items-center gap-4 sm:gap-6">
          <div v-for="item in cd" :key="item.l" class="text-center">
            <div class="text-3xl sm:text-4xl font-black tabular-nums text-white">{{ String(item.v).padStart(2, '0') }}</div>
            <div class="text-[9px] text-white/60 uppercase tracking-[0.2em] mt-1">{{ item.l }}</div>
          </div>
        </div>
        <router-link :to="`/evenements/${nextEvent.id}`" class="px-6 py-3 bg-white text-accent font-bold text-sm uppercase rounded-lg hover:bg-white/90 transition-colors shrink-0">
          Découvrir
        </router-link>
      </div>
    </div>
  </section>

  <!-- WHAT WE DO (pillars) -->
  <section class="py-28 bg-surface-2 border-t border-border">
    <div ref="r2" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex flex-col lg:flex-row items-end justify-between mb-14 gap-6">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Ce qu'on fait</p>
          <h2 class="text-4xl sm:text-5xl font-black text-txt tracking-tight leading-tight">6 formats.<br/>Un <span class="text-gradient">écosystème</span>.</h2>
        </div>
        <p class="text-txt-2 leading-relaxed max-w-md">Festivals, conférences, hackathons, soirées, expos, CTF. Chaque événement EventFlow a sa personnalité — mais tous partagent la même exigence.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="(p, i) in PLATFORM.pillars" :key="p.title" class="group bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-all hover-lift">
          <div class="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" :d="pillarIcons[p.icon]" /></svg>
          </div>
          <h3 class="text-txt font-bold text-lg mb-2">{{ p.title }}</h3>
          <p class="text-txt-3 text-sm leading-relaxed">{{ p.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ALL UPCOMING EVENTS -->
  <section class="py-28 bg-surface border-t border-border">
    <div ref="r3" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex items-end justify-between mb-14">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Calendrier</p>
          <h2 class="text-4xl sm:text-5xl font-black text-txt tracking-tight">Nos événements</h2>
          <p class="text-txt-2 mt-3">{{ upcoming.length }} événements programmés sur 6 villes d'Afrique de l'Ouest</p>
        </div>
        <router-link to="/evenements" class="hidden sm:flex items-center gap-2 text-txt-2 text-sm font-medium hover:text-accent transition-colors">
          Page calendrier <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <router-link v-for="ev in upcoming" :key="ev.id" :to="`/evenements/${ev.id}`" class="group bg-surface-card border border-border rounded-2xl overflow-hidden hover:border-accent/20 transition-all duration-500 hover-lift">
          <div class="h-48 relative overflow-hidden bg-accent/5">
            <img :src="ev.image" :alt="ev.title" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="px-3 py-1 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full text-white text-[10px] font-medium uppercase tracking-wider">{{ ev.category }}</span>
              <span v-if="ev.featured" class="px-3 py-1 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-wider">Featured</span>
            </div>
            <div class="absolute bottom-4 right-4 text-[11px] text-white font-semibold bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">{{ ev.price }}</div>
          </div>
          <div class="p-6">
            <h3 class="text-txt font-bold text-lg mb-1 group-hover:text-accent transition-colors">{{ ev.title }}</h3>
            <p class="text-txt-3 text-sm mb-3">{{ ev.subtitle }}</p>
            <div class="flex items-center gap-3 text-[11px] text-txt-3">
              <span>{{ ev.date }}</span>
              <span class="w-1 h-1 bg-txt-3 rounded-full"></span>
              <span>{{ ev.location.split(',')[0] }}</span>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </section>

  <!-- ABOUT PLATFORM -->
  <section class="py-28 bg-surface-2 border-t border-border">
    <div ref="r4" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Notre ADN</p>
          <h2 class="text-4xl sm:text-5xl font-black text-txt tracking-tight mb-6 leading-tight">Pas des conf.<br/>Un <span class="text-gradient">mouvement</span>.</h2>
          <p class="text-txt-2 leading-relaxed mb-6">EventFlow est née à Abidjan en 2026 d'une conviction : l'Afrique de l'Ouest a le talent, l'énergie et la créativité pour devenir le prochain hub tech mondial. En 7 ans, on a organisé 24 événements dans 6 pays et rassemblé plus de 180 000 personnes.</p>
          <p class="text-txt-3 leading-relaxed mb-8">On parle mobile money et afrobeats. Art numérique et cybersécurité. On code le jour, on danse la nuit. Parce que les meilleures idées naissent quand on mélange les mondes — et l'Afrique de l'Ouest sait faire ça mieux que personne.</p>
          <router-link to="/a-propos" class="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:gap-3 transition-all">
            Notre histoire complète
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </router-link>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-for="s in GROUPE_PRESTIGE.stats" :key="s.label" class="bg-surface-card border border-border rounded-2xl p-6">
            <p class="text-4xl font-black text-accent mb-2">{{ s.value }}</p>
            <p class="text-txt-3 text-xs uppercase tracking-wider">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="py-28 bg-surface border-t border-border">
    <div ref="r5" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Témoignages</p>
      <h2 class="text-4xl sm:text-5xl font-black text-txt tracking-tight mb-14">Ils ont vécu EventFlow</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div v-for="t in TESTIMONIALS" :key="t.name" class="bg-surface-card border border-border rounded-2xl p-8 hover:border-accent/20 transition-colors">
          <p class="text-txt-2 text-sm leading-relaxed mb-6">"{{ t.text }}"</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent text-xs font-bold">{{ t.avatar }}</div>
            <div>
              <p class="text-txt text-sm font-semibold">{{ t.name }}</p>
              <p class="text-txt-3 text-xs">{{ t.role }}, {{ t.company }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SPONSORS -->
  <section class="py-28 bg-surface-2 border-t border-border">
    <div ref="r6" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Partenaires</p>
          <h2 class="text-4xl sm:text-5xl font-black text-txt tracking-tight">Ils soutiennent<br/>nos <span class="text-gradient">événements</span>.</h2>
        </div>
        <router-link to="/contact" class="mt-6 lg:mt-0 text-txt-2 text-sm font-medium hover:text-accent transition-colors inline-flex items-center gap-2">
          Devenir partenaire <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </router-link>
      </div>

      <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-txt-3 mb-5">Platinum</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        <a v-for="sp in SPONSORS.filter(s => s.tier === 'platinum')" :key="sp.name" :href="sp.url" target="_blank" rel="noopener noreferrer" class="flex items-center gap-5 bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-all hover-lift">
          <div class="w-16 h-16 bg-accent/5 rounded-xl flex items-center justify-center shrink-0">
            <span class="text-2xl font-black text-accent/40">{{ sp.name[0] }}</span>
          </div>
          <div>
            <p class="text-txt font-bold">{{ sp.name }}</p>
            <p class="text-txt-3 text-sm">{{ sp.description }}</p>
          </div>
        </a>
      </div>

      <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-txt-3 mb-5">Gold</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <a v-for="sp in SPONSORS.filter(s => s.tier === 'gold')" :key="sp.name" :href="sp.url" target="_blank" rel="noopener noreferrer" class="bg-surface-card border border-border rounded-2xl p-5 text-center hover:border-accent/20 transition-all hover-lift">
          <div class="w-12 h-12 bg-accent/5 rounded-xl flex items-center justify-center mx-auto mb-3">
            <span class="text-lg font-black text-accent/30">{{ sp.name[0] }}</span>
          </div>
          <p class="text-txt text-sm font-semibold">{{ sp.name }}</p>
          <p class="text-txt-3 text-[11px] mt-0.5">{{ sp.description }}</p>
        </a>
      </div>

      <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-txt-3 mb-5">Silver</p>
      <div class="grid grid-cols-3 sm:grid-cols-6 gap-3">
        <a v-for="sp in SPONSORS.filter(s => s.tier === 'silver')" :key="sp.name" :href="sp.url" target="_blank" rel="noopener noreferrer" class="bg-surface-card border border-border rounded-2xl p-4 text-center hover:border-accent/20 transition-all">
          <p class="text-txt-2 text-xs font-semibold">{{ sp.name }}</p>
        </a>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-28 bg-accent relative overflow-hidden">
    <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px); background-size: 20px 20px;"></div>
    <div class="relative z-10 max-w-3xl mx-auto px-6 text-center">
      <h2 class="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">Prêt à rejoindre le mouvement ?</h2>
      <p class="text-white/80 text-lg mb-10">6 événements dans 6 villes. Le prochain est bientôt. Trouve celui qui te parle.</p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <router-link to="/evenements" class="px-8 py-4 bg-white text-accent font-bold text-sm tracking-wide uppercase rounded-lg hover:bg-white/90 transition-all hover-lift">Voir les événements</router-link>
        <router-link to="/a-propos" class="px-8 py-4 border-2 border-white/30 text-white font-semibold text-sm tracking-wide uppercase rounded-lg hover:bg-white/10 transition-colors">À propos</router-link>
      </div>
    </div>
  </section>
</template>

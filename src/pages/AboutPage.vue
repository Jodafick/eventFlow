<script setup>
import { GROUPE_PRESTIGE, EVENT, PLATFORM, EVENTS_LIST } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const { target: r4, isVisible: v4 } = useIntersectionObserver()
const { target: r5, isVisible: v5 } = useIntersectionObserver()
</script>

<template>
  <!-- HERO -->
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">À propos</p>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">
        Une plateforme.<br/>Plusieurs <span class="text-gradient">événements</span>.
      </h1>
      <p class="text-txt-2 text-lg max-w-2xl leading-relaxed">
        EventFlow est la plateforme événementielle développée par Groupe Prestige en {{ GROUPE_PRESTIGE.eventflowYear }}. On y concentre tous nos festivals, conférences, hackathons et soirées qui font vivre la scène tech-culture ouest-africaine toute l'année.
      </p>
    </div>
  </section>

  <!-- WHAT EVENTFLOW IS -->
  <section class="py-20 bg-surface border-b border-border">
    <div ref="r5" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Ce qu'est EventFlow</p>
          <h2 class="text-3xl font-black text-txt tracking-tight mb-6">{{ PLATFORM.tagline }}</h2>
          <p class="text-txt-2 leading-relaxed">{{ PLATFORM.description }}</p>
        </div>
        <div class="lg:col-span-2 grid grid-cols-2 gap-3">
          <router-link v-for="ev in EVENTS_LIST.slice(0, 6)" :key="ev.id" :to="`/evenements/${ev.id}`" class="group bg-surface-card border border-border rounded-xl p-4 hover:border-accent/20 transition-all hover-lift">
            <p class="text-[10px] text-accent uppercase tracking-wider font-semibold mb-1">{{ ev.category }}</p>
            <p class="text-txt font-bold text-sm mb-1 group-hover:text-accent transition-colors">{{ ev.title }}</p>
            <p class="text-txt-3 text-xs">{{ ev.date }}</p>
          </router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- MISSION -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Groupe Prestige — L'organisateur</p>
          <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-6">{{ GROUPE_PRESTIGE.mission }}</h2>
          <p class="text-txt-2 leading-relaxed mb-4">{{ GROUPE_PRESTIGE.description }}</p>
          <p class="text-txt-3 leading-relaxed">EventFlow, c'est notre plateforme qui centralise tout ça : site web, billetterie, app mobile, communauté. En 7 ans, nous avons organisé 24 événements dans 6 pays, rassemblé plus de 180 000 participants et bâti les relations qui font aujourd'hui la scène tech-culture ouest-africaine.</p>
        </div>

        <!-- Stats grid -->
        <div class="grid grid-cols-2 gap-4">
          <div v-for="s in GROUPE_PRESTIGE.stats" :key="s.label" class="bg-surface-card border border-border rounded-2xl p-6">
            <p class="text-4xl font-black text-accent mb-2">{{ s.value }}</p>
            <p class="text-txt-3 text-xs uppercase tracking-wider">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VALUES -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r2" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Nos valeurs</p>
      <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-14">Ce qui nous guide</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="(val, i) in GROUPE_PRESTIGE.values" :key="val.title" class="bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-colors hover-lift">
          <div class="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
            <span class="text-accent font-black">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="text-txt font-bold text-lg mb-2">{{ val.title }}</h3>
          <p class="text-txt-3 text-sm leading-relaxed">{{ val.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TEAM -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r3" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">L'équipe</p>
      <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-14">Les cerveaux derrière Groupe Prestige</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="m in GROUPE_PRESTIGE.team" :key="m.name" class="bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-colors">
          <div class="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
            <span class="text-accent text-xl font-black">{{ m.name.split(' ').map(p => p[0]).join('') }}</span>
          </div>
          <h3 class="text-txt font-bold">{{ m.name }}</h3>
          <p class="text-accent text-xs font-semibold mb-3">{{ m.role }}</p>
          <p class="text-txt-3 text-sm leading-relaxed">{{ m.bio }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r4" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Contact bureau</p>
          <h2 class="text-3xl font-black text-txt tracking-tight mb-6">Groupe Prestige</h2>
          <div class="space-y-4">
            <div><p class="text-txt-3 text-xs uppercase tracking-wider">Adresse</p><p class="text-txt">{{ GROUPE_PRESTIGE.address }}</p></div>
            <div><p class="text-txt-3 text-xs uppercase tracking-wider">Email</p><p class="text-txt">{{ GROUPE_PRESTIGE.email }}</p></div>
            <div><p class="text-txt-3 text-xs uppercase tracking-wider">Téléphone</p><p class="text-txt">{{ GROUPE_PRESTIGE.phone }}</p></div>
          </div>
        </div>
        <div class="bg-surface-card border border-border rounded-2xl p-8">
          <h3 class="text-txt font-bold text-lg mb-3">Vous avez un projet événementiel ?</h3>
          <p class="text-txt-3 text-sm leading-relaxed mb-6">Nous accompagnons les marques, institutions et startups dans la conception et l'organisation d'événements sur-mesure partout en Afrique de l'Ouest.</p>
          <router-link to="/contact" class="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dark transition-colors">
            Discutons-en
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

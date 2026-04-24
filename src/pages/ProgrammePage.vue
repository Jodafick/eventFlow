<script setup>
import { ref } from 'vue'
import { SCHEDULE, SPEAKERS, EVENT } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const { target: r4, isVisible: v4 } = useIntersectionObserver()
const day = ref(0)

function downloadPDF() {
  // In production: link to a real PDF. For now: trigger browser print dialog for Save as PDF.
  window.print()
}

const styles = {
  keynote: 'border-accent/30 bg-accent/5',
  talk: 'border-border bg-surface-card',
  workshop: 'border-amber-500/20 bg-amber-500/5',
  break: 'opacity-40',
}

const stats = [
  { value: '28', label: 'Conférences' },
  { value: '12', label: 'Workshops' },
  { value: '3', label: 'Keynotes' },
  { value: '5', label: 'Panels' },
  { value: '2', label: 'Soirées' },
  { value: '1', label: 'Hackathon' },
]

const highlights = [
  { time: 'Jour 1 — 09:30', title: 'Keynote d\'ouverture', speaker: 'Léa Rousseau', desc: 'Une plongée dans le futur de la créativité numérique, entre IA générative et expression humaine.', type: 'keynote' },
  { time: 'Jour 2 — 20:00', title: 'Live Set : Code & Musique', speaker: 'Hugo Delacroix', desc: 'Un concert unique où chaque son est généré par du code écrit en temps réel sur scène.', type: 'soirée' },
  { time: 'Jour 3 — 16:30', title: 'Keynote de clôture', speaker: 'Amira Ben Salah', desc: 'Bilan des 3 jours et vision pour l\'avenir de la tech responsable. Le moment qui donne des frissons.', type: 'keynote' },
]
</script>

<template>
  <!-- HERO -->
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full mb-5">
        <span class="w-1.5 h-1.5 bg-accent rounded-full"></span>
        <p class="text-accent text-xs font-semibold tracking-wider uppercase">EventFlow Abidjan 2026 — Événement phare</p>
      </div>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">3 jours.<br/><span class="text-gradient">0 temps mort.</span></h1>
      <p class="text-txt-2 text-lg max-w-xl mb-4">Le programme complet de notre festival phare, du 20 au 22 novembre 2026 à Abidjan.</p>
      <p class="text-txt-3 text-sm max-w-xl mb-12">Conférences, workshops, hackathon, soirées. Du contenu du matin au petit matin. Chaque minute est pensée pour vous inspirer, vous former et vous connecter. <router-link to="/evenements" class="text-accent font-medium hover:underline">Voir nos autres événements →</router-link></p>

      <!-- Stats bar -->
      <div class="grid grid-cols-3 sm:grid-cols-6 gap-4">
        <div v-for="s in stats" :key="s.label" class="bg-surface-card border border-border rounded-xl p-4 text-center">
          <p class="text-2xl font-black text-accent">{{ s.value }}</p>
          <p class="text-[10px] text-txt-3 uppercase tracking-wider mt-1">{{ s.label }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- HIGHLIGHTS -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">À ne pas manquer</p>
      <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-10">Les moments forts</h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div v-for="h in highlights" :key="h.title" class="bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-all hover-lift">
          <div class="flex items-center gap-2 mb-4">
            <span class="px-2.5 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider rounded">{{ h.type }}</span>
            <span class="text-txt-3 text-[11px]">{{ h.time }}</span>
          </div>
          <h3 class="text-txt font-bold text-lg mb-1">{{ h.title }}</h3>
          <p class="text-accent text-sm font-medium mb-3">{{ h.speaker }}</p>
          <p class="text-txt-3 text-sm leading-relaxed">{{ h.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- FULL SCHEDULE -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r2" :class="['max-w-4xl mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Détail</p>
      <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-10">Programme complet</h2>

      <div class="flex gap-2 mb-10 border-b border-border pb-6">
        <button v-for="(d, i) in SCHEDULE" :key="i" @click="day = i" :class="['px-5 py-3 rounded-xl text-sm font-semibold transition-all', day === i ? 'bg-accent text-white' : 'text-txt-3 hover:text-txt bg-surface-hover']">
          <span class="block">{{ d.day }}</span>
          <span class="block text-[10px] mt-0.5" :class="day === i ? 'text-white/70' : 'text-txt-3'">{{ d.date }} — {{ d.label }}</span>
        </button>
      </div>

      <TransitionGroup tag="div" class="space-y-2" enter-active-class="transition-all duration-300" enter-from-class="opacity-0 translate-x-4" enter-to-class="opacity-100" leave-active-class="transition-all duration-200" leave-from-class="opacity-100" leave-to-class="opacity-0">
        <div v-for="(e, i) in SCHEDULE[day].events" :key="`${day}-${i}`" :class="['flex gap-5 p-5 rounded-xl border transition-all', styles[e.type] || 'border-border']">
          <div class="shrink-0 w-14 pt-0.5">
            <span :class="['text-sm font-bold tabular-nums', e.type === 'break' ? 'text-txt-3' : 'text-accent']">{{ e.time }}</span>
          </div>
          <div class="flex-1">
            <h4 :class="['font-semibold text-sm', e.type === 'break' ? 'text-txt-3' : 'text-txt']">{{ e.title }}</h4>
            <p v-if="e.speaker" class="text-txt-3 text-xs mt-1">{{ e.speaker }}</p>
          </div>
          <span :class="['text-[10px] font-semibold uppercase tracking-wider self-start px-2 py-0.5 rounded', e.type === 'keynote' ? 'text-accent' : e.type === 'workshop' ? 'text-amber-600' : e.type === 'talk' ? 'text-txt-3' : 'text-txt-3/50']">
            {{ e.type }}
          </span>
        </div>
      </TransitionGroup>
    </div>
  </section>

  <!-- SPEAKERS ON THIS PROGRAMME -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r3" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex items-end justify-between mb-10">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Intervenants</p>
          <h2 class="text-3xl font-black text-txt tracking-tight">Qui vous allez voir</h2>
        </div>
        <router-link to="/speakers" class="hidden sm:flex items-center gap-2 text-txt-2 text-sm font-medium hover:text-accent transition-colors">Tous les speakers <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></router-link>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div v-for="sp in SPEAKERS.slice(0, 4)" :key="sp.id" class="bg-surface-card border border-border rounded-2xl p-5 hover:border-accent/20 transition-all">
          <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-3">
            <span class="text-lg font-black text-accent/50">{{ sp.avatar }}</span>
          </div>
          <p class="text-txt font-bold text-sm">{{ sp.name }}</p>
          <p class="text-accent text-xs font-medium">{{ sp.company }}</p>
          <p class="text-txt-3 text-xs mt-2 line-clamp-2">{{ sp.topic }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- VENUE + CTA -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r4" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Le lieu</p>
          <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-6">{{ EVENT.location }}</h2>
          <p class="text-txt-2 leading-relaxed mb-4">Le Sofitel Hôtel Ivoire, c'est un lieu mythique au cœur de Cocody, face à la lagune Ébrié. Salles de conférence climatisées, terrasses avec vue sur l'eau, rooftop pour les soirées — le cadre parfait pour un festival qui mêle tech et culture ouest-africaine.</p>
          <p class="text-txt-3 leading-relaxed mb-6">Accessible en taxi, VTC (Yango, Uber) et woro-woro depuis le Plateau, Marcory et Cocody. Parking gratuit de 300 places. Restauration sur site avec spécialités de toute l'Afrique de l'Ouest.</p>
          <div class="flex flex-wrap gap-3">
            <span v-for="t in ['Taxi & VTC', 'Yango / Uber', 'Woro-woro', 'Parking gratuit', 'Accès PMR']" :key="t" class="px-3 py-1.5 bg-surface-card border border-border rounded-lg text-txt-3 text-xs font-medium">{{ t }}</span>
          </div>
        </div>
        <div class="bg-accent/5 border border-accent/10 rounded-2xl h-72 flex items-center justify-center">
          <div class="text-center">
            <svg class="w-12 h-12 text-accent/20 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <p class="text-txt font-semibold">{{ EVENT.location }}</p>
            <p class="text-txt-3 text-sm mt-1">{{ EVENT.address }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-20 bg-accent">
    <div class="max-w-3xl mx-auto px-6 text-center">
      <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">Ça te dit ?</h2>
      <p class="text-white/70 mb-8">Réserve ton pass maintenant et assure ta place dans le programme le plus intense de l'année.</p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <router-link to="/billetterie" class="px-8 py-4 bg-white text-accent font-bold text-sm uppercase tracking-wide rounded-lg hover-lift">Réserver mon pass</router-link>
        <button @click="downloadPDF" class="px-8 py-4 border-2 border-white/30 text-white font-semibold text-sm uppercase tracking-wide rounded-lg hover:bg-white/10 transition-colors">Télécharger le PDF</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SPEAKERS } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'
const { target: r, isVisible: v } = useIntersectionObserver()
</script>

<template>
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Toutes nos têtes d'affiche</p>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">Speakers<br/>& <span class="text-gradient">Artistes</span></h1>
      <p class="text-txt-2 text-lg max-w-xl">Plus de 200 intervenants passent sur nos scènes chaque année, répartis sur nos 6 événements. Voici les têtes d'affiche du festival phare EventFlow Abidjan 2026.</p>
    </div>
  </section>

  <section class="pb-28 bg-surface">
    <div ref="r" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="(sp, i) in SPEAKERS" :key="sp.id" :class="['group bg-surface-card border border-border rounded-2xl overflow-hidden hover:border-accent/20 transition-all duration-500 hover-lift', v ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']" :style="{ transitionDelay: `${i * 60}ms` }">
          <div class="h-48 bg-accent/5 flex items-center justify-center relative">
            <span class="text-6xl font-black text-accent/20 group-hover:text-accent/40 transition-colors duration-500">{{ sp.avatar }}</span>
          </div>
          <div class="p-6">
            <h3 class="text-txt font-bold mb-0.5">{{ sp.name }}</h3>
            <p class="text-accent text-xs font-semibold mb-1">{{ sp.role }}, {{ sp.company }}</p>
            <p class="text-txt-3 text-sm mb-4 line-clamp-3 leading-relaxed">{{ sp.bio }}</p>
            <div class="bg-surface-hover rounded-lg p-3">
              <p class="text-[10px] text-txt-3 uppercase tracking-wider mb-1">Talk</p>
              <p class="text-txt-2 text-sm font-medium">{{ sp.topic }}</p>
            </div>
            <div class="flex gap-2 mt-4">
              <a v-if="sp.social.twitter" :href="sp.social.twitter" target="_blank" rel="noopener noreferrer" aria-label="Twitter" class="w-8 h-8 bg-surface-hover rounded-lg flex items-center justify-center text-txt-3 hover:text-accent hover:bg-accent/10 transition-all">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a v-if="sp.social.linkedin" :href="sp.social.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-8 h-8 bg-surface-hover rounded-lg flex items-center justify-center text-txt-3 hover:text-accent hover:bg-accent/10 transition-all">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>
              </a>
              <a v-if="sp.social.instagram" :href="sp.social.instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-8 h-8 bg-surface-hover rounded-lg flex items-center justify-center text-txt-3 hover:text-accent hover:bg-accent/10 transition-all">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20 bg-accent">
    <div class="max-w-3xl mx-auto px-6 text-center">
      <h2 class="text-3xl font-black text-white mb-4">Envie de monter sur scène ?</h2>
      <p class="text-white/70 mb-8">L'appel à speakers est ouvert. Propose ton talk et partage ta vision avec 5 000 personnes.</p>
      <router-link to="/contact" class="inline-block px-8 py-4 bg-white text-accent font-bold text-sm uppercase tracking-wide rounded-lg hover-lift">Proposer un talk</router-link>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { GALLERY_ITEMS } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r, isVisible: v } = useIntersectionObserver()
const filter = ref('all')
const cats = ['all', 'conferences', 'workshops', 'networking', 'soirees']
const items = computed(() => filter.value === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === filter.value))
const selected = ref(null)
</script>

<template>
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Galerie</p>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">Les <span class="text-gradient">meilleurs</span><br/>moments.</h1>
      <p class="text-txt-2 text-lg max-w-xl">Revivez l'énergie des éditions précédentes. Photos et vidéos de nos festivaliers, speakers et artistes.</p>
    </div>
  </section>

  <section class="pb-28 bg-surface">
    <div ref="r" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="flex flex-wrap gap-2 mb-10 border-b border-border pb-6">
        <button v-for="c in cats" :key="c" @click="filter = c" :class="['px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all', filter === c ? 'bg-accent text-white' : 'text-txt-3 hover:text-txt bg-surface-hover']">
          {{ c === 'all' ? 'Tout' : c }}
        </button>
      </div>

      <TransitionGroup tag="div" class="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4" enter-active-class="transition-all duration-400" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition-all duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0 scale-95">
        <div v-for="item in items" :key="item.id" @click="selected = item" class="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative bg-accent/5 border border-border hover:border-accent/20 transition-all">
          <img :src="item.image" :alt="item.title" loading="lazy" class="w-full h-auto block group-hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-5">
            <div class="transform translate-y-3 group-hover:translate-y-0 transition-all">
              <p class="text-white font-bold text-sm">{{ item.title }}</p>
              <p class="text-white/60 text-xs mt-1">{{ item.year }} — {{ item.category }}</p>
            </div>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </section>

  <!-- Lightbox -->
  <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0" leave-active-class="transition-all duration-200" leave-to-class="opacity-0">
    <div v-if="selected" @click="selected = null" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div class="relative w-full max-w-4xl" @click.stop>
        <button @click="selected = null" class="absolute -top-12 right-0 text-white/60 hover:text-white"><svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
        <img :src="selected.image" :alt="selected.title" class="w-full max-h-[80vh] object-contain rounded-2xl" />
        <div class="absolute bottom-4 left-4 right-4 px-5 py-3 bg-black/60 backdrop-blur-md rounded-xl">
          <p class="text-white/60 text-xs uppercase tracking-wider">{{ selected.category }} — {{ selected.year }}</p>
          <p class="text-white font-bold mt-1">{{ selected.title }}</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

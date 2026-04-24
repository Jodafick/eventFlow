<script setup>
import { EVENT, STATS } from '../data/event.js'
import { useCountdown } from '../composables/useCountdown.js'

const { days, hours, minutes, seconds } = useCountdown(EVENT.date)

const countdownItems = [
  { get value() { return days.value }, label: 'Jours' },
  { get value() { return hours.value }, label: 'Heures' },
  { get value() { return minutes.value }, label: 'Minutes' },
  { get value() { return seconds.value }, label: 'Secondes' },
]
</script>

<template>
  <section id="hero" class="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/8 rounded-full blur-3xl animate-float" style="animation-delay: -4s;"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-900/20 rounded-full blur-3xl"></div>
    </div>

    <!-- Subtle Grid -->
    <div class="absolute inset-0 opacity-[0.04]" style="background-image: linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px); background-size: 80px 80px;"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
      <!-- Badge -->
      <div class="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass text-white/80 text-sm font-medium mb-10 animate-fade-in-up">
        <span class="w-2 h-2 bg-primary rounded-full animate-pulse-soft"></span>
        {{ EVENT.dateDisplay }} &mdash; {{ EVENT.location }}
      </div>

      <!-- Main Title -->
      <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight animate-fade-in-up" style="animation-delay: 0.1s;">
        {{ EVENT.name }}
      </h1>

      <p class="text-xl sm:text-2xl text-emerald-300/80 font-light mb-4 animate-fade-in-up" style="animation-delay: 0.2s;">
        {{ EVENT.tagline }}
      </p>

      <p class="max-w-2xl mx-auto text-white/40 text-lg mb-14 animate-fade-in-up" style="animation-delay: 0.3s;">
        {{ EVENT.description }}
      </p>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-in-up" style="animation-delay: 0.4s;">
        <a
          href="#tickets"
          class="px-8 py-4 bg-primary text-white font-semibold text-lg rounded-xl hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1"
        >
          Obtenir mon billet
        </a>
        <a
          href="#schedule"
          class="px-8 py-4 glass text-white/80 font-medium text-lg rounded-xl hover:bg-white/10 hover:text-white transition-all duration-300"
        >
          Voir le programme
        </a>
      </div>

      <!-- Countdown -->
      <div class="grid grid-cols-4 gap-3 sm:gap-5 max-w-md mx-auto mb-20 animate-fade-in-up" style="animation-delay: 0.5s;">
        <div v-for="item in countdownItems" :key="item.label" class="glass rounded-xl p-3 sm:p-4">
          <div class="text-3xl sm:text-4xl font-bold text-white tabular-nums tracking-tight">
            {{ String(item.value).padStart(2, '0') }}
          </div>
          <div class="text-xs text-white/30 font-medium mt-1 uppercase tracking-wider">{{ item.label }}</div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.6s;">
        <div v-for="stat in STATS" :key="stat.label" class="text-center">
          <div class="text-3xl sm:text-4xl font-bold text-white">{{ stat.value }}</div>
          <div class="text-sm text-white/30 mt-1">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-5 h-5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

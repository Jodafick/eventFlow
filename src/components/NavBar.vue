<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme.js'

const route = useRoute()
const { isDark, toggleTheme } = useTheme()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const links = [
  { label: 'Événements', to: '/evenements' },
  { label: 'Programme', to: '/programme' },
  { label: 'Artistes', to: '/speakers' },
  { label: 'Galerie', to: '/galerie' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

function handleScroll() { isScrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav :class="['fixed top-0 left-0 right-0 z-40 transition-all duration-500', isScrolled ? 'bg-surface/90 backdrop-blur-xl border-b border-border' : 'bg-transparent']">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-3 group">
          <div class="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <span class="font-bold text-lg tracking-tight text-txt">EventFlow</span>
        </router-link>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-1">
          <router-link
            v-for="link in links" :key="link.to" :to="link.to"
            :class="['px-4 py-2 text-[13px] font-medium tracking-wide uppercase transition-colors duration-300 rounded-lg', route.path === link.to ? 'text-accent' : 'text-txt-2 hover:text-txt']"
          >
            {{ link.label }}
          </router-link>
        </div>

        <!-- Right -->
        <div class="flex items-center gap-3">
          <!-- Theme Toggle (desktop) -->
          <button @click="toggleTheme" class="hidden lg:flex w-9 h-9 items-center justify-center rounded-lg text-txt-3 hover:text-txt transition-colors" :aria-label="isDark ? 'Mode clair' : 'Mode sombre'">
            <svg v-if="isDark" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            <svg v-else class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          </button>

          <router-link to="/billetterie" class="hidden lg:block px-5 py-2.5 bg-accent text-white text-[13px] font-semibold tracking-wide uppercase rounded-lg hover:bg-accent-dark transition-colors">
            Billetterie
          </router-link>

          <!-- Mobile burger -->
          <button class="lg:hidden p-2 text-txt" @click="isMobileMenuOpen = !isMobileMenuOpen" aria-label="Menu">
            <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100" leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100" leave-to-class="opacity-0 -translate-y-2">
      <div v-if="isMobileMenuOpen" class="lg:hidden bg-surface border-t border-border">
        <div class="px-6 py-4 space-y-1">
          <router-link v-for="link in links" :key="link.to" :to="link.to" :class="['block px-4 py-3 text-sm font-medium rounded-lg transition-colors', route.path === link.to ? 'text-accent bg-accent/5' : 'text-txt-2']" @click="isMobileMenuOpen = false">{{ link.label }}</router-link>
          <div class="flex items-center gap-3 pt-3 border-t border-border mt-3">
            <button @click="toggleTheme" class="flex-1 py-3 text-sm font-medium text-txt-2 rounded-lg border border-border text-center">{{ isDark ? 'Mode clair' : 'Mode sombre' }}</button>
            <router-link to="/billetterie" class="flex-1 py-3 bg-accent text-white text-sm font-semibold rounded-lg text-center" @click="isMobileMenuOpen = false">Billetterie</router-link>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

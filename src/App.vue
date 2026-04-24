<script setup>
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import { useTheme } from './composables/useTheme.js'

useTheme()
const route = useRoute()
</script>

<template>
  <div class="min-h-screen bg-surface text-txt">
    <NavBar />
    <main>
      <router-view :key="route.fullPath" />
    </main>
    <FooterSection />
  </div>
</template>

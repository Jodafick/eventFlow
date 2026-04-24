<script setup>
</script>

<template>
  <section class="min-h-screen flex items-center justify-center bg-surface pt-20 pb-20">
    <div class="max-w-xl mx-auto px-6 text-center">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-6">Erreur 404</p>
      <h1 class="text-[clamp(6rem,20vw,14rem)] font-black text-gradient leading-none tracking-tighter mb-6">404</h1>
      <h2 class="text-2xl sm:text-3xl font-bold text-txt mb-4">Cette page est introuvable</h2>
      <p class="text-txt-2 leading-relaxed mb-10">
        On dirait que tu t'es un peu perdu. L'URL que tu cherches n'existe pas ou a été déplacée.
        Pas de panique — tout ce qui compte est à quelques clics d'ici.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
        <router-link to="/" class="px-8 py-3.5 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dark transition-colors">
          Retour à l'accueil
        </router-link>
        <router-link to="/evenements" class="px-8 py-3.5 border border-border text-txt-2 font-medium text-sm rounded-lg hover:text-accent hover:border-accent/30 transition-colors">
          Voir les événements
        </router-link>
      </div>
    </div>
  </section>
</template>

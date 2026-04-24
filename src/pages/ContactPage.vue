<script setup>
import { ref } from 'vue'
import { EVENT, FAQ } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()

const form = ref({ name: '', email: '', company: '', subject: 'general', message: '' })
const sending = ref(false)
const sent = ref(false)
function submit() { sending.value = true; setTimeout(() => { sending.value = false; sent.value = true; form.value = { name: '', email: '', company: '', subject: 'general', message: '' }; setTimeout(() => sent.value = false, 4000) }, 1500) }

const openFaq = ref(null)

const infos = [
  { label: 'Adresse', value: EVENT.address, icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
  { label: 'Email', value: EVENT.email, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { label: 'Téléphone', value: EVENT.phone, icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
]
</script>

<template>
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Contact</p>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">Parlons<br/><span class="text-gradient">ensemble</span>.</h1>
      <p class="text-txt-2 text-lg max-w-xl">Question, partenariat, presse ou juste envie de dire bonjour. On répond sous 24h.</p>
    </div>
  </section>

  <!-- Form + Info -->
  <section class="pb-28 bg-surface">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-4 space-y-4">
          <div v-for="info in infos" :key="info.label" class="bg-surface-card border border-border rounded-2xl p-5 flex items-start gap-4 hover:border-accent/20 transition-colors">
            <div class="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" :d="info.icon" /></svg>
            </div>
            <div><p class="text-[10px] text-txt-3 uppercase tracking-wider mb-0.5">{{ info.label }}</p><p class="text-txt text-sm font-medium">{{ info.value }}</p></div>
          </div>
          <div class="bg-accent/5 border border-accent/10 rounded-2xl p-5 flex items-center justify-center h-40">
            <div class="text-center"><svg class="w-8 h-8 text-accent/30 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg><p class="text-txt-3 text-xs font-medium">{{ EVENT.location }}</p></div>
          </div>
        </div>

        <div class="lg:col-span-8">
          <form @submit.prevent="submit" class="bg-surface-card border border-border rounded-2xl p-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div><label class="block text-[10px] text-txt-3 uppercase tracking-wider mb-1.5">Nom</label><input v-model="form.name" required placeholder="Jean Dupont" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" /></div>
              <div><label class="block text-[10px] text-txt-3 uppercase tracking-wider mb-1.5">Email</label><input v-model="form.email" type="email" required placeholder="jean@example.com" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" /></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div><label class="block text-[10px] text-txt-3 uppercase tracking-wider mb-1.5">Entreprise</label><input v-model="form.company" placeholder="Optionnel" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" /></div>
              <div><label class="block text-[10px] text-txt-3 uppercase tracking-wider mb-1.5">Sujet</label><select v-model="form.subject" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt focus:outline-none focus:border-accent/40"><option value="general">Question générale</option><option value="tickets">Billetterie</option><option value="sponsor">Sponsoring</option><option value="speaker">Proposer un talk</option><option value="press">Presse</option></select></div>
            </div>
            <div class="mb-5"><label class="block text-[10px] text-txt-3 uppercase tracking-wider mb-1.5">Message</label><textarea v-model="form.message" rows="5" required placeholder="Ton message..." class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40 resize-none"></textarea></div>
            <button type="submit" :disabled="sending" class="px-7 py-3 bg-accent text-white font-semibold text-sm rounded-lg hover:bg-accent-dark transition-colors disabled:opacity-50">
              <span v-if="sending">Envoi...</span><span v-else>Envoyer</span>
            </button>
            <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0">
              <div v-if="sent" class="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <span class="text-accent text-sm font-medium">Message envoyé ! On revient vers toi sous 24h.</span>
              </div>
            </Transition>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r2" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-4">
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">FAQ</p>
          <h2 class="text-3xl font-black text-txt tracking-tight mb-4">Questions fréquentes</h2>
          <p class="text-txt-3 leading-relaxed">Pas trouvé ta réponse ? Écris-nous via le formulaire ci-dessus.</p>
        </div>
        <div class="lg:col-span-8 space-y-2">
          <div v-for="(q, i) in FAQ" :key="i" :class="['border rounded-xl transition-all', openFaq === i ? 'border-accent/20 bg-accent/[0.02]' : 'border-border hover:border-border-2']">
            <button @click="openFaq = openFaq === i ? null : i" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4">
              <span class="text-txt text-sm font-medium">{{ q.question }}</span>
              <svg :class="['w-4 h-4 shrink-0 text-txt-3 transition-transform', openFaq === i ? 'rotate-180 text-accent' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <Transition enter-active-class="transition-all duration-300 overflow-hidden" enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-60 opacity-100" leave-active-class="transition-all duration-200 overflow-hidden" leave-from-class="max-h-60 opacity-100" leave-to-class="max-h-0 opacity-0">
              <div v-if="openFaq === i" class="px-6 pb-4"><p class="text-txt-2 text-sm leading-relaxed">{{ q.answer }}</p></div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

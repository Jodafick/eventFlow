<script setup>
import { ref, computed } from 'vue'
import { TICKETS, EVENT, TESTIMONIALS } from '../data/event.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const { target: r4, isVisible: v4 } = useIntersectionObserver()

const interest = ref({ firstName: '', lastName: '', email: '', phone: '', company: '' })
const interestSent = ref(false)
const interestMailto = computed(() => {
  const lines = [
    'Bonjour EventFlow,',
    '',
    'Je souhaite être recontacté(e) au sujet des pass EventFlow Abidjan 2026.',
    '',
    `Nom: ${interest.value.firstName} ${interest.value.lastName}`.trim(),
    `Email: ${interest.value.email}`.trim(),
    `Téléphone: ${interest.value.phone}`.trim(),
    `Organisation: ${interest.value.company}`.trim(),
    '',
    'Merci,',
  ]

  const subject = encodeURIComponent('Billetterie — demande d’information (EventFlow Abidjan 2026)')
  const body = encodeURIComponent(lines.filter(Boolean).join('\n'))
  return `mailto:${EVENT.email}?subject=${subject}&body=${body}`
})

function sendInterest() {
  interestSent.value = true
  setTimeout(() => (interestSent.value = false), 4500)
}

const guarantees = [
  { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Paiement 100% sécurisé', desc: 'Vos données sont chiffrées via Stripe. Nous ne stockons aucune info bancaire.' },
  { icon: 'M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6', title: 'Remboursement garanti', desc: 'Remboursement intégral jusqu\'à 30 jours avant. 50% jusqu\'à J-15. Transfert gratuit après.' },
  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Confirmation instantanée', desc: 'Recevez vos billets par email immédiatement après le paiement. E-billet mobile accepté.' },
  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', title: 'Support dédié', desc: 'Une question ? Notre équipe répond en moins de 2h par email et sur les réseaux.' },
]

const included = [
  'Accès 3 jours complets au festival',
  'Pauses café, déjeuner & collations',
  'WiFi haut débit illimité',
  'Badge festival personnalisé',
  'Accès à l\'app mobile EventFlow',
  'Certificat de participation',
  'Sac & goodies de bienvenue',
  'Vestiaire gratuit',
]

const faqTickets = [
  { q: 'Puis-je acheter un billet pour une seule journée ?', a: 'Non, tous nos billets sont des pass 3 jours. C\'est un festival, pas une conf ! On veut que vous viviez l\'expérience complète.' },
  { q: 'Le billet est-il nominatif ?', a: 'Oui, chaque billet est nominatif pour des raisons de sécurité. Vous pouvez le transférer gratuitement à quelqu\'un d\'autre depuis votre espace participant, jusqu\'à 48h avant l\'événement.' },
  { q: 'Y a-t-il un tarif étudiant ?', a: 'Oui ! Contactez-nous avec votre carte étudiante pour obtenir un code promo -30% sur le pass Discovery. Offre limitée aux 200 premières demandes.' },
  { q: 'Quels moyens de paiement acceptez-vous ?', a: 'Carte bancaire (Visa, Mastercard, Amex), Apple Pay, Google Pay. Paiement en 3x sans frais disponible à partir de 200€ via Alma.' },
]

const openFaq = ref(null)
</script>

<template>
  <!-- HERO -->
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full mb-5">
        <span class="w-1.5 h-1.5 bg-accent rounded-full"></span>
        <p class="text-accent text-xs font-semibold tracking-wider uppercase">Billetterie — EventFlow Abidjan 2026</p>
      </div>
      <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-txt tracking-tight mb-6">Ta place,<br/>ton <span class="text-gradient">expérience</span>.</h1>
      <p class="text-txt-2 text-lg max-w-xl mb-4">Réserve ton accès à EventFlow Abidjan 2026 et laisse-nous te guider vers la meilleure formule. Zéro friction, une expérience premium du premier message au dernier concert.</p>
      <p class="text-txt-3 text-sm max-w-xl mb-10">Billetterie des autres événements (Dakar, Accra, etc.) disponible sur chaque <router-link to="/evenements" class="text-accent font-medium hover:underline">page d'événement</router-link>.</p>

      <!-- Trust signals -->
      <div class="flex flex-wrap gap-6 text-sm text-txt-3">
        <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>5 000+ billets vendus en 2025</span>
        <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>Remboursement garanti</span>
        <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>Paiement sécurisé Stripe</span>
      </div>
    </div>
  </section>

  <!-- PASSES (sans tarifs) -->
  <section class="pb-20 bg-surface">
    <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div class="lg:col-span-2">
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Choisir son expérience</p>
          <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-5">Des pass pensés comme des parcours.</h2>
          <p class="text-txt-2 leading-relaxed mb-7">Au lieu d’une grille de tarifs, on t’oriente vers la formule la plus adaptée (solo, équipe, entreprise, étudiant). Tu reçois une réponse rapide avec les options et les prochaines étapes.</p>

          <div class="bg-surface-card border border-border rounded-2xl p-6">
            <div class="flex items-center justify-between gap-4 mb-5">
              <div>
                <p class="text-txt font-bold">Préinscription express</p>
                <p class="text-txt-3 text-sm">On te recontacte avec la meilleure option.</p>
              </div>
              <div class="shrink-0 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-accent">Réponse &lt; 2h</div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input v-model="interest.firstName" placeholder="Prénom" class="px-4 py-3 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <input v-model="interest.lastName" placeholder="Nom" class="px-4 py-3 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <input v-model="interest.email" placeholder="Email" class="px-4 py-3 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <input v-model="interest.phone" placeholder="Téléphone" class="px-4 py-3 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <input v-model="interest.company" placeholder="Organisation (optionnel)" class="sm:col-span-2 px-4 py-3 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
            </div>

            <div class="mt-4 flex flex-col sm:flex-row gap-3">
              <a :href="interestMailto" @click="sendInterest" class="flex-1 py-3.5 bg-accent text-white font-bold rounded-lg hover:bg-accent-dark transition-colors text-center">Envoyer la demande</a>
              <router-link to="/contact" class="flex-1 py-3.5 border border-border bg-surface-hover text-txt font-semibold rounded-lg hover:border-accent/30 hover:text-accent transition-colors text-center">Parler à l’équipe</router-link>
            </div>

            <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-200" leave-to-class="opacity-0">
              <p v-if="interestSent" class="mt-4 text-accent text-xs font-semibold flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                Parfait — ton message est prêt à être envoyé.
              </p>
            </Transition>
          </div>
        </div>

        <div class="lg:col-span-3">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div v-for="t in TICKETS" :key="t.id" :class="['relative bg-surface-card border rounded-2xl p-7 transition-all duration-500 hover-lift', t.popular ? 'border-accent shadow-lg shadow-accent/5' : 'border-border']">
              <div v-if="t.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-wider rounded-full">Recommandé</div>
              <div class="mb-6">
                <h3 class="text-txt font-black text-xl mb-1">{{ t.name }}</h3>
                <p class="text-txt-3 text-sm">{{ t.description }}</p>
              </div>
              <ul class="space-y-2.5 mb-7">
                <li v-for="f in t.features" :key="f" class="flex items-start gap-2.5">
                  <svg class="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  <span class="text-txt-2 text-sm">{{ f }}</span>
                </li>
              </ul>
              <router-link to="/contact" :class="['w-full inline-flex items-center justify-center py-3 rounded-lg font-semibold text-sm transition-all', t.popular ? 'bg-accent text-white hover:bg-accent-dark' : 'bg-surface-hover text-txt border border-border hover:border-accent/30 hover:text-accent']">
                Choisir ce pass
              </router-link>
              <p class="mt-3 text-[11px] text-txt-3 text-center">Équipe, étudiant, groupe : on adapte.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- WHAT'S INCLUDED -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div ref="r2" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Inclus dans tous les pass</p>
          <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-6">On a pensé à tout.</h2>
          <p class="text-txt-2 leading-relaxed">Quel que soit ton pass, tu profites de l'essentiel. Pas de surprise, pas de coût caché. L'expérience premium commence dès l'entrée.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div v-for="item in included" :key="item" class="flex items-center gap-3 bg-surface-card border border-border rounded-xl p-4">
            <div class="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
              <svg class="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
            </div>
            <span class="text-txt-2 text-sm">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- GUARANTEES -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r3" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Garanties</p>
      <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-10">Achetez en confiance</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="g in guarantees" :key="g.title" class="bg-surface-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-colors">
          <div class="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" :d="g.icon" /></svg>
          </div>
          <h3 class="text-txt font-bold text-sm mb-2">{{ g.title }}</h3>
          <p class="text-txt-3 text-sm leading-relaxed">{{ g.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIAL -->
  <section class="py-20 bg-surface-2 border-t border-border">
    <div class="max-w-3xl mx-auto px-6 lg:px-10 text-center">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-6">Témoignage</p>
      <p class="text-txt text-xl sm:text-2xl font-medium leading-relaxed mb-6">"{{ TESTIMONIALS[0].text }}"</p>
      <div class="flex items-center justify-center gap-3">
        <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent text-xs font-bold">{{ TESTIMONIALS[0].avatar }}</div>
        <div class="text-left"><p class="text-txt text-sm font-semibold">{{ TESTIMONIALS[0].name }}</p><p class="text-txt-3 text-xs">{{ TESTIMONIALS[0].role }}, {{ TESTIMONIALS[0].company }}</p></div>
      </div>
    </div>
  </section>

  <!-- TICKETS FAQ -->
  <section class="py-20 bg-surface border-t border-border">
    <div ref="r4" :class="['max-w-3xl mx-auto px-6 lg:px-10 transition-all duration-700', v4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">FAQ Billetterie</p>
      <h2 class="text-3xl font-black text-txt tracking-tight mb-10">Questions fréquentes</h2>
      <div class="space-y-2">
        <div v-for="(q, i) in faqTickets" :key="i" :class="['border rounded-xl transition-all', openFaq === i ? 'border-accent/20 bg-accent/2' : 'border-border']">
          <button @click="openFaq = openFaq === i ? null : i" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4">
            <span class="text-txt text-sm font-medium">{{ q.q }}</span>
            <svg :class="['w-4 h-4 shrink-0 text-txt-3 transition-transform', openFaq === i ? 'rotate-180 text-accent' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          <Transition enter-active-class="transition-all duration-300 overflow-hidden" enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-40 opacity-100" leave-active-class="transition-all duration-200 overflow-hidden" leave-from-class="max-h-40 opacity-100" leave-to-class="max-h-0 opacity-0">
            <div v-if="openFaq === i" class="px-6 pb-4"><p class="text-txt-2 text-sm leading-relaxed">{{ q.a }}</p></div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

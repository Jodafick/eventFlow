<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { EVENTS_LIST, SPEAKERS, SCHEDULE } from '../data/event.js'
import { useCountdown } from '../composables/useCountdown.js'
import { useIntersectionObserver } from '../composables/useIntersectionObserver.js'

const route = useRoute()
const ev = computed(() => EVENTS_LIST.find(e => e.id === Number(route.params.id)))
const others = computed(() => EVENTS_LIST.filter(e => e.id !== Number(route.params.id)).slice(0, 3))
const { days, hours, minutes, seconds } = useCountdown('2026-09-15')
const cd = [
  { get v() { return days.value }, l: 'J' },
  { get v() { return hours.value }, l: 'H' },
  { get v() { return minutes.value }, l: 'M' },
  { get v() { return seconds.value }, l: 'S' },
]

const { target: r1, isVisible: v1 } = useIntersectionObserver()
const { target: r2, isVisible: v2 } = useIntersectionObserver()
const { target: r3, isVisible: v3 } = useIntersectionObserver()
const { target: r4, isVisible: v4 } = useIntersectionObserver()

const activeDay = ref(0)
const speakers4 = SPEAKERS.slice(0, 4)
const copied = ref(false)

// ==========================================
// TICKET PURCHASE — scoped to THIS event
// ==========================================
const cart = ref([])
const showCheckout = ref(false)
const step = ref(1)
const done = ref(false)
const form = ref({ firstName: '', lastName: '', email: '', phone: '', paymentMethod: 'card', card: '', exp: '', cvv: '', mobileNumber: '' })
const orderNumber = ref('')

const isFree = computed(() => ev.value?.tickets?.every(t => t.price === 0))

function addTicket(t) {
  const x = cart.value.find(c => c.id === t.id)
  if (x) x.qty++
  else cart.value.push({ ...t, qty: 1 })
}
function subTicket(id) {
  const x = cart.value.find(c => c.id === id)
  if (x && x.qty > 1) x.qty--
  else cart.value = cart.value.filter(c => c.id !== id)
}
function delTicket(id) {
  cart.value = cart.value.filter(c => c.id !== id)
}
const total = computed(() => cart.value.reduce((s, i) => s + i.price * i.qty, 0))
const count = computed(() => cart.value.reduce((s, i) => s + i.qty, 0))

function openCheckout() {
  if (count.value > 0) {
    showCheckout.value = true
    step.value = 1
  }
}
function next() { if (step.value < 3) step.value++ }
function prev() { if (step.value > 1) step.value-- }

function completeOrder() {
  orderNumber.value = `EF-${String(ev.value.id).padStart(2, '0')}-${Math.floor(Math.random() * 100000)}`
  step.value = 3
}

function close() {
  done.value = count.value === 0
  showCheckout.value = false
  cart.value = []
  form.value = { firstName: '', lastName: '', email: '', phone: '', paymentMethod: 'card', card: '', exp: '', cvv: '', mobileNumber: '' }
  if (done.value) setTimeout(() => { done.value = false }, 4000)
}

function scrollToTickets() {
  document.getElementById('tickets-section')?.scrollIntoView({ behavior: 'smooth' })
}

function share(platform) {
  const url = window.location.href
  const text = `${ev.value.title} — ${ev.value.subtitle}`
  const encoded = encodeURIComponent(url)
  const encodedText = encodeURIComponent(text)

  if (platform === 'Copier') {
    navigator.clipboard.writeText(url).then(() => {
      copied.value = true
      setTimeout(() => { copied.value = false }, 2000)
    })
    return
  }

  const urls = {
    Twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encoded}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
    Email: `mailto:?subject=${encodedText}&body=${encodedText}%0A%0A${encoded}`,
  }
  window.open(urls[platform], '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div v-if="ev">
    <!-- HERO with image -->
    <section class="pt-28 pb-0 bg-surface">
      <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
        <router-link to="/evenements" class="inline-flex items-center gap-2 text-txt-3 hover:text-accent text-sm mb-8 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          Retour
        </router-link>
      </div>

      <div class="relative h-[400px] lg:h-[500px] overflow-hidden mb-12">
        <img :src="ev.image" :alt="ev.title" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-surface/20"></div>
        <div class="absolute inset-0 flex items-end">
          <div class="max-w-[1400px] mx-auto px-6 lg:px-10 pb-10 w-full">
            <div class="flex gap-2 mb-5">
              <span class="px-3 py-1 bg-black/50 backdrop-blur-sm border border-white/10 rounded-full text-white text-[10px] font-semibold uppercase tracking-wider">{{ ev.category }}</span>
              <span v-if="ev.featured" class="px-3 py-1 bg-accent text-white rounded-full text-[10px] font-bold uppercase tracking-wider">Featured</span>
            </div>
            <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight mb-3" style="text-shadow: 0 2px 20px rgba(0,0,0,0.5);">{{ ev.title }}</h1>
            <p class="text-white/90 text-xl" style="text-shadow: 0 2px 10px rgba(0,0,0,0.5);">{{ ev.subtitle }}</p>
          </div>
        </div>
      </div>

      <div class="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div class="lg:col-span-2">
            <div class="flex flex-wrap gap-6 text-sm text-txt-2">
              <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>{{ ev.date }}</span>
              <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{{ ev.time }}</span>
              <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>{{ ev.location }}</span>
              <span class="flex items-center gap-2"><svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>{{ ev.attendees.toLocaleString() }} attendus</span>
            </div>
          </div>

          <div class="bg-surface-card border border-border rounded-2xl p-6">
            <div class="grid grid-cols-4 gap-2 mb-5">
              <div v-for="item in cd" :key="item.l" class="text-center bg-surface-hover rounded-lg py-2">
                <div class="text-xl font-black text-accent tabular-nums">{{ String(item.v).padStart(2, '0') }}</div>
                <div class="text-[9px] text-txt-3 uppercase">{{ item.l }}</div>
              </div>
            </div>
            <p class="text-center text-2xl font-black text-txt mb-1">{{ ev.price }}</p>
            <p class="text-center text-xs text-txt-3 mb-5">Places limitées</p>
            <button @click="scrollToTickets" class="block w-full py-3.5 bg-accent text-white text-center font-semibold text-sm rounded-lg hover:bg-accent-dark transition-colors">
              {{ isFree ? 'S\'inscrire gratuitement' : 'Réserver maintenant' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-20 bg-surface-2 border-t border-border">
      <div ref="r1" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div class="lg:col-span-2 space-y-10">
            <div>
              <h2 class="text-2xl font-bold text-txt mb-4">À propos</h2>
              <p class="text-txt-2 leading-relaxed mb-4">{{ ev.description }}</p>
              <p class="text-txt-3 leading-relaxed">Que vous soyez débutant ou expert, cet événement est conçu pour vous inspirer, vous former et vous connecter avec les talents les plus brillants de l'écosystème.</p>
            </div>
            <div>
              <h3 class="text-sm font-bold text-txt uppercase tracking-wider mb-4">Thématiques</h3>
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in ev.tags" :key="tag" class="px-4 py-2 bg-accent/5 text-accent text-sm font-medium rounded-lg border border-accent/10">{{ tag }}</span>
              </div>
            </div>
            <div v-if="ev.lineup">
              <h3 class="text-sm font-bold text-txt uppercase tracking-wider mb-4">Line-up</h3>
              <p class="text-txt-2 text-sm">{{ ev.lineup }}</p>
            </div>
          </div>
          <div class="space-y-5">
            <div class="bg-surface-card border border-border rounded-2xl p-6">
              <h3 class="font-bold text-txt text-sm mb-4">Infos pratiques</h3>
              <div class="space-y-4 text-sm">
                <div><p class="text-txt-3 text-xs uppercase tracking-wider">Date</p><p class="text-txt font-medium">{{ ev.date }}</p></div>
                <div><p class="text-txt-3 text-xs uppercase tracking-wider">Horaires</p><p class="text-txt font-medium">{{ ev.time }}</p></div>
                <div><p class="text-txt-3 text-xs uppercase tracking-wider">Lieu</p><p class="text-txt font-medium">{{ ev.location }}</p></div>
                <div><p class="text-txt-3 text-xs uppercase tracking-wider">Langues</p><p class="text-txt font-medium">Français / Anglais</p></div>
              </div>
            </div>
            <div class="bg-surface-card border border-border rounded-2xl p-6">
              <h3 class="font-bold text-txt text-sm mb-4">Partager</h3>
              <div class="grid grid-cols-2 gap-2">
                <button v-for="n in ['Twitter', 'LinkedIn', 'Email', 'Copier']" :key="n" @click="share(n)" class="py-2.5 bg-surface-hover rounded-lg text-txt-3 text-xs font-medium hover:text-accent hover:bg-accent/5 transition-colors">{{ n === 'Copier' && copied ? '✓ Copié' : n }}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================== -->
    <!-- TICKETS SECTION — purchase flow -->
    <!-- ============================== -->
    <section id="tickets-section" class="py-20 bg-surface border-t border-border scroll-mt-20">
      <div ref="r4" :class="['max-w-5xl mx-auto px-6 lg:px-10 transition-all duration-700', v4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
        <div class="mb-12">
          <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Billetterie</p>
          <h2 class="text-3xl sm:text-4xl font-black text-txt tracking-tight mb-3">
            {{ isFree ? 'Inscription à l\'événement' : 'Réserve ta place' }}
          </h2>
          <p class="text-txt-2">
            <template v-if="isFree">Cet événement est gratuit sur inscription. Choisis ton type de participation.</template>
            <template v-else>Choisis le pass qui te correspond. Paiement sécurisé par Stripe, Orange Money, MTN Mobile Money ou Wave.</template>
          </p>
        </div>

        <!-- Ticket cards -->
        <div :class="['grid gap-5 mb-10', ev.tickets.length === 2 ? 'md:grid-cols-2 max-w-3xl' : 'md:grid-cols-3']">
          <div v-for="t in ev.tickets" :key="t.id" :class="['relative bg-surface-card border rounded-2xl p-7 transition-all duration-500 hover-lift', t.popular ? 'border-accent shadow-lg shadow-accent/5' : 'border-border']">
            <div v-if="t.popular" class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-wider rounded-full">Populaire</div>
            <div class="text-center mb-6">
              <h3 class="text-txt font-bold text-lg mb-1">{{ t.name }}</h3>
              <p class="text-txt-3 text-xs mb-4">{{ t.description }}</p>
              <p v-if="t.price === 0" class="text-3xl font-black text-accent">Gratuit</p>
              <p v-else class="text-3xl font-black text-txt">{{ t.price.toLocaleString() }}<span class="text-base text-txt-3 font-medium ml-1">{{ t.currency }}</span></p>
              <p class="text-[10px] text-txt-3 mt-1">{{ t.remaining }} places restantes</p>
            </div>
            <ul class="space-y-2 mb-6">
              <li v-for="f in t.features" :key="f" class="flex items-start gap-2">
                <svg class="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <span class="text-txt-2 text-sm">{{ f }}</span>
              </li>
            </ul>
            <button @click="addTicket(t)" :class="['w-full py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer', t.popular ? 'bg-accent text-white hover:bg-accent-dark cursor-pointer' : 'bg-surface-hover text-txt border border-border hover:border-accent/30 hover:text-accent cursor-pointer']">
              {{ t.price === 0 ? 'Ajouter' : 'Ajouter au panier' }}
            </button>
          </div>
        </div>

        <!-- Cart -->
        <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0 translate-y-4" enter-to-class="opacity-100">
          <div v-if="cart.length" class="max-w-xl mx-auto bg-surface-card border border-accent/30 rounded-2xl overflow-hidden shadow-lg shadow-accent/5">
            <div class="px-6 py-4 border-b border-border flex items-center justify-between bg-accent/5">
              <h3 class="text-txt font-bold text-sm">Panier ({{ count }} billet{{ count > 1 ? 's' : '' }})</h3>
              <span class="text-accent font-black text-lg">{{ total === 0 ? 'Gratuit' : `${total.toLocaleString()} FCFA` }}</span>
            </div>
            <div class="p-6 space-y-3">
              <div v-for="item in cart" :key="item.id" class="flex items-center justify-between">
                <div>
                  <p class="text-txt text-sm font-medium">{{ item.name }}</p>
                  <p class="text-txt-3 text-xs">{{ item.price === 0 ? 'Gratuit' : `${item.price.toLocaleString()} FCFA` }} × {{ item.qty }}</p>
                </div>
                <div class="flex items-center gap-2">
                  <button @click="subTicket(item.id)" class="w-7 h-7 bg-surface-hover rounded text-txt-3 hover:text-accent text-xs">−</button>
                  <span class="text-txt text-sm font-medium w-5 text-center">{{ item.qty }}</span>
                  <button @click="addTicket(item)" class="w-7 h-7 bg-surface-hover rounded text-txt-3 hover:text-accent text-xs">+</button>
                  <button @click="delTicket(item.id)" class="ml-2 text-txt-3 hover:text-red-500" aria-label="Retirer"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                </div>
              </div>
              <button @click="openCheckout" class="w-full py-3.5 bg-accent text-white font-bold rounded-lg hover:bg-accent-dark transition-colors mt-4">
                {{ total === 0 ? 'Finaliser l\'inscription gratuite' : `Payer ${total.toLocaleString()} FCFA` }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <!-- Schedule preview -->
    <section class="py-20 bg-surface-2 border-t border-border">
      <div ref="r2" :class="['max-w-4xl mx-auto px-6 lg:px-10 transition-all duration-700', v2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
        <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Programme</p>
        <h2 class="text-3xl font-black text-txt tracking-tight mb-10">Aperçu du programme</h2>

        <div class="flex gap-2 mb-8">
          <button v-for="(d, i) in SCHEDULE" :key="i" @click="activeDay = i" :class="['px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all', activeDay === i ? 'bg-accent text-white' : 'text-txt-3 hover:text-txt bg-surface-hover']">{{ d.day }}</button>
        </div>

        <div class="space-y-2">
          <div v-for="(e, i) in SCHEDULE[activeDay].events.slice(0, 6)" :key="i" :class="['flex gap-5 p-4 rounded-xl transition-colors', e.type === 'break' ? 'opacity-50' : 'bg-surface-card border border-border hover:border-accent/20']">
            <span :class="['text-sm font-bold tabular-nums shrink-0 w-12', e.type === 'break' ? 'text-txt-3' : 'text-accent']">{{ e.time }}</span>
            <div>
              <p :class="['text-sm font-medium', e.type === 'break' ? 'text-txt-3' : 'text-txt']">{{ e.title }}</p>
              <p v-if="e.speaker" class="text-xs text-txt-3 mt-0.5">{{ e.speaker }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related -->
    <section class="py-20 bg-surface border-t border-border">
      <div ref="r3" :class="['max-w-[1400px] mx-auto px-6 lg:px-10 transition-all duration-700', v3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']">
        <h2 class="text-2xl font-black text-txt tracking-tight mb-10">Événements similaires</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <router-link v-for="o in others" :key="o.id" :to="`/evenements/${o.id}`" class="group bg-surface-card border border-border rounded-2xl overflow-hidden hover:border-accent/20 transition-all hover-lift">
            <div class="h-36 bg-accent/5 relative overflow-hidden">
              <img :src="o.image" :alt="o.title" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            <div class="p-5">
              <h3 class="text-txt font-bold group-hover:text-accent transition-colors">{{ o.title }}</h3>
              <p class="text-txt-3 text-xs mt-1">{{ o.date }} — {{ o.location }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="min-h-screen flex items-center justify-center bg-surface pt-20">
    <div class="text-center">
      <h1 class="text-7xl font-black text-accent mb-4">404</h1>
      <p class="text-txt-2 mb-6">Événement introuvable</p>
      <router-link to="/evenements" class="px-6 py-3 bg-accent text-white rounded-lg font-semibold text-sm">Voir tous les événements</router-link>
    </div>
  </div>

  <!-- CHECKOUT MODAL -->
  <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100" leave-active-class="transition-all duration-200" leave-from-class="opacity-100" leave-to-class="opacity-0">
    <div v-if="showCheckout && ev" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-surface-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 class="text-txt font-bold text-sm">{{ ev.title }}</h3>
            <p class="text-txt-3 text-xs mt-0.5">Étape {{ step }} / 3</p>
          </div>
          <button @click="close" class="text-txt-3 hover:text-txt" aria-label="Fermer">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div class="flex gap-1 px-6 pt-4">
          <div v-for="s in 3" :key="s" :class="['flex-1 h-1 rounded-full transition-all', step >= s ? 'bg-accent' : 'bg-surface-hover']"></div>
        </div>

        <div class="p-6">
          <!-- Step 1: Info -->
          <div v-if="step === 1" class="space-y-4">
            <h4 class="text-txt font-semibold">Tes informations</h4>
            <div class="grid grid-cols-2 gap-3">
              <input v-model="form.firstName" placeholder="Prénom" class="px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <input v-model="form.lastName" placeholder="Nom" class="px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
            </div>
            <input v-model="form.email" type="email" placeholder="Email" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
            <input v-model="form.phone" type="tel" placeholder="Téléphone (+225...)" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />

            <!-- Récap -->
            <div class="bg-surface-hover rounded-lg p-4 text-sm">
              <p class="text-txt-3 text-xs uppercase tracking-wider mb-2">Récapitulatif</p>
              <div v-for="i in cart" :key="i.id" class="flex justify-between text-xs mb-1">
                <span class="text-txt-2">{{ i.name }} × {{ i.qty }}</span>
                <span class="text-txt font-medium">{{ i.price === 0 ? 'Gratuit' : `${(i.price * i.qty).toLocaleString()} FCFA` }}</span>
              </div>
              <div class="flex justify-between pt-2 mt-2 border-t border-border">
                <span class="text-txt font-bold">Total</span>
                <span class="text-accent font-black">{{ total === 0 ? 'Gratuit' : `${total.toLocaleString()} FCFA` }}</span>
              </div>
            </div>

            <button @click="total === 0 ? completeOrder() : next()" :disabled="!form.firstName || !form.lastName || !form.email" class="w-full py-3 bg-accent text-white font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed">
              {{ total === 0 ? 'Finaliser l\'inscription' : 'Continuer vers le paiement' }}
            </button>
          </div>

          <!-- Step 2: Payment -->
          <div v-if="step === 2" class="space-y-4">
            <h4 class="text-txt font-semibold">Méthode de paiement</h4>

            <!-- Payment methods -->
            <div class="grid grid-cols-2 gap-2">
              <button v-for="m in [{ k: 'card', l: 'Carte', s: 'Visa · MC' }, { k: 'orange', l: 'Orange Money', s: 'OM' }, { k: 'mtn', l: 'MTN MoMo', s: 'MTN' }, { k: 'wave', l: 'Wave', s: 'Wave' }]" :key="m.k" @click="form.paymentMethod = m.k" :class="['p-3 rounded-lg border text-left transition-all', form.paymentMethod === m.k ? 'border-accent bg-accent/5' : 'border-border hover:border-border-2']">
                <p :class="['font-semibold text-sm', form.paymentMethod === m.k ? 'text-accent' : 'text-txt']">{{ m.l }}</p>
                <p class="text-txt-3 text-xs">{{ m.s }}</p>
              </button>
            </div>

            <!-- Card fields -->
            <div v-if="form.paymentMethod === 'card'" class="space-y-3 pt-2">
              <input v-model="form.card" placeholder="Numéro de carte" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <div class="grid grid-cols-2 gap-3">
                <input v-model="form.exp" placeholder="MM/AA" class="px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
                <input v-model="form.cvv" placeholder="CVV" class="px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              </div>
            </div>

            <!-- Mobile money fields -->
            <div v-else class="pt-2">
              <input v-model="form.mobileNumber" type="tel" :placeholder="`Numéro ${form.paymentMethod === 'orange' ? 'Orange Money' : form.paymentMethod === 'mtn' ? 'MTN MoMo' : 'Wave'}`" class="w-full px-4 py-2.5 bg-surface-hover border border-border rounded-lg text-sm text-txt placeholder-txt-3 focus:outline-none focus:border-accent/40" />
              <p class="text-txt-3 text-xs mt-2">Tu recevras une notification pour confirmer le paiement sur ton téléphone.</p>
            </div>

            <div class="bg-surface-hover rounded-lg p-4 text-sm">
              <div class="flex justify-between mb-1"><span class="text-txt-3">Sous-total</span><span class="text-txt">{{ total.toLocaleString() }} FCFA</span></div>
              <div class="flex justify-between mb-1"><span class="text-txt-3">Frais de service</span><span class="text-txt">Gratuit</span></div>
              <div class="flex justify-between pt-2 border-t border-border"><span class="text-txt font-bold">Total</span><span class="text-accent font-black">{{ total.toLocaleString() }} FCFA</span></div>
            </div>

            <div class="flex gap-3">
              <button @click="prev" class="flex-1 py-3 border border-border text-txt-2 rounded-lg font-medium hover:border-border-2">Retour</button>
              <button @click="completeOrder" class="flex-1 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-dark transition-colors">Confirmer le paiement</button>
            </div>
          </div>

          <!-- Step 3: Confirmation -->
          <div v-if="step === 3" class="text-center py-8">
            <div class="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-5">
              <svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h4 class="text-xl font-bold text-txt mb-2">{{ total === 0 ? 'Inscription confirmée !' : 'Paiement réussi !' }}</h4>
            <p class="text-txt-2 text-sm mb-2">Tes billets pour <strong>{{ ev.title }}</strong> ont été envoyés à <strong>{{ form.email }}</strong>.</p>
            <p class="text-txt-3 text-xs mb-6">Numéro de commande : <span class="font-mono text-accent">{{ orderNumber }}</span></p>
            <button @click="close" class="px-6 py-3 bg-accent text-white rounded-lg font-semibold text-sm">Parfait, merci !</button>
          </div>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Success toast -->
  <Transition enter-active-class="transition-all duration-500" enter-from-class="opacity-0 translate-y-10" leave-active-class="transition-all duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0 translate-y-10">
    <div v-if="done" class="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-accent text-white rounded-full shadow-lg font-semibold text-sm flex items-center gap-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
      Billets réservés pour {{ ev?.title }} !
    </div>
  </Transition>
</template>

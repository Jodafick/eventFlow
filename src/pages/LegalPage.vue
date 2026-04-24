<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { GROUPE_PRESTIGE } from '../data/event.js'

const route = useRoute()

const pages = {
  'mentions-legales': {
    title: 'Mentions légales',
    sections: [
      { h: 'Éditeur du site', c: `Le site eventflow.africa est édité par ${GROUPE_PRESTIGE.name}, société basée à ${GROUPE_PRESTIGE.address}. Capital social : 50 000 000 FCFA. RCCM : CI-ABJ-03-2026-B12-03847. N° de TVA : CI-2026-0384725-A.` },
      { h: 'Directeur de la publication', c: 'Kouamé Asante, CEO de Groupe Prestige.' },
      { h: 'Hébergement', c: 'Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Serveurs basés dans la région AWS eu-west-3 (Paris).' },
      { h: 'Propriété intellectuelle', c: 'L\'ensemble des contenus présents sur ce site (textes, images, vidéos, logos, graphismes) est la propriété exclusive de Groupe Prestige ou de ses partenaires. Toute reproduction, représentation ou exploitation, totale ou partielle, sans autorisation écrite préalable est strictement interdite.' },
      { h: 'Données personnelles', c: 'Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi ivoirienne n° 2013-450 relative à la protection des données à caractère personnel, vous disposez d\'un droit d\'accès, de rectification et de suppression de vos données. Pour exercer ce droit, contactez dpo@groupe-prestige.africa.' },
      { h: 'Cookies', c: 'Le site utilise des cookies à des fins statistiques et d\'amélioration de l\'expérience utilisateur. Vous pouvez gérer vos préférences dans les paramètres de votre navigateur.' },
      { h: 'Contact', c: `Pour toute question : ${GROUPE_PRESTIGE.email} — ${GROUPE_PRESTIGE.phone}` },
    ],
  },
  'cgv': {
    title: 'Conditions Générales de Vente',
    sections: [
      { h: 'Article 1 — Objet', c: 'Les présentes conditions générales régissent la vente des billets pour les événements organisés par Groupe Prestige, notamment le festival EventFlow 2026.' },
      { h: 'Article 2 — Acceptation', c: 'Toute commande implique l\'acceptation sans réserve des présentes conditions générales de vente.' },
      { h: 'Article 3 — Prix', c: 'Les prix sont indiqués en Francs CFA (FCFA), toutes taxes comprises. Groupe Prestige se réserve le droit de modifier les prix à tout moment, les billets étant facturés sur la base des tarifs en vigueur au moment de l\'achat.' },
      { h: 'Article 4 — Paiement', c: 'Le paiement s\'effectue par carte bancaire (Visa, Mastercard), Orange Money, MTN Mobile Money, Wave ou virement bancaire. Les transactions sont sécurisées via Stripe et CinetPay.' },
      { h: 'Article 5 — Remboursement', c: 'Remboursement intégral jusqu\'à 30 jours avant l\'événement. Remboursement à 50% entre 30 et 15 jours. Au-delà, le billet est transférable à une autre personne via l\'espace participant.' },
      { h: 'Article 6 — Annulation', c: 'En cas d\'annulation de l\'événement par Groupe Prestige, les billets seront remboursés intégralement dans un délai de 30 jours.' },
      { h: 'Article 7 — Responsabilité', c: 'Groupe Prestige met tout en œuvre pour assurer le bon déroulement des événements. Sa responsabilité est limitée au montant du billet acheté.' },
      { h: 'Article 8 — Droit applicable', c: 'Les présentes CGV sont régies par le droit ivoirien. Tout litige relève de la compétence des tribunaux d\'Abidjan.' },
    ],
  },
  'confidentialite': {
    title: 'Politique de confidentialité',
    sections: [
      { h: 'Collecte des données', c: 'Nous collectons uniquement les données nécessaires au bon fonctionnement du service : nom, prénom, email, numéro de téléphone et entreprise (optionnel). Les données de paiement sont traitées directement par nos prestataires (Stripe, CinetPay) et ne sont jamais stockées sur nos serveurs.' },
      { h: 'Utilisation', c: 'Vos données sont utilisées exclusivement pour : la gestion de votre inscription, l\'envoi des billets, les communications relatives à l\'événement, et les newsletters (avec votre accord explicite).' },
      { h: 'Conservation', c: 'Vos données sont conservées pendant 3 ans après votre dernière interaction avec nos services, puis automatiquement supprimées de nos bases.' },
      { h: 'Partage', c: 'Nous ne vendons, ne louons et ne partageons jamais vos données avec des tiers à des fins commerciales. Certaines données peuvent être transmises à nos prestataires techniques (hébergement, paiement) sous contrat de confidentialité strict.' },
      { h: 'Vos droits', c: 'Conformément au RGPD et à la loi ivoirienne 2013-450, vous disposez d\'un droit d\'accès, de rectification, de suppression, de portabilité et d\'opposition sur vos données. Contactez dpo@groupe-prestige.africa pour exercer ces droits.' },
      { h: 'Cookies', c: 'Nous utilisons des cookies techniques (nécessaires au fonctionnement), analytiques (Google Analytics avec anonymisation IP) et fonctionnels (préférences utilisateur). Aucun cookie publicitaire n\'est déposé sans votre consentement.' },
    ],
  },
  'cookies': {
    title: 'Politique de cookies',
    sections: [
      { h: 'Qu\'est-ce qu\'un cookie ?', c: 'Un cookie est un petit fichier texte déposé sur votre appareil lors de votre visite sur un site. Il permet au site de mémoriser vos actions et préférences pendant une durée déterminée.' },
      { h: 'Cookies techniques', c: 'Ces cookies sont strictement nécessaires au fonctionnement du site (session, panier, préférences de thème dark/light). Ils ne peuvent pas être désactivés.' },
      { h: 'Cookies analytiques', c: 'Nous utilisons Google Analytics 4 (avec anonymisation IP) et Plausible Analytics pour comprendre comment les visiteurs utilisent notre site. Ces données sont agrégées et anonymes.' },
      { h: 'Cookies fonctionnels', c: 'Ils permettent de mémoriser vos préférences : langue, thème sombre/clair, filtres de recherche. Durée : 1 an maximum.' },
      { h: 'Gestion de vos préférences', c: 'Vous pouvez accepter, refuser ou personnaliser vos préférences à tout moment via le bandeau cookies en bas de page, ou dans les paramètres de votre navigateur.' },
      { h: 'Durée', c: 'Les cookies sont conservés pour une durée maximale de 13 mois, conformément aux recommandations de la CNIL.' },
    ],
  },
}

const current = computed(() => pages[route.meta.key] || pages['mentions-legales'])
</script>

<template>
  <section class="pt-32 pb-20 bg-surface">
    <div class="max-w-3xl mx-auto px-6 lg:px-10">
      <p class="text-accent text-xs font-semibold tracking-[0.3em] uppercase mb-4">Légal</p>
      <h1 class="text-4xl sm:text-5xl font-black text-txt tracking-tight mb-6">{{ current.title }}</h1>
      <p class="text-txt-3 text-sm">Dernière mise à jour : 15 janvier 2026</p>
    </div>
  </section>

  <section class="pb-28 bg-surface">
    <div class="max-w-3xl mx-auto px-6 lg:px-10">
      <div class="space-y-8">
        <div v-for="(section, i) in current.sections" :key="i" class="bg-surface-card border border-border rounded-2xl p-6">
          <h2 class="text-txt font-bold text-lg mb-3">{{ section.h }}</h2>
          <p class="text-txt-2 text-sm leading-relaxed">{{ section.c }}</p>
        </div>
      </div>

      <div class="mt-10 p-6 bg-accent/5 border border-accent/10 rounded-2xl">
        <p class="text-txt-2 text-sm">Une question sur ce document ? Contactez-nous à <a :href="`mailto:${GROUPE_PRESTIGE.email}`" class="text-accent font-semibold">{{ GROUPE_PRESTIGE.email }}</a></p>
      </div>
    </div>
  </section>
</template>

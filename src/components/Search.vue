<script setup>
import { useRoute } from 'vue-router'
import { ref, computed, watch } from 'vue'
import ProductCard from './ProductCard.vue'

const route = useRoute()
const search = ref(route.query.q || '')
watch(
  () => route.query.q,
  (newQ) => {
    search.value = newQ || ''
  },
)
const produits = ref([
  {
    id: 1,
    nom: 'Trench Camel ',
    prix: '250 dt',
    categories: ['Manteaux et Trenches'],
    description: 'TrencCoat en laine pure',
    image: '/images/trench1.jpeg',
  },
  {
    id: 2,
    nom: 'Jupe Midi ',
    prix: '120 dt',
    categories: ['Robes et Jupes'],
    description: 'Jupe classique élégante',
    image: '/images/jupe1.jpeg',
  },
  {
    id: 3,
    nom: 'Robe',
    prix: '220 dt',
    categories: ['Robes et jupes'],
    description: 'Robe coquette élégante',
    image: '/images/robe1.jpeg',
  },
  {
    id: 4,
    nom: 'Manteau Cachemire',
    prix: '350 dt',
    categories: ['Manteaux et Trenches'],
    description: 'Manteau en cachemire , élégance absolue',
    image: '/images/manteau1.jpeg',
  },
  {
    id: 5,
    nom: 'blouse en soie',
    prix: '80 dt',
    categories: ['Hauts'],
    description: 'Blouze modeste et raffinée',
    image: '/images/haut1.jpeg',
  },
  {
    id: 6,
    nom: 'Ensemble Tailleur',
    prix: '180 dt',
    categories: ['Ensembles'],
    description: 'Set deux-pièces élégant',
    image: '/images/set1.jpeg',
  },
  {
    id: 7,
    nom: 'bottines Cuir',
    prix: '280 dt',
    categories: ['Chaussures', 'Bottes et Bottines'],
    description: 'Bottines en cuir verni',
    image: '/images/boot1.jpeg',
  },
  {
    id: 8,
    nom: 'balerine Cuir',
    prix: '280 dt',
    categories: ['Chaussures', 'Ballerine'],
    description: 'Ballerine fine',
    image: '/images/ballerine1.jpeg',
  },
])
const resultats = computed(() =>
  produits.value.filter((p) => p.nom.toLowerCase().includes(search.value.toLowerCase())),
)
</script>
<template>
  <main class="dynamique">
    <h1>Résultats pour "{{ search }}"</h1>

    <p v-if="resultats.length === 0">Aucun Produit Trouvé</p>
    <div class="liste-produits">
      <ProductCard v-for="produit in resultats" :key="produit.id" :produit="produit" />
    </div>
  </main>
</template>

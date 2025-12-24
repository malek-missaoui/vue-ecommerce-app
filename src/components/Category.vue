<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'
import ProductCard from './ProductCard.vue'

const route = useRoute()
const categorie = route.params.nom

const produits = ref([
  {
    id: 1,
    nom: 'Trench Camel',
    prix: '250 dt',
    categories: ['Manteaux et Trenches'],
    description: 'TrencCoat en laine pure',
    image: '/images/trench1.jpeg',
  },
  {
    id: 2,
    nom: 'Jupe Midi',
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
])

const produitsFiltres = computed(() =>
  produits.value.filter((p) =>
    p.categories.some((c) => c.toLowerCase().includes(categorie.toLowerCase())),
  ),
)
</script>

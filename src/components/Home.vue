<script setup>
import Section from './Section.vue'
import ProductCard from './ProductCard.vue'
import { ref } from 'vue'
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
  {
    id: 4,
    nom: 'Manteau Cachemire',
    prix: '350 dt',
    categories: ['Manteaux et Trenches'],
    description: 'Manteau en cachemire, élégance absolue',
    image: '/images/manteau1.jpeg',
  },
  {
    id: 5,
    nom: 'Blouse en soie',
    prix: '80 dt',
    categories: ['Hauts'],
    description: 'Blouse modeste et raffinée',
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
])
const emit = defineEmits(['ajouter-panier'])

function ajouterAuPanier(produit) {
  emit('ajouter-panier', produit)
  alert('Produit ajouté au panier')
}
</script>
<template>
  <Section />

  <main class="dynamique">
    <div class="liste-produits">
      <ProductCard
        v-for="produit in produits"
        :key="produit.id"
        :produit="produit"
        @ajouter-panier="ajouterAuPanier"
      />
    </div>
  </main>
</template>
<style scoped>
.dynamique {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

.titre-principal {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 30px;
}

.massage1 {
  background: #f0f8ff;
  padding: 15px;
  text-align: center;
  border-radius: 8px;
  margin: 20px 0;
}

.massage2 {
  text-align: center;
  color: #666;
  margin-bottom: 30px;
}

.liste-produits {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  margin: 40px 0;
}

.carte-produit {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
}

.image-produit {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 6px;
}

.prix {
  font-weight: bold;
  color: #b8860b;
  font-size: 1.2rem;
}

.btn-ajouter {
  background: black;
  color: white;
  border: none;
  padding: 10px;
  width: 100%;
  border-radius: 5px;
  margin-top: 10px;
  cursor: pointer;
}

.controles-test {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
}

.test button {
  padding: 10px 15px;
  background: #555;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>

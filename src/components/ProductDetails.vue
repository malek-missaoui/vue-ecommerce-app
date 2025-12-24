<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

const route = useRoute()
const id = Number(route.params.id)

const produits = [
  {
    id: 1,
    nom: 'Trench Camel',
    prix: '250 dt',
    description: 'Trench en laine pure, élégant et chic',
    images: {
      Beige: '/images/trench1.jpeg',
      Marron: '/images/trench2.jpeg',
      Vert: '/images/trench3.jpeg',
    },

    couleurs: ['Beige', 'Marron', 'Vert'],
    tailles: ['36', '38', '40', '42'],
  },
  {
    id: 2,
    nom: 'Jupe Midi',
    prix: '120 dt',
    description: 'Jupe classique élégante',
    images: {
      Bleu: '/images/jupe1.jpeg',
      Gris: '/images/jupe2.jpeg',
    },
    couleurs: ['Bleu', 'Gris'],
    tailles: ['S', 'M', 'L'],
  },
  {
    id: 3,
    nom: 'Robe',
    prix: '220 dt',
    description: 'Robe coquette élégante',
    images: {
      Beige: '/images/robe1.jpeg',
      Rose: '/images/robe2.jpeg',
      Rouge: '/images/robe3.jpeg',
    },
    couleurs: ['Beige', 'Rose', 'Rouge'],
    tailles: ['S', 'M', 'L'],
  },
  {
    id: 4,
    nom: 'Manteau Cachemire',
    prix: '220 dt',
    description: 'Manteau en cachemire, élégance absolue',
    images: {
      Burgundy: '/images/manteau1.jpeg',
      Beige: '/images/manteau2.jpeg',
    },
    couleurs: ['Burgundy', 'Beige'],
    tailles: ['S', 'M', 'L'],
  },
  {
    id: 5,
    nom: 'Blouse en soie',
    prix: '80 dt',
    description: 'Blouse modeste et raffinée',
    images: '/images/haut1.jpeg',
    couleurs: ['choco'],
    tailles: ['S', 'M', 'L'],
  },
  {
    id: 6,
    nom: 'Ensemble Tailleur',
    prix: '180 dt',
    description: 'Set deux-pièces élégant',
    images: {
      Gris: '/images/set1.jpeg',
      Blanc_cassé: '/images/set2.jpeg',
    },
    couleurs: ['Gris', 'Blanc_cassé'],
    tailles: ['S', 'M', 'L'],
  },
]

const produit = ref(produits.find((p) => p.id === id))
const selectedColor = ref('Beige')
const selectedSize = ref(null)

const currentImage = computed(() => {
  return produit.value.images[selectedColor.value]
})

const emit = defineEmits(['ajouter-panier'])

function ajouterPanier() {
  emit('ajouter-panier', {
    ...produit.value,
    couleur: selectedColor.value,
    taille: selectedSize.value,
  })

  alert('Produit ajouté au panier')
}
</script>

<template>
  <div v-if="produit" class="details">
    <img :src="currentImage" class="details-img" />

    <div class="details-info">
      <h1>{{ produit.nom }}</h1>
      <p>{{ produit.description }}</p>
      <strong>{{ produit.prix }}</strong>

      <h3>COULEURS</h3>
      <ul>
        <li
          v-for="c in produit.couleurs"
          :key="c"
          @click="selectedColor = c"
          :style="{
            border: selectedColor === c ? '2px solid black' : '',
          }"
        >
          {{ c }}
        </li>
      </ul>

      <h3>TAILLES</h3>
      <ul>
        <li
          v-for="t in produit.tailles"
          :key="t"
          @click="selectedSize = t"
          :style="{
            border: selectedSize === t ? '2px solid black' : '',
          }"
        >
          {{ t }}
        </li>
      </ul>

      <button @click="ajouterPanier">Ajouter au panier</button>
    </div>
  </div>
</template>
<style scoped>
.details {
  max-width: 1200px;
  margin: 80px auto;
  padding: 0 24px;
  font-family: 'Georgia', serif;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
}

.details-img {
  width: 100%;
  border-radius: 12px;
  background: #f7f7f7;
}

.details-info h1 {
  font-size: 34px;
  margin-bottom: 12px;
  font-weight: 500;
}

.details-info p {
  color: #555;
  margin-bottom: 20px;
  line-height: 1.6;
}

.details-info strong {
  display: block;
  font-size: 26px;
  font-weight: 600;
  color: #b88a2b;
  margin-bottom: 30px;
}

.details-info h3 {
  margin-bottom: 10px;
  font-size: 16px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.details-info ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 14px;
  margin-bottom: 25px;
}

.details-info li {
  padding: 8px 14px;
  border: 1px solid #ccc;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

.details-info button {
  margin-top: 30px;
  width: 100%;
  padding: 16px;
  background: #000;
  color: #fff;
  border: none;
  font-size: 16px;
  letter-spacing: 1px;
  cursor: pointer;
  border-radius: 6px;
}

.details-info button:hover {
  background: #222;
}

@media (max-width: 900px) {
  .details {
    grid-template-columns: 1fr;
  }
}
</style>

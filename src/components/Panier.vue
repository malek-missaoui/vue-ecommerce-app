<script setup>
import { computed } from 'vue'

const props = defineProps({
  panier: Array,
})
const totalProduits = computed(() => props.panier.length)
</script>

<template>
  <main class="panier">
    <h1>Votre panier</h1>

    <p v-if="panier.length === 0">Votre panier est vide</p>

    <div v-else>
      <p>Total produits : {{ totalProduits }}</p>

      <div v-for="p in panier" :key="p.id">
        <h3>{{ p.nom }}</h3>
        <p>{{ p.prix }}</p>
      </div>
    </div>
  </main>
</template>
<style scoped>
.panier {
  max-width: 900px;
  margin: 80px auto;
  padding: 0 20px;
  font-family: 'Playfair Display', serif;
}

.panier h1 {
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 30px;
  text-align: center;
}

.panier p {
  text-align: center;
  color: #666;
  font-size: 16px;
}

.panier > div {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 14px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.panier > div > p {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 25px;
  color: #222;
  text-align: left;
}
</style>

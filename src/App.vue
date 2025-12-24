<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import { ref } from 'vue'

const panier = ref([])

function ajouterAuPanier(produit) {
  panier.value.push(produit)
}
</script>

<template>
  <Header />

  <router-view :panier="panier" @ajouter-panier="ajouterAuPanier" />
  <Footer />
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

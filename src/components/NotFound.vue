<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function goHome() {
  router.push('/acceuil')
}
</script>

<template>
  <main class="notfound">
    <h1>404</h1>
    <p>Page non trouvée</p>
    <button @click="goHome">Retour à l’accueil</button>
  </main>
</template>

<style scoped>
.notfound {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: 'Playfair Display', serif;
}

.notfound h1 {
  font-size: 80px;
  margin-bottom: 10px;
}

.notfound p {
  font-size: 18px;
  color: #666;
  margin-bottom: 25px;
}

.notfound button {
  padding: 12px 30px;
  background: black;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 30px;
}
</style>

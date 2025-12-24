<script setup>
import image from '@/assets/image.jpeg'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const showSearch = ref(false)
const keyword = ref('')
const router = useRouter()

function lancerRecherche() {
  if (keyword.value.trim() !== '') {
    router.push({
      path: '/search',
      query: { q: keyword.value },
    })
    showSearch.value = false
  }
}
</script>

<template>
  <header>
    <div class="bande">
      <p>Livraison Gratuite à partir de 199dt</p>
    </div>
    <div class="logo">
      <router-link to="/" class="logo-link">
        <h1>Chic&Clover</h1>
        <p>Where Luxury Begin</p>
      </router-link>
    </div>

    <div class="icons">
      <i class="bi bi-search" @click="showSearch = !showSearch"></i>
      <router-link to="/login">
        <i class="bi bi-person"></i>
      </router-link>
      <router-link to="/panier">
        <i class="bi bi-cart"></i>
      </router-link>
    </div>

    <div v-if="showSearch" class="search-box">
      <input
        type="text"
        v-model="keyword"
        placeholder="Rechercher un produit..."
        @keyup.enter="lancerRecherche"
      />
    </div>
  </header>
</template>
<style scoped>
header {
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #eee;
  font-family: 'Playfair Display', serif;
}
.bande {
  background: #f7f7f7;
  text-align: center;
  font-size: 13px;
  padding: 6px 0;
  letter-spacing: 1px;
  color: #333;
}
.logo {
  text-align: center;
  margin: 20px 0 10px;
}
.logo h1 {
  font-size: 42px;
  font-weight: 400;
  letter-spacing: 3px;
  margin: 0;
}

.logo p {
  font-family: 'Great Vibes', cursive;
  font-size: 18px;
  margin-top: 4px;
  color: #666;
}
.logo-link {
  text-decoration: none;
  color: inherit;
}
.logo-link h1,
.logo-link p {
  color: inherit;
}

.icons {
  position: absolute;
  top: 80px;
  right: 40px;
  display: flex;
  gap: 24px;
}

.icons i {
  font-size: 22px;
  color: #111;
  transition: color 0.3s ease;
}

.icons a:hover i {
  color: #999;
}
.search-box {
  position: absolute;
  top: 120px;
  right: 40px;
  background: white;
  padding: 10px;
  border: 1px solid #ddd;
}
.search-box input {
  padding: 8px;
  width: 200px;
  border: 1px solid #ccc;
}
.hero {
  width: 100%;
  height: 90vh;
  background-image:;
}
.image-section {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 0;
  background: #fff;
}

.image-section img {
  max-width: 90%;
  height: auto;
  object-fit: cover;
}
</style>

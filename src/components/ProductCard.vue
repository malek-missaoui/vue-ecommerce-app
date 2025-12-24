<script setup>
import { useRouter } from 'vue-router'
const props = defineProps({
  produit: Object,
})

const emit = defineEmits(['ajouter-panier'])
const router = useRouter()
function ajouter() {
  emit('ajouter-panier', props.produit)
}
function voirDetails() {
  router.push(`/product/${props.produit.id}`)
}
</script>
<template>
  <div class="product-card">
    <img
      :src="produit.image"
      :alt="produit.nom"
      class="product-image"
      @click="voirDetails"
      style="cursor: pointer"
    />

    <div class="product-info">
      <h3 class="product-name">{{ produit.nom }}</h3>
      <p class="product-description">{{ produit.description }}</p>

      <div class="product-meta">
        <span class="product-price">{{ produit.prix }}</span>
        <span class="product-category">{{ produit.categories[0] }}</span>
      </div>

      <button class="add-to-cart-btn" @click="ajouter">Ajouter au panier</button>
    </div>
  </div>
</template>
<style scoped>
.product-card {
  border: 1px solid #eaeaea;
  border-radius: 12px;
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  background: white;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.product-image {
  width: 100%;
  height: 250px;
  object-fit: contain;
  background: #fff;
  padding: 10px;
  border-bottom: 1px solid #eaeaea;
}

.product-info {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #222;
}

.product-description {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 15px;
  flex-grow: 1;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.product-price {
  font-size: 20px;
  font-weight: 700;
  color: #b8860b;
}

.product-category {
  font-size: 12px;
  color: #888;
  background: #f5f5f5;
  padding: 4px 10px;
  border-radius: 20px;
}

.add-to-cart-btn {
  background: #000;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.3s ease;
}

.add-to-cart-btn:hover {
  background: #333;
}

.add-to-cart-btn i {
  font-size: 16px;
}

@media (max-width: 768px) {
  .product-image {
    height: 200px;
  }

  .product-info {
    padding: 15px;
  }
}
</style>

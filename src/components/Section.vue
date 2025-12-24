<script setup>
import image from '@/assets/image.jpeg'
import image2 from '@/assets/image2.jpeg'
</script>
<template>
  <section class="hero">
    <div class="hero-left">
      <img :src="image" alt="image 1" />
    </div>
    <div class="hero-right">
      <img :src="image2" alt="image 2" />
    </div>
    <div class="hero-text">
      <h2>Discover the Latest Trends of the New Season</h2>
    </div>
  </section>
</template>
<style scoped>
.hero {
  position: relative;
  display: flex;
  width: 100%;
  height: 80vh;
}
.hero-left,
.hero-right {
  width: 50%;
}
.hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-text {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  color: white;
}
.hero-text h2 {
  font-size: 28px;
  margin-bottom: 15px;
}
.hero-text button {
  padding: 10px 25px;
  background: transparent;
  border: 1px solid white;
  color: white;
  cursor: pointer;
}
</style>

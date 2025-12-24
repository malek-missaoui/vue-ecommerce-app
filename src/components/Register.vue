<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

function inscrire() {
  if (!email.value.includes('@') || password.value.length < 4) {
    alert('Données invalides')
    return
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]')

  if (users.includes(email.value)) {
    alert('Compte déjà existant')
    return
  }

  users.push(email.value)
  localStorage.setItem('users', JSON.stringify(users))

  alert('Compte créé avec succès')
  router.push('/login')
}
</script>

<template>
  <main class="login-page">
    <h1>Créer un compte</h1>
    <p class="subtitle">Inscription rapide</p>

    <div class="login-box">
      <input type="email" placeholder="Adresse e-mail" v-model="email" />
      <input type="password" placeholder="Mot de passe" v-model="password" />
      <button @click="inscrire">Créer un compte</button>
    </div>
  </main>
</template>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 80px auto;
  text-align: center;
  font-family: 'Playfair Display', serif;
}

.subtitle {
  color: #666;
  margin-bottom: 30px;
}

.login-box {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.login-box input {
  padding: 12px;
  font-size: 14px;
  border: 1px solid #ccc;
}

.login-box button {
  padding: 12px;
  background: black;
  color: white;
  border: none;
  cursor: pointer;
  letter-spacing: 1px;
}
</style>

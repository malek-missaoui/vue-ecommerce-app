<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const error = ref('')
const router = useRouter()

function connecter() {
  if (!email.value.includes('@')) {
    error.value = 'Veuillez saisir une adresse email valide'
    return
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]')

  if (!users.includes(email.value)) {
    router.push('/register')
  } else {
    alert('Connexion réussie')
    router.push('/')
  }
}
</script>

<template>
  <main class="login-page">
    <h1>Se Connecter</h1>
    <p class="subtitle">Se Connecter ou Créer un Compte</p>

    <div class="login-box">
      <input type="email" placeholder="Adresse e-mail" v-model="email" />
      <p v-if="error" class="error">{{ error }}</p>
      <button @click="connecter">Continuer</button>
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

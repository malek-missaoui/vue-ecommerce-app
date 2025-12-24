<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
const showForm = computed(() => route.path === '/form')
function openForm() {
  router.push('/form')
}

function closeForm() {
  router.push('/acceuil')
}
</script>

<template>
  <footer>
    <div class="footer">
      <h3>Contact</h3>

      <p>
        <i class="bi bi-geo-alt"></i>
        123 Rue de la Mode, Monastir
      </p>

      <p>
        <i class="bi bi-telephone"></i>
        +216 27 245 233
      </p>

      <p>
        <i class="bi bi-envelope"></i>
        contact@chicclover.com
      </p>
    </div>
    <button class="contact-btn" @click="openForm">Nous contacter</button>
    <div v-if="showForm" class="modal-overlay" @click.self="closeForm">
      <div class="modal">
        <h2>Contactez-nous</h2>
        <form>
          <input type="text" placeholder="Nom" required />
          <input type="text" placeholder="Prénom" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Numéro de téléphone" />

          <select>
            <option disabled selected>Type de message</option>
            <option>Réclamation</option>
            <option>Feedback positif</option>
            <option>Feedback négatif</option>
          </select>

          <textarea rows="4" placeholder="Votre message / opinion..."></textarea>

          <div class="actions">
            <button type="submit">Envoyer</button>
            <button type="button" class="cancel" @click="closeForm">Annuler</button>
          </div>
        </form>
      </div>
    </div>

    <div class="copyright">
      <p>© 2024 Chic & Clover — Tous droits réservés</p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: #f9f9f9;
  padding: 40px 0 20px;
  font-family: 'Playfair Display', serif;
}

.footer {
  text-align: center;
}

.footer h3 {
  font-size: 20px;
  letter-spacing: 2px;
  margin-bottom: 20px;
  font-weight: 400;
}

.footer p {
  font-size: 14px;
  color: #444;
  margin: 10px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.footer i {
  font-size: 16px;
  color: #111;
}

.copyright {
  margin-top: 30px;
  text-align: center;
  font-size: 12px;
  color: #777;
  letter-spacing: 1px;
}
.contact-btn {
  display: block;
  margin: 25px auto 0;
  padding: 12px 32px;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 30px;
  font-size: 14px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.contact-btn:hover {
  background: #222;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}
.modal {
  background: #fff;
  width: 100%;
  max-width: 420px;
  padding: 35px;
  border-radius: 12px;
  animation: fadeIn 0.3s ease;
}

.modal h2 {
  text-align: center;
  margin-bottom: 25px;
  font-weight: 400;
}
.modal form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.modal input,
.modal textarea,
.modal select {
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-family: inherit;
  font-size: 14px;
}

.modal textarea {
  resize: none;
}
.actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.actions button {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.actions button[type='submit'] {
  background: #000;
  color: #fff;
}

.actions .cancel {
  background: #eee;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

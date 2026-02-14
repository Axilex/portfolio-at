<template>
  <GlassCard>
    <form @submit.prevent="handleSubmit" class="contact-form">
      <h3 class="contact-form__title">Envoyez-moi un message</h3>

      <!-- HONEYPOT : Champ caché pour piéger les bots -->
      <input
        v-model="honeypot"
        type="text"
        name="website"
        autocomplete="off"
        tabindex="-1"
        aria-hidden="true"
        class="contact-form__honeypot"
      />

      <div class="contact-form__field">
        <label for="name" class="contact-form__label">Nom</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="contact-form__input"
          placeholder="Votre nom"
          required
          autocomplete="name"
        />
      </div>

      <div class="contact-form__field">
        <label for="email" class="contact-form__label">Email</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="contact-form__input"
          placeholder="votre.email@exemple.com"
          required
          autocomplete="email"
        />
      </div>

      <div class="contact-form__field">
        <label for="subject" class="contact-form__label">Sujet</label>
        <input
          id="subject"
          v-model="form.subject"
          type="text"
          class="contact-form__input"
          placeholder="Objet de votre message"
          required
        />
      </div>

      <div class="contact-form__field">
        <label for="message" class="contact-form__label">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          class="contact-form__textarea"
          placeholder="Votre message..."
          rows="6"
          required
        ></textarea>
      </div>

      <div v-if="errorMessage" class="contact-form__error">
        {{ errorMessage }}
      </div>

      <div v-if="isSuccess" class="contact-form__success">
        ✓ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
      </div>

      <button
        type="submit"
        class="contact-form__button"
        :disabled="isLoading"
        :class="{ 'is-loading': isLoading }"
      >
        <span v-if="!isLoading">Envoyer le message</span>
        <span v-else>Envoi en cours...</span>
      </button>
    </form>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import { useContactForm } from '../composables/useContactForm';

const { form, honeypot, isLoading, isSuccess, errorMessage, sendEmail } = useContactForm();

const handleSubmit = () => {
  sendEmail();
};
</script>

<style scoped>
/* Honeypot : caché mais accessible aux bots */
.contact-form__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.contact-form__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
}

.contact-form__field {
  margin-bottom: var(--spacing-md);
}

.contact-form__label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.contact-form__input,
.contact-form__textarea {
  width: 100%;
  padding: 12px 16px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--text-base);
  font-family: var(--font-sans);
  transition: all var(--transition-base);
}

.contact-form__input:focus,
.contact-form__textarea:focus {
  outline: none;
  border-color: var(--color-accent-green);
  background: rgba(15, 23, 42, 0.8);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.contact-form__textarea {
  resize: vertical;
  min-height: 120px;
}

.contact-form__button {
  width: 100%;
  padding: 14px 32px;
  background: var(--color-accent-green);
  color: var(--color-bg-primary);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-base);
}

.contact-form__button:hover:not(:disabled) {
  background: #0ea371;
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.contact-form__button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.contact-form__error {
  padding: 12px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: var(--radius-md);
  color: var(--color-accent-red);
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-md);
}

.contact-form__success {
  padding: 12px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: var(--radius-md);
  color: var(--color-accent-green);
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-md);
}
</style>

<template>
  <Section variant="content" id="contact">
    <Container>
      <div class="contact">
        <div class="contact__header">
          <h2 class="contact__title">Contactez-moi</h2>
          <p class="contact__subtitle">Une question ? Un projet ? N'hésitez pas à me contacter !</p>
        </div>

        <div class="contact__grid">
          <ContactForm />
          <ContactInfo :info="contactData" />
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Section from '@/shared/components/layout/Section.vue';
import Container from '@/shared/components/layout/Container.vue';
import ContactForm from './components/ContactForm.vue';
import ContactInfo from './components/ContactInfo.vue';
import { contactData } from '@/data/contact.data';
</script>

<style scoped>
.contact {
  width: 100%;
}

.contact__header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.contact__title {
  font-size: var(--text-5xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.contact__subtitle {
  font-size: var(--text-xl);
  color: var(--color-text-secondary);
}

.contact__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

@media (min-width: 1024px) {
  .contact__grid {
    grid-template-columns: 1.5fr 1fr;
  }
}

@media (max-width: 640px) {
  .contact__title {
    font-size: 36px;
  }
}
</style>

<template>
  <GlassCard>
    <div class="contact-info">
      <h3 class="contact-info__title">Informations de contact</h3>

      <div class="contact-info__list">
        <div class="contact-info__item">
          <Icon icon="mdi:email" class="contact-info__icon" />
          <div>
            <p class="contact-info__label">Email</p>
            <a :href="`mailto:${info.email}`" class="contact-info__link">
              {{ info.email }}
            </a>
          </div>
        </div>

        <div v-if="info.phone" class="contact-info__item">
          <Icon icon="mdi:phone" class="contact-info__icon" />
          <div>
            <p class="contact-info__label">Téléphone</p>
            <a :href="`tel:${info.phone}`" class="contact-info__link">
              {{ info.phone }}
            </a>
          </div>
        </div>

        <div class="contact-info__item">
          <Icon icon="mdi:map-marker" class="contact-info__icon" />
          <div>
            <p class="contact-info__label">Localisation</p>
            <p class="contact-info__text">{{ info.location }}</p>
          </div>
        </div>
      </div>

      <div class="contact-info__divider"></div>

      <div class="contact-info__social">
        <h4 class="contact-info__social-title">Réseaux sociaux</h4>
        <div class="contact-info__social-links">
          <a
            v-for="link in info.social"
            :key="link.name"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-info__social-link"
            :title="link.name"
          >
            <Icon :icon="link.icon" class="contact-info__social-icon" />
            <span>{{ link.name }}</span>
          </a>
        </div>
      </div>

      <div class="contact-info__availability">
        <Icon icon="mdi:clock-outline" class="contact-info__icon" />
        <div>
          <p class="contact-info__label">Disponibilité</p>
          <p class="contact-info__text">Ouvert aux opportunités et collaborations</p>
        </div>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import type { ContactInfo } from '../types/contact.types';

interface Props {
  info: ContactInfo;
}

defineProps<Props>();
</script>

<style scoped>
.contact-info__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
}

.contact-info__list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.contact-info__item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
}

.contact-info__icon {
  width: 24px;
  height: 24px;
  color: var(--color-accent-green);
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-info__label {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.contact-info__link {
  color: var(--color-text-primary);
  text-decoration: none;
  transition: color var(--transition-base);
}

.contact-info__link:hover {
  color: var(--color-accent-green);
}

.contact-info__text {
  color: var(--color-text-secondary);
}

.contact-info__divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: var(--spacing-lg) 0;
}

.contact-info__social-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
}

.contact-info__social-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-info__social-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  text-decoration: none;
  transition: all var(--transition-base);
}

.contact-info__social-link:hover {
  background: rgba(15, 23, 42, 0.8);
  border-color: var(--color-accent-green);
  transform: translateX(4px);
}

.contact-info__social-icon {
  width: 20px;
  height: 20px;
  color: var(--color-accent-green);
}

.contact-info__availability {
  margin-top: var(--spacing-lg);
  padding: var(--spacing-sm);
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: var(--radius-md);
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
}
</style>

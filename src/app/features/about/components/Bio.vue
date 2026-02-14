<template>
  <div class="bio">
    <div class="bio__content">
      <div class="bio__text">
        <h2 class="bio__title">{{ bio.title }}</h2>
        <p class="bio__subtitle">{{ bio.subtitle }}</p>

        <div class="bio__description">
          <p v-for="(paragraph, index) in bio.description" :key="index">
            {{ paragraph }}
          </p>
        </div>

        <div class="bio__info">
          <div class="bio__info-item">
            <span class="bio__info-icon">📍</span>
            <span>{{ bio.location }}</span>
          </div>
          <div class="bio__info-item">
            <span class="bio__info-icon">✉️</span>
            <a :href="`mailto:${bio.email}`" class="bio__link">{{ bio.email }}</a>
          </div>
          <div class="bio__info-item">
            <span class="bio__info-icon">💼</span>
            <span>{{ yearsOfExperience }}+ ans d'expérience</span>
          </div>
        </div>

        <div class="bio__social" v-if="bio.github || bio.linkedin">
          <a
            v-if="bio.github"
            :href="bio.github"
            target="_blank"
            rel="noopener noreferrer"
            class="bio__social-link"
          >
            GitHub
          </a>
          <a
            v-if="bio.linkedin"
            :href="bio.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="bio__social-link"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div class="bio__avatar">
        <div class="bio__avatar-circle">
          <img src="/at.png" alt="Alexis Telliez" class="bio__avatar-image" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AboutData } from '@/features/about/types/about.types';

interface Props {
  bio: AboutData['bio'];
  yearsOfExperience: number;
}

defineProps<Props>();
</script>

<style scoped>
.bio {
  width: 100%;
}

.bio__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-lg);
  align-items: center;
}

.bio__title {
  font-size: var(--text-5xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 12px;
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-accent-green));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bio__subtitle {
  font-size: var(--text-xl);
  color: var(--color-accent-green);
  margin-bottom: var(--spacing-md);
  font-weight: 500;
}

.bio__description {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.bio__description p {
  color: var(--color-text-secondary);
  line-height: 1.8;
  font-size: var(--text-base);
}

.bio__info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: var(--spacing-md);
}

.bio__info-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-text-secondary);
  font-size: var(--text-base);
}

.bio__info-icon {
  font-size: 20px;
}

.bio__link {
  color: var(--color-accent-green);
  text-decoration: none;
  transition: opacity var(--transition-base);
}

.bio__link:hover {
  opacity: 0.8;
}

.bio__social {
  display: flex;
  gap: var(--spacing-sm);
}

.bio__social-link {
  padding: 10px 24px;
  border-radius: var(--radius-md);
  background: rgba(16, 185, 129, 0.1);
  color: var(--color-accent-green);
  text-decoration: none;
  font-weight: 500;
  border: 1px solid rgba(16, 185, 129, 0.3);
  transition: all var(--transition-base);
}

.bio__social-link:hover {
  background: rgba(16, 185, 129, 0.2);
  transform: translateY(-2px);
}

.bio__avatar {
  display: flex;
  justify-content: center;
  align-items: center;
}

.bio__avatar-circle {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-accent-green), var(--color-accent-blue));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-glow);
  position: relative;
  padding: 4px;
  overflow: hidden;
}

.bio__avatar-circle::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-accent-green), var(--color-accent-blue));
  opacity: 0.3;
  filter: blur(20px);
  z-index: -1;
}

.bio__avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  background: var(--color-bg-secondary);
  transition: transform var(--transition-base);
}

.bio__avatar-circle:hover {
  transform: scale(1.05) rotate(5deg);
}

.bio__avatar-circle:hover .bio__avatar-image {
  transform: scale(1.1);
}

@media (min-width: 1024px) {
  .bio__content {
    grid-template-columns: 1fr 300px;
    gap: var(--spacing-xl);
  }

  .bio__avatar-circle {
    width: 280px;
    height: 280px;
    transition: transform var(--transition-base);
  }
}

@media (max-width: 640px) {
  .bio__title {
    font-size: 36px;
  }

  .bio__avatar-circle {
    width: 150px;
    height: 150px;
    transition: transform var(--transition-base);
  }
}
</style>

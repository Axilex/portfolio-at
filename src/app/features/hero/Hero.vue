<template>
  <Section variant="hero">
    <Container>
      <div class="hero">
        <div class="hero__content">
          <div class="hero__badge">
            <span class="hero__badge-emoji">👋</span>
            <span>Bienvenue sur mon portfolio</span>
          </div>

          <h1 class="hero__title">Alexis Telliez</h1>

          <h2 class="hero__subtitle-main">Développeur Backend</h2>

          <p class="hero__subtitle">Spécialisé en NestJS & Architecture Microservices</p>

          <div class="hero__stats">
            <div class="hero__stat">
              <span class="hero__stat-number">3+</span>
              <span class="hero__stat-label">ans d'expérience</span>
            </div>
            <div class="hero__stat">
              <span class="hero__stat-number">ALTEN</span>
              <span class="hero__stat-label">Entreprise actuelle</span>
            </div>
            <div class="hero__stat">
              <span class="hero__stat-number">NestJS</span>
              <span class="hero__stat-label">Expertise principale</span>
            </div>
          </div>

          <div class="hero__cta">
            <button class="btn btn--primary" @click="handleScrollToProjects">
              Voir mes projets
            </button>
            <button class="btn btn--secondary" @click="handleScrollToAbout">En savoir plus</button>
          </div>
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Section from '@/shared/components/layout/Section.vue';
import Container from '@/shared/components/layout/Container.vue';
import { useScrollTo } from '@/shared/composables/useScrollTo';
import { SECTION_IDS } from '@/shared/utils/navigation.constants';

const { scrollToElement } = useScrollTo();

const handleScrollToProjects = () => {
  scrollToElement(SECTION_IDS.PROJECTS, 80);
};

const handleScrollToAbout = () => {
  scrollToElement(SECTION_IDS.ABOUT, 80);
};
</script>

<style scoped>
.hero {
  text-align: center;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-md);
}

.hero__badge-emoji {
  font-size: 20px;
}

.hero__title {
  font-size: 48px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 16px;
}

.hero__subtitle-main {
  font-size: 32px;
  font-weight: 600;
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-accent-green));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
}

.hero__subtitle {
  font-size: var(--text-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.hero__stats {
  display: flex;
  justify-content: center;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.hero__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.hero__stat-number {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-accent-green);
  font-family: var(--font-mono);
}

.hero__stat-label {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.hero__cta {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 32px;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: var(--text-base);
  cursor: pointer;
  transition: all var(--transition-base);
  border: none;
}

.btn--primary {
  background: var(--color-accent-green);
  color: var(--color-bg-primary);
}

.btn--primary:hover {
  background: #0ea371;
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}

.btn--secondary {
  background: transparent;
  color: var(--color-text-primary);
  border: 2px solid var(--color-accent-green);
}

.btn--secondary:hover {
  background: rgba(16, 185, 129, 0.1);
  transform: translateY(-2px);
}

@media (min-width: 640px) {
  .hero__title {
    font-size: 56px;
  }

  .hero__subtitle-main {
    font-size: 40px;
  }
}

@media (min-width: 1024px) {
  .hero__title {
    font-size: 72px;
  }

  .hero__subtitle-main {
    font-size: 48px;
  }
}

@media (max-width: 640px) {
  .hero__title {
    font-size: 36px;
  }

  .hero__subtitle-main {
    font-size: 24px;
  }

  .hero__stats {
    gap: var(--spacing-sm);
  }
}
</style>

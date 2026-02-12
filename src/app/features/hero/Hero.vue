<template>
  <Section variant="hero">
    <Container>
      <div class="hero">
        <div class="hero__content">
          <h1 class="hero__title">Backend Developer</h1>
          <p class="hero__subtitle">Architecte de solutions scalables et performantes</p>
          <div class="hero__cta">
            <button class="btn btn--primary" @click="handleScrollToProjects">
              Voir mes projets
            </button>
            <button class="btn btn--secondary" @click="handleScrollToContact">Me contacter</button>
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

const handleScrollToContact = () => {
  scrollToElement(SECTION_IDS.CONTACT, 80);
};
</script>

<style scoped>
.hero {
  text-align: center;
}

.hero__title {
  font-size: 36px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-accent-green));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: var(--spacing-md);
}

.hero__subtitle {
  font-size: var(--text-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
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
    font-size: 48px;
  }
}

@media (min-width: 1024px) {
  .hero__title {
    font-size: 72px;
  }
}
</style>

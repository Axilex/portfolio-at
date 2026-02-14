<template>
  <Section variant="content" id="about">
    <Container>
      <div class="about">
        <!-- Bio Section -->
        <Bio :bio="data.bio" :years-of-experience="getTotalYearsOfExperience()" />

        <!-- Skills Section -->
        <div class="about__section">
          <Skills :skills="data.skills" />
        </div>

        <!-- Experience & Education Grid -->
        <div class="about__grid">
          <ExperienceTimeline :experiences="data.experiences" />
          <Education :education="data.education" />
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Section from '@/shared/components/layout/Section.vue';
import Container from '@/shared/components/layout/Container.vue';
import { Bio, Skills, ExperienceTimeline, Education } from './components';
import { useAbout } from './composables/useAbout';

const { data, getTotalYearsOfExperience } = useAbout();
</script>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.about__section {
  width: 100%;
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

@media (min-width: 1024px) {
  .about__grid {
    grid-template-columns: 2fr 1fr;
  }
}
</style>

import { ref, computed } from 'vue';
import { projectsData } from '@/data/projects.data';
import type { Project, ProjectType } from '@/features/projects/types/project.types';

export const useProjects = () => {
  const projects = ref<Project[]>(projectsData);
  const selectedType = ref<ProjectType | 'all'>('all');

  const filteredProjects = computed(() => {
    if (selectedType.value === 'all') {
      return projects.value;
    }
    return projects.value.filter((p) => p.type === selectedType.value);
  });

  const filterByType = (type: ProjectType | 'all') => {
    selectedType.value = type;
  };

  const getProjectById = (id: string): Project | undefined => {
    return projects.value.find((p) => p.id === id);
  };

  return {
    projects,
    filteredProjects,
    selectedType,
    filterByType,
    getProjectById,
  };
};

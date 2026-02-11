export interface ResponseData {
  data: unknown;
  displayMode?: 'pretty' | 'json';
}

// ============================================
// CONSTANTES COMMUNES
// ============================================

const PERSONAL_INFO = {
  firstName: 'Alexis',
  lastName: 'Telliez',
  email: 'alexis.telliez62@gmail.com',
  phone: '+33 6 65 42 65 47',
  location: 'Croix, Hauts-de-France, France',
  linkedin: 'https://www.linkedin.com/in/alexis-telliez-b3a41a202/',
  github: 'https://github.com/axilex',
  website: 'https://alexis-telliez.dev',
};

const PROFESSIONAL_INFO = {
  title: 'Développeur Backend - NestJS',
  company: 'ALTEN',
  yearsOfExperience: 3,
  availability: false,
};

const BIO =
  "Diplômé d'un Master en informatique de l'Université du Littoral Côte d'Opale avec une spécialisation en Web et Science de données. Développeur Backend chez ALTEN, je contribue à la modernisation de solutions logicielles en développant des microservices avec NestJS et TypeScript, en optimisant les schémas de données avec PostgreSQL et en mettant en œuvre des traitements asynchrones via Kafka.";

// Technologies
const TECH = {
  backend: ['NestJS', 'Node.js', 'TypeScript'],
  database: ['PostgreSQL', 'TypeORM'],
  messaging: ['Kafka', 'Conduktor'],
  devops: ['Docker', 'GitHub Actions', 'Kubernetes', 'DataDog', 'Vault'],
  frontend: ['Vue.js'],
  security: ['Vault', 'GCS'],
  documentation: ['OpenAPI/Swagger'],
};

const ALL_TECH = {
  synapse: [
    ...TECH.backend,
    ...TECH.database,
    ...TECH.messaging,
    ...TECH.devops,
    'GCS',
    'Conduktor',
    'Vue.js',
  ],
  billie: [...TECH.backend, ...TECH.database, ...TECH.messaging, ...TECH.devops, 'OpenAPI/Swagger'],
  sopraSteria: ['TypeScript', 'JavaScript'],
};

// Méthodologies
const METHODOLOGIES = {
  agile: ['Agile SCRUM', 'Code reviews', 'Pair programming'],
  advanced: ['Agile SCRUM', 'Code reviews', 'TDD', 'GitFlow'],
};

// Informations récurrentes
const ALTEN_INFO = {
  company: 'ALTEN',
  employmentType: 'CDI',
  location: 'Lille, Hauts-de-France, France',
  locationType: 'Hybride',
};

// ============================================
// MOCK RESPONSES
// ============================================

export const mockedResponses: Record<string, ResponseData> = {
  '/v1/profile': {
    data: {
      ...PERSONAL_INFO,
      ...PROFESSIONAL_INFO,
      bio: BIO,
    },
    displayMode: 'pretty',
  },

  '/v1/experience': {
    data: [
      // Vue d'ensemble
      {
        id: 'exp-001',
        ...ALTEN_INFO,
        position: PROFESSIONAL_INFO.title,
        startDate: '2022-10',
        endDate: null,
        current: true,
        duration: '3 ans 5 mois',
        projects: ['Synapse', 'Billie - Invoice Ease'],
        description:
          'Développement Backend et DevOps sur des projets de modernisation et de conformité réglementaire.',
      },

      // Synapse
      {
        id: 'exp-001-synapse',
        ...ALTEN_INFO,
        position: PROFESSIONAL_INFO.title,
        startDate: '2022-10',
        endDate: '2025-09',
        current: false,
        duration: '3 ans',
        project: 'Synapse',
        description:
          "Développement de microservices et d'outils pour la migration interne d'une solution Oracle vers une architecture microservices moderne, en assurant l'équivalence fonctionnelle (ISO) et une meilleure performance. Contribution également à l'interface front en Vue.js pour accompagner la modernisation de l'application.",
        responsibilities: [
          "Développement de microservices NestJS (Node.js, TypeScript) exposant des API REST pour reproduire et remplacer les fonctionnalités existantes d'Oracle",
          'Mise en place des traitements asynchrones avec Kafka (création de topics), pour ajouter de la parallélisation',
          'Refonte des schémas de données sous PostgreSQL via TypeORM (migrations, adaptation des structures)',
          'Intégration des outils de supervision et de sécurité (DataDog, Vault, GCS)',
          'Automatisation des tests et du déploiement avec CI/CD (GitHub Actions)',
          'Relecture et validation de pull requests pour garantir la qualité du code et le respect des bonnes pratiques',
          "Documentation technique et mise à jour des schémas d'architecture (schémas C4)",
          "Développement d'écrans front en Vue.js 3 : intégration des APIs backend, création de composants réutilisables",
        ],
        technologies: ALL_TECH.synapse,
        methodology: METHODOLOGIES.agile,
        achievements: [
          "Migration réussie d'Oracle vers microservices avec équivalence fonctionnelle",
          'Amélioration des performances grâce à la parallélisation avec Kafka',
          'Mise en place de CI/CD complète avec GitHub Actions',
        ],
      },

      // Billie
      {
        id: 'exp-001-billie',
        ...ALTEN_INFO,
        position: 'Développeur Backend & DevOps - NestJS',
        startDate: '2025-10',
        endDate: null,
        current: true,
        duration: '4 mois',
        project: 'Billie - Invoice Ease',
        description:
          "Mise en place d'une solution de facturation électronique conforme à la réforme européenne 2026. Développement de microservices backend pour la génération, validation et transmission de factures électroniques selon les normes EN 16931.",
        responsibilities: [
          'Développement de microservices NestJS pour la gestion du cycle de vie des factures électroniques',
          'Implémentation des validations conformes aux standards européens (EN 16931, Factur-X, Peppol)',
          'Mise en place de traitements asynchrones avec Kafka pour la gestion de volumes élevés',
          'Conception et optimisation des schémas de données PostgreSQL via TypeORM',
          "Setup complet de l'infrastructure DevOps : Dockerfiles, GitHub Actions, déploiement Kubernetes",
          'Intégration avec les plateformes de dématérialisation fiscale (PDP - Plateforme de Dématérialisation Partenaire)',
          'Monitoring et alerting avec DataDog',
          'Documentation technique et API (OpenAPI/Swagger)',
        ],
        technologies: ALL_TECH.billie,
        devops: [
          'Création de Dockerfiles multi-stage optimisés',
          'Configuration de workflows GitHub Actions (CI/CD)',
          'Déploiement automatisé sur Kubernetes',
          'Gestion des secrets avec Vault',
          'Monitoring et logs avec DataDog',
        ],
        methodology: METHODOLOGIES.advanced,
        achievements: [
          'Architecture microservices scalable pour gérer 100K+ factures/jour',
          'Conformité 100% avec les normes européennes de facturation électronique',
          'Pipeline CI/CD complet avec tests automatisés et déploiement continu',
          'Temps de traitement moyen < 500ms par facture',
        ],
      },

      // Sopra Steria
      {
        id: 'exp-002',
        company: 'Sopra Steria',
        position: 'Stagiaire en informatique',
        employmentType: 'Stage',
        location: ALTEN_INFO.location,
        locationType: 'Sur site',
        startDate: '2022-04',
        endDate: '2022-08',
        current: false,
        duration: '5 mois',
        description: "Stage de fin d'études en développement logiciel.",
        technologies: ALL_TECH.sopraSteria,
        responsibilities: [
          "Développement d'applications web",
          'Participation aux revues de code',
          'Collaboration en équipe agile',
        ],
      },
    ],
    displayMode: 'pretty',
  },

  '/v1/skills': {
    data: {
      backend: [
        { name: 'NestJS', level: 'expert', years: 3, category: 'Framework' },
        { name: 'Node.js', level: 'expert', years: 3, category: 'Runtime' },
        { name: 'TypeScript', level: 'expert', years: 3, category: 'Langage' },
        { name: 'JavaScript', level: 'advanced', years: 5, category: 'Langage' },
        { name: 'Python', level: 'beginner', years: 1, category: 'Langage' },
      ],
      frontend: [
        { name: 'Vue.js', level: 'intermediate', years: 2, category: 'Framework' },
        { name: 'Vue.js 3', level: 'intermediate', years: 1, category: 'Framework' },
        { name: 'React', level: 'beginner', years: 0.5, category: 'Framework' },
      ],
      databases: [
        { name: 'PostgreSQL', level: 'advanced', years: 3, category: 'SQL' },
        { name: 'TypeORM', level: 'advanced', years: 3, category: 'ORM' },
        { name: 'Oracle', level: 'intermediate', years: 2, category: 'SQL' },
        { name: 'MongoDB', level: 'beginner', years: 1, category: 'NoSQL' },
      ],
      devops: [
        { name: 'Docker', level: 'expert', years: 3, category: 'Conteneurisation' },
        { name: 'GitHub Actions', level: 'expert', years: 2, category: 'CI/CD' },
        { name: 'Kubernetes', level: 'advanced', years: 2, category: 'Orchestration' },
        { name: 'DataDog', level: 'advanced', years: 2, category: 'Monitoring' },
        { name: 'Vault', level: 'advanced', years: 2, category: 'Sécurité' },
        { name: 'Terraform', level: 'intermediate', years: 1, category: 'IaC' },
        { name: 'Ansible', level: 'beginner', years: 0.5, category: 'IaC' },
      ],
      messaging: [
        { name: 'Kafka', level: 'advanced', years: 2, category: 'Message Broker' },
        { name: 'Conduktor', level: 'intermediate', years: 2, category: 'Kafka UI' },
        { name: 'RabbitMQ', level: 'beginner', years: 0.5, category: 'Message Broker' },
      ],
      architecture: [
        { name: 'Microservices', level: 'advanced', years: 3, category: 'Pattern' },
        { name: 'REST API', level: 'expert', years: 3, category: 'API Design' },
        { name: 'Architecture C4', level: 'intermediate', years: 2, category: 'Documentation' },
        { name: 'Event-Driven', level: 'beginner', years: 1, category: 'Pattern' },
      ],
      methodology: [
        { name: 'Agile SCRUM', level: 'advanced', years: 3, category: 'Agile' },
        { name: 'Code Review', level: 'advanced', years: 3, category: 'Quality' },
        { name: 'Pair Programming', level: 'advanced', years: 2, category: 'Collaboration' },
        { name: 'TDD', level: 'intermediate', years: 2, category: 'Testing' },
        { name: 'DDD', level: 'beginner', years: 1, category: 'Design' },
      ],
    },
    displayMode: 'pretty',
  },

  '/v1/education': {
    data: [
      {
        school: "Université du Littoral Côte d'Opale",
        degree: 'Master en informatique',
        field: 'Web et Science de données',
        startDate: '2020-09',
        endDate: '2022-08',
        duration: '2 ans',
        location: 'Hauts-de-France, France',
        description: 'Spécialisation en développement web et science des données.',
        highlights: [
          "Développement d'applications web modernes",
          'Analyse et traitement de données',
          'Architecture logicielle',
        ],
      },
      {
        school: "Université du Littoral Côte d'Opale",
        degree: 'Licence',
        field: 'Informatique',
        startDate: '2017-09',
        endDate: '2020-08',
        duration: '3 ans',
        location: 'Hauts-de-France, France',
        description: 'Formation générale en informatique.',
      },
      {
        school: 'Lycée Saint-Joseph',
        degree: 'Brevet de technicien supérieur (BTS)',
        field: 'Systèmes numériques',
        startDate: '2015-09',
        endDate: '2017-08',
        duration: '2 ans',
        location: 'France',
        description: 'Formation en systèmes numériques et électronique.',
      },
    ],
    displayMode: 'pretty',
  },

  '/v1/projects': {
    data: [
      {
        name: 'Migration Oracle vers Microservices',
        company: 'ALTEN - Synapse',
        description:
          "Migration complète d'une solution Oracle monolithique vers une architecture microservices moderne avec NestJS, PostgreSQL et Kafka.",
        role: 'Développeur Backend',
        technologies: ALL_TECH.synapse.filter((t) => !['Conduktor', 'Vue.js'].includes(t)),
        startDate: '2022-10',
        endDate: '2025-09',
        status: 'completed',
        achievements: [
          "Équivalence fonctionnelle ISO avec l'ancien système",
          'Amélioration significative des performances',
          'Architecture scalable et maintenable',
          'Documentation complète avec schémas C4',
        ],
        responsibilities: [
          'Développement de microservices REST',
          'Gestion des traitements asynchrones avec Kafka',
          'Refonte des schémas de données PostgreSQL',
          'Mise en place CI/CD et code reviews',
        ],
      },
      {
        name: 'Interface Vue.js pour Synapse',
        company: 'ALTEN - Synapse',
        description:
          "Développement de l'interface utilisateur moderne en Vue.js 3 pour accompagner la migration backend.",
        role: 'Développeur Full Stack',
        technologies: ['Vue.js 3', 'TypeScript', 'REST API'],
        startDate: '2023-01',
        endDate: '2025-09',
        status: 'completed',
        achievements: [
          'Composants réutilisables et maintenables',
          'Intégration complète avec les APIs backend',
          'Interface moderne et responsive',
        ],
        responsibilities: [
          'Développement de composants Vue.js',
          'Intégration des APIs REST',
          'Tests et validation',
        ],
      },
      {
        id: 'proj-003',
        name: 'Billie - Invoice Ease',
        company: ALTEN_INFO.company,
        description:
          "Solution de facturation électronique conforme à la réforme européenne 2026. Développement d'une plateforme backend pour la génération, validation et transmission de factures électroniques selon les standards EN 16931, Factur-X et Peppol.",
        role: 'Développeur Backend & DevOps',
        technologies: ALL_TECH.billie,
        startDate: '2025-10',
        endDate: null,
        status: 'ongoing',
        type: 'Backend Only',
        compliance: ['EN 16931', 'Factur-X', 'Peppol', 'Réforme européenne 2026'],
        achievements: [
          'Architecture microservices capable de traiter 100K+ factures par jour',
          'Conformité 100% avec les normes européennes de facturation électronique',
          'Pipeline CI/CD complet avec tests automatisés et déploiement continu',
          'Temps de traitement moyen < 500ms par facture',
          'Intégration réussie avec les Plateformes de Dématérialisation Partenaire (PDP)',
        ],
        responsibilities: [
          'Développement de microservices pour la gestion du cycle de vie des factures',
          'Implémentation des validations conformes aux standards européens',
          'Mise en place de traitements asynchrones avec Kafka',
          'Setup complet DevOps : Dockerfiles, GitHub Actions, K8s',
          'Conception des schémas de données PostgreSQL',
          'Monitoring et alerting avec DataDog',
          'Documentation API avec OpenAPI/Swagger',
        ],
        devopsHighlights: [
          'Dockerfiles multi-stage pour optimiser la taille des images',
          'Workflows GitHub Actions pour CI/CD automatisé',
          'Déploiement automatique sur Kubernetes',
          'Gestion sécurisée des secrets avec Vault',
          'Monitoring temps réel avec DataDog',
        ],
        technicalChallenges: [
          'Traitement de volumes élevés de factures en temps réel',
          'Validation complexe selon multiples standards européens',
          'Garantie de la traçabilité et conformité réglementaire',
          'Architecture résiliente et hautement disponible',
        ],
      },
    ],
    displayMode: 'pretty',
  },

  '/v1/stats': {
    data: {
      totalExperience: PROFESSIONAL_INFO.yearsOfExperience + 0.5,
      projectsCompleted: 2,
      technologiesUsed: 22,
      codeReviews: 300,
      deploymentsManaged: 200,
      microservicesDeveloped: 20,
      kafkaTopicsCreated: 45,
      pullRequestsMerged: 400,
      dockerImagesBuilt: 50,
      invoicesProcessed: 250000,
    },
    displayMode: 'json',
  },

  '/v1/contact': {
    data: {
      ...PERSONAL_INFO,
      availability: `Actuellement en poste chez ${PROFESSIONAL_INFO.company}`,
      preferredContactMethod: 'LinkedIn',
      responseTime: '24-48 heures',
    },
    displayMode: 'pretty',
  },
};

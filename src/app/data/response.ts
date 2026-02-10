export const mockedResponses: Record<string, unknown> = {
  '/v1/profile': {
    id: '1',
    name: 'John Doe',
    title: 'Backend Developer / DevOps Engineer',
    email: 'john.doe@example.com',
    location: 'Paris, France',
    bio: 'Passionate about building scalable systems and automating infrastructure.',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe',
    yearsOfExperience: 5,
  },

  '/v1/profile/skills': {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Go', 'Bash'],
    frameworks: ['Node.js', 'NestJS', 'Vue.js', 'Express', 'FastAPI'],
    devops: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitHub Actions'],
    databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch'],
    cloud: ['AWS', 'GCP', 'Azure'],
    tools: ['Git', 'Jenkins', 'Prometheus', 'Grafana', 'ELK Stack'],
  },

  '/v1/experience': [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Backend Developer',
      period: '2022 - Present',
      location: 'Paris, France',
      description:
        'Leading backend development and DevOps initiatives for high-traffic applications.',
      responsibilities: [
        'Architecting microservices infrastructure',
        'Managing Kubernetes clusters',
        'Implementing CI/CD pipelines',
        'Mentoring junior developers',
      ],
      technologies: ['Node.js', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      period: '2020 - 2022',
      location: 'Lyon, France',
      description: 'Built scalable web applications and automated deployment processes.',
      responsibilities: [
        'Developing REST APIs with NestJS',
        'Building reactive UIs with Vue.js',
        'Setting up monitoring and alerting',
        'Optimizing database performance',
      ],
      technologies: ['Vue.js', 'NestJS', 'MongoDB', 'GitHub Actions', 'AWS'],
    },
  ],

  '/v1/projects': [
    {
      id: '1',
      name: 'API Portfolio',
      description: 'Interactive CV presented as an API client interface',
      technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: 'https://github.com/johndoe/api-portfolio',
      demo: 'https://portfolio.johndoe.dev',
      highlights: [
        'Bruno/Postman-inspired design',
        'Fully type-safe with TypeScript',
        'Mock API responses',
      ],
    },
    {
      id: '2',
      name: 'Infrastructure Automation',
      description: 'Terraform modules for AWS infrastructure provisioning',
      technologies: ['Terraform', 'AWS', 'Python', 'Bash'],
      github: 'https://github.com/johndoe/terraform-aws-modules',
    },
  ],

  '/v1/education': [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'Master in Computer Science',
      field: 'Software Engineering & Cloud Computing',
      period: '2018 - 2020',
      location: 'Paris, France',
      grade: 'First Class Honours',
    },
  ],

  '/v1/contact': {
    email: 'john.doe@example.com',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe',
    twitter: 'https://twitter.com/johndoe',
    availability: 'Open to opportunities',
  },

  '/v1/contact/message': {
    success: true,
    message: 'Message sent successfully! I will get back to you soon.',
    messageId: 'msg_' + Math.random().toString(36).substr(2, 9),
    estimatedResponse: '24-48 hours',
  },
};

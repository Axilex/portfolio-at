import type { ContactInfo } from '@/features/contact/types/contact.types';

export const contactData: ContactInfo = {
  email: 'alexis.telliez62@gmail.com',
  phone: '+33 6 65 42 65 47', // Optionnel
  location: 'Croix, Hauts-de-France, France',
  social: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/alexis-telliez-b3a41a202/',
      icon: 'simple-icons:linkedin',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Axilex',
      icon: 'simple-icons:github',
    },
    {
      name: 'Email',
      url: 'mailto:alexis.telliez62@gmail.com',
      icon: 'mdi:email',
    },
  ],
};

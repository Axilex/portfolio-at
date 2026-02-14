export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location: string;
  social: SocialLink[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

import { ref, reactive, onMounted } from 'vue';
import emailjs from '@emailjs/browser';
import type { ContactForm } from '../types/contact.types';

export const useContactForm = () => {
  const form = reactive<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  // Anti-spam measures
  const honeypot = ref(''); // Champ caché que seuls les bots remplissent
  const formStartTime = ref<number>(0);
  const lastSubmitTime = ref<number>(0);

  const isLoading = ref(false);
  const isSuccess = ref(false);
  const errorMessage = ref('');

  // Enregistre le moment où le formulaire est monté
  onMounted(() => {
    formStartTime.value = Date.now();
  });

  const validateEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validateForm = (): boolean => {
    if (!form.name.trim()) {
      errorMessage.value = 'Le nom est requis';
      return false;
    }
    if (!form.email.trim() || !validateEmail(form.email)) {
      errorMessage.value = 'Email invalide';
      return false;
    }
    if (!form.subject.trim()) {
      errorMessage.value = 'Le sujet est requis';
      return false;
    }
    if (!form.message.trim() || form.message.length < 10) {
      errorMessage.value = 'Le message doit contenir au moins 10 caractères';
      return false;
    }
    return true;
  };

  // Vérifications anti-spam
  const checkAntiSpam = (): boolean => {
    // 1. Honeypot : Si le champ caché est rempli, c'est un bot
    if (honeypot.value) {
      console.warn('Honeypot triggered');
      return false;
    }

    // 2. Temps minimum de remplissage (3 secondes)
    const timeSpent = Date.now() - formStartTime.value;
    if (timeSpent < 3000) {
      errorMessage.value = 'Veuillez prendre le temps de remplir le formulaire';
      return false;
    }

    // 3. Rate limiting : max 1 soumission toutes les 60 secondes
    const timeSinceLastSubmit = Date.now() - lastSubmitTime.value;
    if (lastSubmitTime.value > 0 && timeSinceLastSubmit < 60000) {
      const secondsLeft = Math.ceil((60000 - timeSinceLastSubmit) / 1000);
      errorMessage.value = `Veuillez attendre ${secondsLeft} secondes avant de renvoyer un message`;
      return false;
    }

    return true;
  };

  const sendEmail = async () => {
    errorMessage.value = '';

    if (!validateForm()) {
      return;
    }

    // Vérifications anti-spam
    if (!checkAntiSpam()) {
      return;
    }

    isLoading.value = true;

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      isSuccess.value = true;
      lastSubmitTime.value = Date.now(); // Enregistre le temps de soumission

      // Reset form
      form.name = '';
      form.email = '';
      form.subject = '';
      form.message = '';

      // Reset success après 5 secondes
      setTimeout(() => {
        isSuccess.value = false;
      }, 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      errorMessage.value = 'Une erreur est survenue. Veuillez réessayer.';
    } finally {
      isLoading.value = false;
    }
  };

  const resetForm = () => {
    form.name = '';
    form.email = '';
    form.subject = '';
    form.message = '';
    errorMessage.value = '';
    isSuccess.value = false;
    formStartTime.value = Date.now(); // Reset le timer
  };

  return {
    form,
    honeypot, // Export pour le template
    isLoading,
    isSuccess,
    errorMessage,
    sendEmail,
    resetForm,
  };
};

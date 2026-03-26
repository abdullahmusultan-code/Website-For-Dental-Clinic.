import { Service, Testimonial, FAQ } from './types';

export const CLINIC_NAME = "Mike M. Kalogiannis, DMD";
export const PHONE_NUMBER = "(516) 752-1719";
export const ADDRESS = "17 Conklin St #2, Farmingdale, NY 11735, United States";
export const EMAIL = "info@farmingdaledentist.com"; // Placeholder

export const SERVICES: Service[] = [
  {
    id: 'family-dentistry',
    title: 'Family Dentistry',
    description: 'Comprehensive dental care for patients of all ages, from children to seniors.',
    benefits: ['Gentle care for kids', 'Routine checkups', 'Patient education'],
    icon: 'Users'
  },
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    description: 'Essential services to maintain your oral health, including cleanings, exams, and fillings.',
    benefits: ['Professional cleanings', 'Cavity prevention', 'Digital X-rays'],
    icon: 'Stethoscope'
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with professional teeth whitening, crowns, and veneers.',
    benefits: ['Brighter smile', 'Natural-looking results', 'Boosted confidence'],
    icon: 'Sparkles'
  },
  {
    id: 'preventive-care',
    title: 'Preventive Care',
    description: 'Proactive treatments designed to stop dental issues before they start.',
    benefits: ['Early detection', 'Fluoride treatments', 'Sealants'],
    icon: 'ShieldCheck'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah J.',
    text: 'Dr. Kalogiannis is a caring, honest, and professional dentist. I’ve been coming here for years and always feel comfortable.',
    rating: 5,
    date: '2 months ago'
  },
  {
    id: '2',
    name: 'Robert M.',
    text: 'The staff is incredibly friendly and the office is very clean. Highly recommend for anyone in Farmingdale!',
    rating: 5,
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'Emily L.',
    text: 'Gentle care and very thorough. They explained everything clearly and made me feel at ease.',
    rating: 5,
    date: '3 weeks ago'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'How often should I visit the dentist?',
    answer: 'We generally recommend a checkup and cleaning every six months to maintain optimal oral health.'
  },
  {
    question: 'Do you accept insurance?',
    answer: 'Yes, we accept most major dental insurance plans. Please call our office to verify your specific coverage.'
  },
  {
    question: 'What should I bring to my first appointment?',
    answer: 'Please bring your photo ID, insurance card, and any previous dental records if available.'
  }
];

export const WORKING_HOURS = [
  { day: 'Monday', hours: '9:00 AM – 5:00 PM' },
  { day: 'Tuesday', hours: '10:00 AM – 8:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM – 5:00 PM' },
  { day: 'Thursday', hours: 'Closed' },
  { day: 'Friday', hours: '9:00 AM – 2:00 PM' },
  { day: 'Saturday', hours: '8:00 AM – 2:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
];

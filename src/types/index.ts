export interface MockData {
  professional: Professional;
  specialties: Specialty[];
  services: Service[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  contact: Contact;
}

export interface Professional {
  name: string;
  title: string;
  registration: string;
  bio: string;
  approach: string;
  photo: string;
}

export interface Specialty {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  modality: "presencial" | "online" | "ambas";
  duration: string;
}

export interface Testimonial {
  id: string;
  initials: string;
  text: string;
  context: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Contact {
  email: string;
  phone: string;
  instagram: string;
  linkedin: string;
  address: string;
  city: string;
  mapsUrl: string;
}